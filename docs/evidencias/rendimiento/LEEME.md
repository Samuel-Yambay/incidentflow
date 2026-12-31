# Evidencia de rendimiento (JMeter)

Análisis completo: [docs/rendimiento.md](../../rendimiento.md).

| Contenido | Qué es |
|---|---|
| `resultados_jmeter.md` | Tablas de todas las ejecuciones, generadas por `rendimiento/resumen.py` desde los `.jtl` |
| `graficos/` | p95 y throughput por nivel de cada ejecución y comparación antes y después de DEF-012 (SVG); tiempo de respuesta en el tiempo de la carga con 20 usuarios y del nivel de 150 antes y después de DEF-012 (PNG, tomados del reporte de JMeter) |
| `informes_html/_comun/` | Hojas de estilo y librerías del reporte de JMeter, compartidas por todos los reportes para no repetirlas |
| `informes_html/carga-20-usuarios/` | Reporte HTML de JMeter de CP-PR-01 (código corregido) |
| `informes_html/estres-20-usuarios/`, `-40-`, `-60-` | Reportes HTML de CP-PR-02 (código corregido) |
| `informes_html/extra-100-usuarios/`, `-150-`, `-200-` | Reportes HTML de la prueba extra (código corregido) |
| `informes_html/antes-DEF-012-extra-150-usuarios/` | Reporte HTML del colapso con 150 usuarios antes de la corrección |

Ejecuciones (carpeta `rendimiento/resultados/`, ignorada por git):

| Ejecución | Código | Tipo |
|---|---|---|
| `20261231-1549-carga`, `20261231-1553-estres`, `20261231-1605-extra` | Commit `75f1a15`, antes de DEF-012 | Carga, estrés y extra |
| `20261231-1624-carga`, `20261231-1629-estres`, `20261231-1641-extra` | Con el control de admisión de DEF-012 | Carga, estrés y extra |

Los reportes HTML incluyen solo la etiqueta "Listado de incidencias": el inicio de sesión no se
mide. Abra `index.html` de cada carpeta en el navegador. Los `.jtl` y los registros de JMeter no se
suben al repositorio. No contienen contraseñas ni tokens: se verificó buscando la clave de carga y
el prefijo de los JWT en todos los resultados.
