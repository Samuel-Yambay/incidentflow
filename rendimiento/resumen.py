"""Resume las ejecuciones de JMeter de IncidentFlow (CP-PR-01 y CP-PR-02).

Uso: python rendimiento/resumen.py <carpeta de resultados> <archivo .md de salida>
        [--comparar <ejecución antes> <ejecución después>]

Lee cada <carpeta>/<ejecución>/<N>-usuarios/resultados.jtl y recursos.csv y calcula, solo con
las muestras "Listado de incidencias" (el inicio de sesión queda fuera): cantidad, promedio,
mediana, p90, p95, p99, máximo, throughput y porcentaje de errores; además CPU y memoria
promedio y máxima de cada contenedor. Escribe una tabla en Markdown y dos gráficos SVG
(p95 y throughput por nivel) junto al archivo de salida. Solo usa la biblioteca estándar.
"""

import csv
import math
import re
import sys
from pathlib import Path

ETIQUETA = "Listado de incidencias"
UMBRAL_P95_MS = 2000


def percentil(valores: list[int], p: float) -> float:
    """Percentil por el método del rango más cercano (el mismo criterio que JMeter)."""
    if not valores:
        return math.nan
    ordenados = sorted(valores)
    indice = max(0, math.ceil(p / 100 * len(ordenados)) - 1)
    return float(ordenados[indice])


def a_mib(texto: str) -> float:
    numero, unidad = re.match(r"([\d.]+)\s*([KMG]i?B|B)", texto.strip()).groups()
    factor = {"B": 1 / 2**20, "KiB": 1 / 1024, "KB": 1 / 1024, "MiB": 1, "MB": 1, "GiB": 1024, "GB": 1024}
    return float(numero) * factor[unidad]


def medir_nivel(carpeta: Path) -> dict:
    tiempos, errores, inicios, fines, logins, logins_fallidos = [], 0, [], [], 0, 0
    codigos: dict[str, int] = {}
    with open(carpeta / "resultados.jtl", encoding="utf-8", newline="") as f:
        for fila in csv.DictReader(f):
            if fila["label"] != ETIQUETA:
                logins += 1
                logins_fallidos += fila["success"] != "true"
                continue
            inicio, duracion = int(fila["timeStamp"]), int(fila["elapsed"])
            tiempos.append(duracion)
            inicios.append(inicio)
            fines.append(inicio + duracion)
            if fila["success"] != "true":
                errores += 1
                codigos[fila["responseCode"]] = codigos.get(fila["responseCode"], 0) + 1
    segundos = (max(fines) - min(inicios)) / 1000 if tiempos else 0
    recursos: dict[str, dict[str, list[float]]] = {}
    archivo_recursos = carpeta / "recursos.csv"
    if archivo_recursos.exists():
        with open(archivo_recursos, encoding="utf-8", newline="") as f:
            for fila in csv.DictReader(f):
                try:
                    nombre = fila["contenedor"].split("-")[-2]  # backend, db o frontend
                    datos = recursos.setdefault(nombre, {"cpu": [], "mem": []})
                    datos["cpu"].append(float(fila["cpu"].rstrip("%")))
                    datos["mem"].append(a_mib(fila["memoria"].split("/")[0]))
                except (AttributeError, ValueError, KeyError, IndexError):
                    continue  # muestra incompleta de docker stats
    return {
        "usuarios": int(carpeta.name.split("-")[0]),
        "muestras": len(tiempos),
        "promedio": sum(tiempos) / len(tiempos) if tiempos else math.nan,
        "mediana": percentil(tiempos, 50),
        "p90": percentil(tiempos, 90),
        "p95": percentil(tiempos, 95),
        "p99": percentil(tiempos, 99),
        "maximo": max(tiempos) if tiempos else math.nan,
        "throughput": len(tiempos) / segundos if segundos else 0.0,
        "errores_pct": 100 * errores / len(tiempos) if tiempos else math.nan,
        "codigos_error": codigos,
        "logins": logins,
        "logins_fallidos": logins_fallidos,
        "recursos": recursos,
    }


def svg_barras(titulo: str, etiquetas: list[str], valores: list[float], unidad: str, umbral: float | None) -> str:
    ancho, alto, margen = 640, 320, 60
    maximo = max(valores + ([umbral] if umbral else [])) * 1.15 or 1
    paso = (ancho - 2 * margen) / max(len(valores), 1)
    partes = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{ancho}" height="{alto}" font-family="sans-serif" font-size="12">',
        f'<rect width="{ancho}" height="{alto}" fill="#ffffff"/>',
        f'<text x="{ancho / 2}" y="22" text-anchor="middle" font-size="15" font-weight="bold">{titulo}</text>',
        f'<line x1="{margen}" y1="{alto - margen}" x2="{ancho - margen}" y2="{alto - margen}" stroke="#374151"/>',
    ]
    for i, (etiqueta, valor) in enumerate(zip(etiquetas, valores)):
        h = (alto - 2 * margen) * valor / maximo
        x = margen + i * paso + paso * 0.2
        partes.append(f'<rect x="{x:.1f}" y="{alto - margen - h:.1f}" width="{paso * 0.6:.1f}" height="{h:.1f}" fill="#1d4ed8"/>')
        partes.append(f'<text x="{x + paso * 0.3:.1f}" y="{alto - margen - h - 6:.1f}" text-anchor="middle">{valor:.1f} {unidad}</text>')
        partes.append(f'<text x="{x + paso * 0.3:.1f}" y="{alto - margen + 18}" text-anchor="middle">{etiqueta}</text>')
    if umbral:
        y = alto - margen - (alto - 2 * margen) * umbral / maximo
        partes.append(f'<line x1="{margen}" y1="{y:.1f}" x2="{ancho - margen}" y2="{y:.1f}" stroke="#b91c1c" stroke-dasharray="6 4"/>')
        partes.append(f'<text x="{ancho - margen}" y="{y - 6:.1f}" text-anchor="end" fill="#b91c1c">Límite RNF02: {umbral:.0f} {unidad}</text>')
    partes.append(f'<text x="{ancho / 2}" y="{alto - 15}" text-anchor="middle">Usuarios concurrentes</text>')
    partes.append("</svg>")
    return "\n".join(partes)


def svg_comparacion(titulo: str, etiquetas: list[str], antes: list[float], despues: list[float], unidad: str) -> str:
    """Barras agrupadas: gris = antes de la corrección, azul = después."""
    ancho, alto, margen = 640, 340, 60
    maximo = max(antes + despues) * 1.15 or 1
    paso = (ancho - 2 * margen) / max(len(etiquetas), 1)
    partes = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{ancho}" height="{alto}" font-family="sans-serif" font-size="12">',
        f'<rect width="{ancho}" height="{alto}" fill="#ffffff"/>',
        f'<text x="{ancho / 2}" y="22" text-anchor="middle" font-size="15" font-weight="bold">{titulo}</text>',
        f'<line x1="{margen}" y1="{alto - margen}" x2="{ancho - margen}" y2="{alto - margen}" stroke="#374151"/>',
        f'<rect x="{margen}" y="34" width="12" height="12" fill="#9ca3af"/><text x="{margen + 18}" y="45">Antes (DEF-012)</text>',
        f'<rect x="{margen + 140}" y="34" width="12" height="12" fill="#1d4ed8"/><text x="{margen + 158}" y="45">Después</text>',
    ]
    for i, etiqueta in enumerate(etiquetas):
        for j, (valor, color) in enumerate(((antes[i], "#9ca3af"), (despues[i], "#1d4ed8"))):
            h = (alto - 2 * margen - 20) * valor / maximo
            x = margen + i * paso + paso * (0.15 + 0.35 * j)
            partes.append(f'<rect x="{x:.1f}" y="{alto - margen - h:.1f}" width="{paso * 0.33:.1f}" height="{h:.1f}" fill="{color}"/>')
            partes.append(f'<text x="{x + paso * 0.165:.1f}" y="{alto - margen - h - 5:.1f}" text-anchor="middle" font-size="11">{valor:.0f}</text>')
        partes.append(f'<text x="{margen + i * paso + paso / 2:.1f}" y="{alto - margen + 18}" text-anchor="middle">{etiqueta}</text>')
    partes.append(f'<text x="{ancho / 2}" y="{alto - 15}" text-anchor="middle">Usuarios concurrentes ({unidad})</text>')
    partes.append("</svg>")
    return "\n".join(partes)


def fmt(valor: float, decimales: int = 0) -> str:
    return "sin datos" if valor is None or (isinstance(valor, float) and math.isnan(valor)) else f"{valor:.{decimales}f}"


def main() -> None:
    base, salida = Path(sys.argv[1]), Path(sys.argv[2])
    graficos = salida.parent / "graficos"
    graficos.mkdir(parents=True, exist_ok=True)
    ejecuciones = sorted(p for p in base.iterdir() if p.is_dir()) if base.exists() else []
    lineas = ["# Resultados de rendimiento (JMeter)", "",
              f"Solo muestras \"{ETIQUETA}\"; el inicio de sesión no se incluye. Tiempos en milisegundos.", ""]
    for ejecucion in ejecuciones:
        niveles = sorted((medir_nivel(n) for n in ejecucion.glob("*-usuarios") if (n / "resultados.jtl").exists()),
                         key=lambda d: d["usuarios"])
        if not niveles:
            continue
        lineas += [f"## Ejecución {ejecucion.name}", "",
                   "| Usuarios | Muestras | Promedio | Mediana | p90 | p95 | p99 | Máximo | Throughput (consultas/s) | Errores | RNF02 (p95 < 2 s) |",
                   "|---|---|---|---|---|---|---|---|---|---|---|"]
        for d in niveles:
            cumple = "Cumple" if d["p95"] < UMBRAL_P95_MS and d["errores_pct"] == 0 else "No cumple"
            lineas.append(
                f"| {d['usuarios']} | {d['muestras']} | {fmt(d['promedio'], 1)} | {fmt(d['mediana'])} | {fmt(d['p90'])} | "
                f"{fmt(d['p95'])} | {fmt(d['p99'])} | {fmt(d['maximo'])} | {fmt(d['throughput'], 2)} | "
                f"{fmt(d['errores_pct'], 2)} % | {cumple} |")
        lineas += ["", "| Usuarios | CPU backend (prom. / máx.) | Memoria backend (prom. / máx.) | CPU BD (prom. / máx.) | Memoria BD (máx.) | CPU Nginx (máx.) | Inicios de sesión (fallidos) |",
                   "|---|---|---|---|---|---|---|"]
        for d in niveles:
            r = d["recursos"]

            def par(nombre: str, clave: str, unidad: str, r: dict = r) -> str:
                v = r.get(nombre, {}).get(clave, [])
                return f"{sum(v) / len(v):.1f} / {max(v):.1f} {unidad}" if v else "sin datos"

            def maximo(nombre: str, clave: str, unidad: str, r: dict = r) -> str:
                v = r.get(nombre, {}).get(clave, [])
                return f"{max(v):.1f} {unidad}" if v else "sin datos"

            lineas.append(f"| {d['usuarios']} | {par('backend', 'cpu', '%')} | {par('backend', 'mem', 'MiB')} | "
                          f"{par('db', 'cpu', '%')} | {maximo('db', 'mem', 'MiB')} | {maximo('frontend', 'cpu', '%')} | "
                          f"{d['logins']} ({d['logins_fallidos']}) |")
        errores = {d["usuarios"]: d["codigos_error"] for d in niveles if d["codigos_error"]}
        if errores:
            lineas += ["", f"Códigos de error por nivel: {errores}"]
        lineas.append("")
        etiquetas = [str(d["usuarios"]) for d in niveles]
        (graficos / f"p95_{ejecucion.name}.svg").write_text(
            svg_barras(f"p95 del listado por nivel ({ejecucion.name})", etiquetas, [d["p95"] for d in niveles], "ms", UMBRAL_P95_MS),
            encoding="utf-8")
        (graficos / f"throughput_{ejecucion.name}.svg").write_text(
            svg_barras(f"Throughput por nivel ({ejecucion.name})", etiquetas, [d["throughput"] for d in niveles], "c/s", None),
            encoding="utf-8")
        lineas += [f"![p95](graficos/p95_{ejecucion.name}.svg)", "", f"![Throughput](graficos/throughput_{ejecucion.name}.svg)", ""]
    if "--comparar" in sys.argv:
        i = sys.argv.index("--comparar")
        antes, despues = (
            sorted((medir_nivel(n) for n in (base / nombre).glob("*-usuarios")), key=lambda d: d["usuarios"])
            for nombre in sys.argv[i + 1 : i + 3]
        )
        etiquetas = [str(d["usuarios"]) for d in despues]
        for clave, titulo, unidad in (("p95", "p95 del listado (ms)", "ms"), ("errores_pct", "Errores (%)", "%"),
                                      ("throughput", "Throughput (consultas/s)", "c/s")):
            (graficos / f"comparacion_{clave}.svg").write_text(
                svg_comparacion(titulo + ": antes y después de DEF-012", etiquetas,
                                [d[clave] for d in antes], [d[clave] for d in despues], unidad), encoding="utf-8")
        lineas += ["## Comparación antes y después de DEF-012", "",
                   f"Antes: {sys.argv[i + 1]}. Después: {sys.argv[i + 2]}.", "",
                   "![p95](graficos/comparacion_p95.svg)", "", "![Errores](graficos/comparacion_errores_pct.svg)", "",
                   "![Throughput](graficos/comparacion_throughput.svg)", ""]
    salida.parent.mkdir(parents=True, exist_ok=True)
    salida.write_text("\n".join(lineas) + "\n", encoding="utf-8")
    print("\n".join(lineas))


if __name__ == "__main__":
    main()
