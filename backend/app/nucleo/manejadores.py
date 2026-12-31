"""Traducción de errores a respuestas HTTP con un formato JSON uniforme:
{"error": "<codigo>", "detalle": "<mensaje en español>"}."""

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from sqlalchemy.exc import OperationalError
from starlette.exceptions import HTTPException as StarletteHTTPException

from app.nucleo.errores import ErrorDominio
from app.nucleo.registro import obtener_logger

logger = obtener_logger("errores")


async def manejar_error_dominio(_: Request, error: ErrorDominio) -> JSONResponse:
    logger.warning(error.mensaje, extra={"evento": "error_dominio", "error": error.codigo})
    return JSONResponse(
        status_code=error.codigo_http,
        content={"error": error.codigo, "detalle": error.mensaje},
    )


async def manejar_error_validacion(_: Request, error: RequestValidationError) -> JSONResponse:
    campos = [
        {
            "campo": ".".join(str(parte) for parte in detalle["loc"][1:]) or str(detalle["loc"][0]),
            "mensaje": detalle["msg"],
        }
        for detalle in error.errors()
    ]
    logger.warning("Datos de entrada inválidos", extra={"evento": "validacion", "error": campos})
    return JSONResponse(
        status_code=422,
        content={"error": "validacion", "detalle": "Datos de entrada inválidos", "campos": campos},
    )


# Errores HTTP que genera el propio framework (ruta inexistente, método no permitido).
# Sin este manejador FastAPI responde {"detail": "Not Found"}, distinto del formato del
# proyecto (DEF-006).
CODIGOS_HTTP = {
    404: ("ruta_no_encontrada", "La ruta solicitada no existe"),
    405: ("metodo_no_permitido", "Método HTTP no permitido para esta ruta"),
}


async def manejar_error_http(_: Request, error: StarletteHTTPException) -> JSONResponse:
    codigo, mensaje = CODIGOS_HTTP.get(
        error.status_code, (f"http_{error.status_code}", str(error.detail))
    )
    return JSONResponse(
        status_code=error.status_code,
        content={"error": codigo, "detalle": mensaje},
        headers=getattr(error, "headers", None),
    )


# DEF-013: si PostgreSQL no está disponible, SQLAlchemy lanza OperationalError. Antes
# terminaba como "Error interno del servidor" (500), igual que un error de programación.
# Es un fallo de una dependencia, temporal y esperado: se responde 503 con un mensaje que
# dice al usuario que reintente, y se registra con el mismo evento que usa /health.
MENSAJE_NO_DISPONIBLE = (
    "El servicio no está disponible temporalmente. Intente de nuevo en unos minutos."
)


async def manejar_bd_no_disponible(request: Request, error: OperationalError) -> JSONResponse:
    logger.error(
        "La base de datos no responde",
        extra={
            "evento": "bd_no_disponible",
            "error": type(error.orig or error).__name__,
            "metodo": request.method,
            "ruta": request.url.path,
        },
    )
    return JSONResponse(
        status_code=503,
        content={"error": "servicio_no_disponible", "detalle": MENSAJE_NO_DISPONIBLE},
        headers={"Retry-After": "30"},
    )


def registrar_manejadores(app: FastAPI) -> None:
    app.add_exception_handler(ErrorDominio, manejar_error_dominio)
    app.add_exception_handler(RequestValidationError, manejar_error_validacion)
    app.add_exception_handler(StarletteHTTPException, manejar_error_http)
    app.add_exception_handler(OperationalError, manejar_bd_no_disponible)
