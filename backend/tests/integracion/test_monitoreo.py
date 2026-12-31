"""CP-DV-01 y CP-DV-03: /health y logs estructurados.

La prueba de /health con la BD caída no necesita PostgreSQL: se apunta la app a un
puerto donde no hay nada escuchando, que es exactamente lo que ve la app si la BD cae.
"""

import io
import json
import logging
import secrets

import pytest
from fastapi.testclient import TestClient

from app.main import crear_app
from app.nucleo.config import Configuracion
from app.nucleo.manejadores import MENSAJE_NO_DISPONIBLE
from app.nucleo.registro import FormateadorJSON, _forzar_utf8


@pytest.mark.unitaria
@pytest.mark.caso("CP-DV-03")
def test_salida_de_logs_se_fuerza_a_utf8():
    """Regresión de DEF-003: en Windows la salida usaba cp1252 y se perdían las tildes."""
    binario = io.BytesIO()
    flujo = io.TextIOWrapper(binario, encoding="cp1252")

    _forzar_utf8(flujo)
    flujo.write("Aplicación")
    flujo.flush()

    assert binario.getvalue() == "Aplicación".encode()


@pytest.mark.unitaria
@pytest.mark.caso("CP-DV-03")
def test_request_id_se_conserva_aunque_se_formatee_despues():
    """Regresión de DEF-002: el request_id se fija al crear el registro, no al formatearlo."""
    from app.nucleo.registro import id_peticion_actual

    marca = id_peticion_actual.set("abc-123")
    registro = logging.getLogger("incidentflow.prueba").makeRecord(
        "incidentflow.prueba", logging.INFO, __file__, 1, "mensaje", None, None
    )
    id_peticion_actual.reset(marca)

    assert json.loads(FormateadorJSON().format(registro))["request_id"] == "abc-123"


@pytest.mark.unitaria
@pytest.mark.caso("CP-DV-01")
def test_health_responde_503_si_la_bd_no_esta_disponible(caplog):
    config = Configuracion(
        entorno="pruebas",
        database_url="postgresql+psycopg://nadie:nada@127.0.0.1:1/incidentflow_pruebas",
        jwt_secret=secrets.token_urlsafe(48),
    )

    with caplog.at_level(logging.ERROR, logger="incidentflow"), TestClient(crear_app(config)) as c:
        respuesta = c.get("/health")

    assert respuesta.status_code == 503
    assert respuesta.json()["estado"] == "degradado"
    assert respuesta.json()["bd"] == "error"
    assert any(getattr(r, "evento", None) == "bd_no_disponible" for r in caplog.records)


@pytest.mark.unitaria
@pytest.mark.caso("CP-DV-07")
def test_api_responde_503_con_mensaje_claro_si_la_bd_no_esta_disponible(caplog):
    """Regresión de DEF-013: con la BD caída la API respondía 500 "Error interno del
    servidor" y lo registraba como error no controlado."""
    config = Configuracion(
        entorno="pruebas",
        database_url="postgresql+psycopg://nadie:nada@127.0.0.1:1/incidentflow_pruebas",
        jwt_secret=secrets.token_urlsafe(48),
    )

    with caplog.at_level(logging.INFO, logger="incidentflow"), TestClient(crear_app(config)) as c:
        respuesta = c.post(
            "/api/auth/login", json={"email": "alguien@example.com", "clave": "una-clave-larga"}
        )

    assert respuesta.status_code == 503
    assert respuesta.headers["Retry-After"] == "30"
    assert respuesta.json() == {"error": "servicio_no_disponible", "detalle": MENSAJE_NO_DISPONIBLE}
    assert "temporalmente" in MENSAJE_NO_DISPONIBLE
    eventos = [getattr(r, "evento", None) for r in caplog.records]
    assert "bd_no_disponible" in eventos
    assert "error_interno" not in eventos


@pytest.mark.integracion
@pytest.mark.caso("CP-DV-01")
def test_health_responde_200_con_bd_disponible(cliente):
    respuesta = cliente.get("/health")

    assert respuesta.status_code == 200
    cuerpo = respuesta.json()
    assert cuerpo["estado"] == "ok" and cuerpo["bd"] == "ok"
    assert cuerpo["entorno"] == "pruebas"


@pytest.mark.integracion
@pytest.mark.caso("CP-DV-03")
def test_cada_peticion_se_registra_con_request_id(cliente, caplog):
    with caplog.at_level(logging.INFO, logger="incidentflow"):
        respuesta = cliente.get("/api/incidencias/1", headers={"X-Request-ID": "prueba-123"})

    assert respuesta.headers["X-Request-ID"] == "prueba-123"
    peticiones = [r for r in caplog.records if getattr(r, "evento", None) == "peticion"]
    assert peticiones, "no se registró la petición"
    registro = peticiones[-1]
    assert registro.levelname == "WARNING"  # 401 se registra como advertencia
    linea = json.loads(FormateadorJSON().format(registro))
    assert linea["request_id"] == "prueba-123"
    assert linea["codigo"] == 401
    assert linea["ruta"] == "/api/incidencias/1"


@pytest.mark.integracion
@pytest.mark.caso("CP-DV-03")
def test_error_no_controlado_responde_500_y_queda_en_el_log(bd_limpia, caplog):
    @bd_limpia.get("/api/_falla_de_prueba", include_in_schema=False)
    def falla():
        raise RuntimeError("fallo simulado")

    with caplog.at_level(logging.ERROR, logger="incidentflow"), TestClient(bd_limpia) as c:
        respuesta = c.get("/api/_falla_de_prueba")

    assert respuesta.status_code == 500
    assert respuesta.json()["error"] == "interno"
    assert "request_id" in respuesta.json()
    error = next(r for r in caplog.records if getattr(r, "evento", None) == "error_interno")
    linea = json.loads(FormateadorJSON().format(error))
    assert "RuntimeError: fallo simulado" in linea["traza"]


@pytest.mark.integracion
@pytest.mark.caso("CP-ST-09")
def test_la_clave_nunca_aparece_en_logs_ni_respuestas(api, caplog):
    clave = "ClaveSecretaUnica987"
    with caplog.at_level(logging.DEBUG, logger="incidentflow"):
        registro = api.cliente.post(
            "/api/auth/registro",
            json={"nombre": "Ana", "email": "ana@example.com", "clave": clave},
        )
        login = api.cliente.post(
            "/api/auth/login", json={"email": "ana@example.com", "clave": clave}
        )
        api.cliente.post("/api/auth/login", json={"email": "ana@example.com", "clave": "x"})

    assert clave not in registro.text and clave not in login.text
    assert "hash" not in registro.text
    todo_el_log = "\n".join(FormateadorJSON().format(r) for r in caplog.records)
    assert clave not in todo_el_log
