"""Métricas básicas en memoria (RNF08): peticiones, errores y latencias por ruta."""

import math
import threading
import time
from collections import deque
from collections.abc import Callable
from dataclasses import dataclass, field


def percentil(valores: list[float], porcentaje: float) -> float:
    """Percentil por el método del rango más cercano. Lista vacía devuelve 0."""
    if not valores:
        return 0.0
    ordenados = sorted(valores)
    posicion = max(math.ceil(porcentaje / 100 * len(ordenados)) - 1, 0)
    return ordenados[posicion]


@dataclass
class _EstadisticaRuta:
    peticiones: int = 0
    errores: int = 0
    latencias_ms: deque = field(default_factory=lambda: deque(maxlen=1000))


class RegistroMetricas:
    """Acumula métricas de forma segura entre hilos (FastAPI atiende rutas síncronas en
    un pool de hilos). Guarda las últimas 1000 latencias por ruta para calcular el p95."""

    def __init__(self, reloj: Callable[[], float] = time.monotonic) -> None:
        self._reloj = reloj
        self._inicio = reloj()
        self._bloqueo = threading.Lock()
        self._rutas: dict[str, _EstadisticaRuta] = {}
        self._total = 0
        self._errores_4xx = 0
        self._errores_5xx = 0

    def registrar(self, metodo: str, ruta: str, codigo: int, duracion_ms: float) -> None:
        clave = f"{metodo} {ruta}"
        with self._bloqueo:
            self._total += 1
            if 400 <= codigo < 500:
                self._errores_4xx += 1
            elif codigo >= 500:
                self._errores_5xx += 1
            estadistica = self._rutas.setdefault(clave, _EstadisticaRuta())
            estadistica.peticiones += 1
            if codigo >= 400:
                estadistica.errores += 1
            estadistica.latencias_ms.append(duracion_ms)

    def resumen(self) -> dict:
        with self._bloqueo:
            por_ruta = {
                clave: {
                    "peticiones": est.peticiones,
                    "errores": est.errores,
                    "latencia_media_ms": round(sum(est.latencias_ms) / len(est.latencias_ms), 2)
                    if est.latencias_ms
                    else 0.0,
                    "latencia_p95_ms": round(percentil(list(est.latencias_ms), 95), 2),
                }
                for clave, est in sorted(self._rutas.items())
            }
            return {
                "tiempo_activo_s": round(self._reloj() - self._inicio, 1),
                "peticiones_totales": self._total,
                "errores_4xx": self._errores_4xx,
                "errores_5xx": self._errores_5xx,
                "por_ruta": por_ruta,
            }
