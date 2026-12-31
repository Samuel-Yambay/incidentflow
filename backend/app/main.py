"""Punto de entrada: construye la aplicación FastAPI y conecta los módulos.

Se usa una fábrica (crear_app) en lugar de una variable global para que cada ambiente
y cada prueba creen la aplicación con su propia configuración.
Ejecución: uvicorn app.main:crear_app --factory
"""

import asyncio
import time
import uuid
from contextlib import asynccontextmanager, nullcontext

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from starlette.middleware.base import BaseHTTPMiddleware

from app.modulos.autenticacion import rutas as rutas_autenticacion
from app.modulos.autenticacion.repositorio import RepositorioTokensRevocados
from app.modulos.autenticacion.servicio import ServicioAutenticacion
from app.modulos.incidencias import rutas as rutas_incidencias
from app.modulos.indicadores import rutas as rutas_indicadores
from app.modulos.monitoreo import rutas as rutas_monitoreo
from app.modulos.usuarios import rutas as rutas_usuarios
from app.modulos.usuarios.repositorio import RepositorioUsuarios
from app.nucleo.bd import crear_fabrica_sesiones, crear_motor
from app.nucleo.config import Configuracion
from app.nucleo.manejadores import registrar_manejadores
from app.nucleo.metricas import RegistroMetricas
from app.nucleo.registro import configurar_registro, id_peticion_actual, obtener_logger
from app.nucleo.seguridad import GestorTokens, HasherClaves

logger = obtener_logger("app")


def _crear_admin_inicial(app: FastAPI) -> None:
    config: Configuracion = app.state.config
    try:
        with app.state.fabrica_sesiones() as sesion:
            servicio = ServicioAutenticacion(
                RepositorioUsuarios(sesion),
                RepositorioTokensRevocados(sesion),
                app.state.hasher,
                app.state.gestor_tokens,
                confirmar=sesion.commit,
            )
            if servicio.asegurar_admin_inicial(
                config.admin_email, config.admin_clave, config.admin_nombre
            ):
                logger.info("Administrador inicial creado", extra={"evento": "admin_creado"})
    except Exception:
        # Si la BD no está lista la app arranca igual: /health informará 503
        logger.exception(
            "No se pudo verificar el administrador inicial", extra={"evento": "admin_error"}
        )


async def _middleware_registro(request: Request, call_next):
    """Asigna un request_id, mide la duración, registra la petición en JSON y
    alimenta las métricas. También captura errores no controlados (500)."""
    id_peticion = request.headers.get("X-Request-ID") or uuid.uuid4().hex
    marca = id_peticion_actual.set(id_peticion)
    inicio = time.perf_counter()
    # DEF-012: control de admisión. Como mucho entran a la vez tantas peticiones como
    # conexiones tiene el pool; las demás esperan aquí, sin ocupar un hilo ni una conexión.
    # Así ningún hilo se bloquea esperando una conexión que tiene otra petición que a su vez
    # espera un hilo libre (bloqueo mutuo que dejaba la API sin responder bajo sobrecarga).
    admision = getattr(request.app.state, "admision", None) or nullcontext()
    try:
        async with admision:
            respuesta = await call_next(request)
    except Exception:
        logger.exception(
            "Error no controlado",
            extra={"evento": "error_interno", "metodo": request.method, "ruta": request.url.path},
        )
        respuesta = JSONResponse(
            status_code=500,
            content={
                "error": "interno",
                "detalle": "Error interno del servidor",
                "request_id": id_peticion,
            },
        )
    duracion_ms = round((time.perf_counter() - inicio) * 1000, 2)
    ruta = getattr(request.scope.get("route"), "path", "sin_ruta")
    request.app.state.metricas.registrar(request.method, ruta, respuesta.status_code, duracion_ms)
    nivel = 40 if respuesta.status_code >= 500 else 30 if respuesta.status_code >= 400 else 20
    logger.log(
        nivel,
        "Petición atendida",
        extra={
            "evento": "peticion",
            "metodo": request.method,
            "ruta": request.url.path,
            "codigo": respuesta.status_code,
            "duracion_ms": duracion_ms,
            "usuario_id": getattr(request.state, "usuario_id", None),
        },
    )
    respuesta.headers["X-Request-ID"] = id_peticion
    id_peticion_actual.reset(marca)
    return respuesta


def crear_app(config: Configuracion | None = None) -> FastAPI:
    config = config or Configuracion()
    configurar_registro(config.log_nivel)
    motor = crear_motor(
        config.database_url, config.bd_pool_tamano, config.bd_pool_extra, config.bd_pool_espera_s
    )

    @asynccontextmanager
    async def ciclo_de_vida(app: FastAPI):
        # El semáforo se crea aquí, dentro del bucle de eventos que atenderá las peticiones
        app.state.admision = asyncio.Semaphore(config.bd_pool_tamano + config.bd_pool_extra)
        _crear_admin_inicial(app)
        logger.info("Aplicación iniciada", extra={"evento": "inicio"})
        yield
        motor.dispose()
        logger.info("Aplicación detenida", extra={"evento": "fin"})

    app = FastAPI(
        title="IncidentFlow API",
        version=config.version,
        description="API REST para la gestión de incidencias tecnológicas de TechSolutions",
        lifespan=ciclo_de_vida,
        docs_url="/docs" if config.docs_habilitados else None,
        redoc_url=None,
        openapi_url="/openapi.json" if config.docs_habilitados else None,
    )
    app.state.config = config
    app.state.motor = motor
    app.state.fabrica_sesiones = crear_fabrica_sesiones(motor)
    app.state.metricas = RegistroMetricas()
    app.state.hasher = HasherClaves(config.bcrypt_rondas)
    app.state.gestor_tokens = GestorTokens(config.jwt_secret, config.jwt_expira_minutos)

    registrar_manejadores(app)
    app.add_middleware(BaseHTTPMiddleware, dispatch=_middleware_registro)
    if config.lista_cors:
        app.add_middleware(
            CORSMiddleware,
            allow_origins=config.lista_cors,
            allow_methods=["*"],
            allow_headers=["*"],
        )

    for modulo in (
        rutas_monitoreo,
        rutas_autenticacion,
        rutas_usuarios,
        rutas_incidencias,
        rutas_indicadores,
    ):
        app.include_router(modulo.router)
    return app
