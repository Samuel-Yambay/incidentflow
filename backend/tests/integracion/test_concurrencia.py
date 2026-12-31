"""Concurrencia: la API no se bloquea cuando hay más peticiones que conexiones (DEF-012).

Reproduce en pequeño lo que mostró JMeter con 150 usuarios. FastAPI ejecuta cada dependencia
síncrona en un hilo distinto del threadpool. Una petición autenticada lee el usuario (toma una
conexión) y luego espera un hilo libre para el paso siguiente sin soltar la conexión. Si todos los
hilos están ocupados por otras peticiones esperando una conexión, nadie avanza hasta que vence la
espera del pool (bloqueo mutuo entre el pool de hilos y el pool de conexiones).

Aquí se fuerza con 1 conexión, 2 hilos y 2 s de espera: sin control de admisión varias peticiones
fallan con 500 (TimeoutError del pool); con él, todas responden 200.
"""

import secrets
from concurrent.futures import ThreadPoolExecutor

import anyio.to_thread
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import text

from app.main import crear_app

PETICIONES = 12


def _limitar_hilos(cantidad: int) -> None:
    anyio.to_thread.current_default_thread_limiter().total_tokens = cantidad


@pytest.mark.caso("CP-IT-10")
def test_mas_peticiones_que_conexiones_no_bloquean_la_api(config_pruebas, app_pruebas):
    # app_pruebas aplica las migraciones; aquí se crea otra app con un pool mínimo
    config = config_pruebas.model_copy(
        update={"bd_pool_tamano": 1, "bd_pool_extra": 0, "bd_pool_espera_s": 2}
    )
    app = crear_app(config)
    with app.state.motor.begin() as conexion:
        conexion.execute(
            text(
                "TRUNCATE historial_cambios, tokens_revocados, incidencias, usuarios "
                "RESTART IDENTITY CASCADE"
            )
        )
    try:
        with TestClient(app) as cliente:
            cliente.portal.call(_limitar_hilos, 2)
            clave = secrets.token_urlsafe(12)
            email = f"concurrencia_{secrets.token_hex(3)}@example.com"
            assert (
                cliente.post(
                    "/api/auth/registro", json={"nombre": "Carga", "email": email, "clave": clave}
                ).status_code
                == 201
            )
            token = cliente.post("/api/auth/login", json={"email": email, "clave": clave}).json()[
                "token_acceso"
            ]
            cabeceras = {"Authorization": f"Bearer {token}"}

            with ThreadPoolExecutor(max_workers=PETICIONES) as ejecutor:
                codigos = list(
                    ejecutor.map(
                        lambda _: cliente.get("/api/incidencias", headers=cabeceras).status_code,
                        range(PETICIONES),
                    )
                )
            cliente.portal.call(_limitar_hilos, 40)
    finally:
        app.state.motor.dispose()

    assert codigos == [200] * PETICIONES
