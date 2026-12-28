"""Monitoreo: /health (RNF01, RNF08) y métricas básicas para administradores."""

from fastapi import APIRouter, Depends, Request
from fastapi.responses import JSONResponse
from sqlalchemy import text

from app.modulos.autenticacion.dependencias import requiere_admin
from app.modulos.usuarios.dominio import Usuario
from app.nucleo.registro import obtener_logger

router = APIRouter(tags=["monitoreo"])
logger = obtener_logger("monitoreo")


@router.get("/health")
def salud(request: Request) -> JSONResponse:
    """Comprueba que la API responde y que PostgreSQL acepta consultas.
    Devuelve 200 si todo está bien y 503 si la base de datos no está disponible,
    para que Docker y el pipeline detecten el fallo."""
    estado = request.app.state
    bd_ok = True
    try:
        with estado.motor.connect() as conexion:
            conexion.execute(text("SELECT 1"))
    except Exception as error:  # cualquier fallo de conexión significa BD no disponible
        bd_ok = False
        logger.error(
            "La base de datos no responde",
            extra={"evento": "bd_no_disponible", "error": type(error).__name__},
        )
    contenido = {
        "estado": "ok" if bd_ok else "degradado",
        "bd": "ok" if bd_ok else "error",
        "version": estado.config.version,
        "entorno": estado.config.entorno,
        "tiempo_activo_s": estado.metricas.resumen()["tiempo_activo_s"],
    }
    return JSONResponse(status_code=200 if bd_ok else 503, content=contenido)


@router.get("/api/metricas")
def metricas(request: Request, _: Usuario = Depends(requiere_admin)) -> dict:
    return request.app.state.metricas.resumen()
