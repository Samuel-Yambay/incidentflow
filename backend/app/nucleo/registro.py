"""Logs estructurados en JSON (RNF08).

Cada línea es un objeto JSON con fecha, nivel, mensaje y el identificador de la
petición (request_id), lo que permite seguir una petición concreta en `docker compose logs`.
"""

import contextlib
import json
import logging
import sys
from contextvars import ContextVar
from datetime import UTC, datetime

NOMBRE_LOGGER = "incidentflow"

# Identificador de la petición en curso, visible desde cualquier parte del código
id_peticion_actual: ContextVar[str] = ContextVar("id_peticion_actual", default="-")

CAMPOS_EXTRA = (
    "evento",
    "metodo",
    "ruta",
    "codigo",
    "duracion_ms",
    "usuario_id",
    "incidencia_id",
    "error",
)


_fabrica_original = logging.getLogRecordFactory()


def _fabrica_con_id_peticion(*args, **kwargs) -> logging.LogRecord:
    """Guarda el request_id en el registro en el MOMENTO de crearlo (defecto DEF-002:
    antes se leía al formatear y se perdía si el formateo ocurría después)."""
    registro = _fabrica_original(*args, **kwargs)
    registro.request_id = id_peticion_actual.get()
    return registro


logging.setLogRecordFactory(_fabrica_con_id_peticion)


class FormateadorJSON(logging.Formatter):
    def format(self, registro: logging.LogRecord) -> str:
        datos = {
            "fecha": datetime.fromtimestamp(registro.created, UTC).isoformat(),
            "nivel": registro.levelname,
            "logger": registro.name,
            "mensaje": registro.getMessage(),
            "request_id": getattr(registro, "request_id", "-"),
        }
        for campo in CAMPOS_EXTRA:
            if hasattr(registro, campo):
                datos[campo] = getattr(registro, campo)
        if registro.exc_info:
            datos["traza"] = self.formatException(registro.exc_info)
        return json.dumps(datos, ensure_ascii=False, default=str)


def _forzar_utf8(flujo) -> None:
    """Defecto DEF-003: en Windows la salida redirigida usa cp1252 y las tildes de los
    logs quedaban ilegibles. Se fuerza UTF-8 cuando el flujo lo permite."""
    codificacion = (getattr(flujo, "encoding", "") or "").lower().replace("-", "")
    if codificacion != "utf8" and hasattr(flujo, "reconfigure"):
        # Algunos flujos no admiten el cambio (por ejemplo, las capturas de pytest)
        with contextlib.suppress(ValueError, OSError):
            flujo.reconfigure(encoding="utf-8")


def configurar_registro(nivel: str = "INFO") -> logging.Logger:
    """Configura el logger de la aplicación. Es idempotente: se puede llamar varias veces."""
    logger = logging.getLogger(NOMBRE_LOGGER)
    logger.setLevel(nivel)
    for manejador in list(logger.handlers):
        logger.removeHandler(manejador)
    _forzar_utf8(sys.stdout)
    salida = logging.StreamHandler(sys.stdout)
    salida.setFormatter(FormateadorJSON())
    logger.addHandler(salida)
    # Uvicorn ya no necesita registrar cada acceso: lo hace nuestro middleware en JSON
    logging.getLogger("uvicorn.access").setLevel(logging.WARNING)
    return logger


def obtener_logger(modulo: str) -> logging.Logger:
    return logging.getLogger(f"{NOMBRE_LOGGER}.{modulo}")
