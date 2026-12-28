"""Traducción de errores a respuestas HTTP con un formato JSON uniforme:
{"error": "<codigo>", "detalle": "<mensaje en español>"}."""

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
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


def registrar_manejadores(app: FastAPI) -> None:
    app.add_exception_handler(ErrorDominio, manejar_error_dominio)
    app.add_exception_handler(RequestValidationError, manejar_error_validacion)
    app.add_exception_handler(StarletteHTTPException, manejar_error_http)
