"""Configuración común de pytest.

1. Fixtures de integración: crean la app contra un PostgreSQL REAL de pruebas
   (variable TEST_DATABASE_URL). Antes de cada prueba se vacían las tablas.
2. Un reporte por caso de prueba: cada prueba marcada con @pytest.mark.caso("CP-XX-NN")
   se agrupa por su identificador y al final se escribe reportes/casos_prueba.json y .md.
   Ese archivo es la fuente del "resultado obtenido" de docs/trazabilidad.md.
"""

import json
import os
import secrets
from collections import defaultdict
from datetime import datetime
from pathlib import Path

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import text
from sqlalchemy.engine import make_url

RAIZ_BACKEND = Path(__file__).resolve().parent.parent
TABLAS = "historial_cambios, tokens_revocados, incidencias, usuarios"


# ---------------------------------------------------------------------------
# Opciones de línea de comandos
# ---------------------------------------------------------------------------


def pytest_addoption(parser: pytest.Parser) -> None:
    parser.addoption(
        "--requiere-bd",
        action="store_true",
        help="Falla (en lugar de omitir) las pruebas de integración si no hay PostgreSQL",
    )


# ---------------------------------------------------------------------------
# Reporte por caso de prueba
# ---------------------------------------------------------------------------

_resultados: dict[str, list[dict]] = defaultdict(list)


@pytest.hookimpl(hookwrapper=True)
def pytest_runtest_makereport(item: pytest.Item, call):
    resultado = yield
    reporte = resultado.get_result()
    marca = item.get_closest_marker("caso")
    if marca is None:
        return
    # Se registra la fase "call", o la fase "setup" si falló u omitió antes de ejecutarse
    if reporte.when == "call" or (reporte.when == "setup" and reporte.outcome != "passed"):
        for caso in marca.args:
            _resultados[caso].append(
                {
                    "prueba": item.nodeid,
                    "resultado": reporte.outcome,
                    "duracion_s": reporte.duration,
                }
            )


def _estado(pruebas: list[dict]) -> str:
    resultados = {p["resultado"] for p in pruebas}
    if "failed" in resultados:
        return "Fallido"
    if resultados == {"passed"}:
        return "Aprobado"
    if "passed" in resultados:
        return "Parcial (hay pruebas omitidas)"
    return "Omitido"


def pytest_sessionfinish(session: pytest.Session, exitstatus: int) -> None:
    if not _resultados:
        return
    carpeta = RAIZ_BACKEND / "reportes"
    carpeta.mkdir(exist_ok=True)
    fecha = datetime.now().isoformat(timespec="seconds")
    resumen = {
        caso: {
            "estado": _estado(pruebas),
            "aprobadas": sum(p["resultado"] == "passed" for p in pruebas),
            "fallidas": sum(p["resultado"] == "failed" for p in pruebas),
            "omitidas": sum(p["resultado"] == "skipped" for p in pruebas),
            "pruebas": pruebas,
        }
        for caso, pruebas in sorted(_resultados.items())
    }
    (carpeta / "casos_prueba.json").write_text(
        json.dumps({"fecha": fecha, "casos": resumen}, indent=2, ensure_ascii=False),
        encoding="utf-8",
    )
    lineas = [
        f"# Resultado por caso de prueba ({fecha})",
        "",
        "| Caso | Estado | Aprobadas | Fallidas | Omitidas |",
        "|---|---|---|---|---|",
    ]
    for caso, datos in resumen.items():
        lineas.append(
            f"| {caso} | {datos['estado']} | {datos['aprobadas']} | "
            f"{datos['fallidas']} | {datos['omitidas']} |"
        )
    (carpeta / "casos_prueba.md").write_text("\n".join(lineas) + "\n", encoding="utf-8")


# ---------------------------------------------------------------------------
# Fixtures de integración (PostgreSQL real)
# ---------------------------------------------------------------------------


@pytest.fixture(scope="session")
def url_bd_pruebas(request: pytest.FixtureRequest) -> str:
    url = os.environ.get("TEST_DATABASE_URL")
    if not url:
        mensaje = "TEST_DATABASE_URL no está definida: se omiten las pruebas con PostgreSQL"
        if request.config.getoption("--requiere-bd"):
            pytest.fail(mensaje)
        pytest.skip(mensaje)
    nombre_bd = make_url(url).database or ""
    # Protección: las pruebas vacían tablas, nunca deben apuntar a la BD real
    if "prueba" not in nombre_bd and "test" not in nombre_bd:
        pytest.fail(f"La BD '{nombre_bd}' no parece de pruebas (debe contener 'prueba' o 'test')")
    return url


@pytest.fixture(scope="session")
def clave_admin() -> str:
    # Clave aleatoria generada en cada ejecución: no hay contraseñas en el repositorio
    return secrets.token_urlsafe(16)


@pytest.fixture(scope="session")
def config_pruebas(url_bd_pruebas: str, clave_admin: str):
    from app.nucleo.config import Configuracion

    return Configuracion(
        entorno="pruebas",
        database_url=url_bd_pruebas,
        jwt_secret=secrets.token_urlsafe(48),
        bcrypt_rondas=4,  # mínimo de bcrypt: acelera las pruebas sin cambiar el algoritmo
        log_nivel="INFO",
        admin_email="admin@example.com",
        admin_clave=clave_admin,
        admin_nombre="Admin Pruebas",
    )


@pytest.fixture(scope="session")
def app_pruebas(config_pruebas):
    from alembic import command
    from alembic.config import Config

    from app.main import crear_app

    # Se aplican las migraciones reales: así también se prueba el esquema de la BD
    config_alembic = Config(str(RAIZ_BACKEND / "alembic.ini"))
    config_alembic.set_main_option("sqlalchemy.url", config_pruebas.database_url)
    command.upgrade(config_alembic, "head")

    app = crear_app(config_pruebas)
    yield app
    app.state.motor.dispose()


@pytest.fixture
def bd_limpia(app_pruebas):
    """Vacía todas las tablas antes de cada prueba (aislamiento entre pruebas)."""
    with app_pruebas.state.motor.begin() as conexion:
        conexion.execute(text(f"TRUNCATE {TABLAS} RESTART IDENTITY CASCADE"))
    return app_pruebas


@pytest.fixture
def cliente(bd_limpia):
    # Al entrar se ejecuta el ciclo de vida de la app, que crea el administrador inicial
    with TestClient(bd_limpia) as cliente_http:
        yield cliente_http


@pytest.fixture
def sesion_bd(bd_limpia):
    sesion = bd_limpia.state.fabrica_sesiones()
    yield sesion
    sesion.rollback()
    sesion.close()


class Api:
    """Atajos para las pruebas de integración y de sistema."""

    def __init__(self, cliente: TestClient, clave_admin: str) -> None:
        self.cliente = cliente
        self._clave_admin = clave_admin
        self._contador = 0

    def registrar_y_entrar(self, nombre: str = "Usuario") -> tuple[dict, dict]:
        self._contador += 1
        email = f"usuario{self._contador}_{secrets.token_hex(3)}@example.com"
        clave = secrets.token_urlsafe(12)
        respuesta = self.cliente.post(
            "/api/auth/registro", json={"nombre": nombre, "email": email, "clave": clave}
        )
        assert respuesta.status_code == 201, respuesta.text
        return respuesta.json(), self.entrar(email, clave)

    def entrar(self, email: str, clave: str) -> dict:
        respuesta = self.cliente.post("/api/auth/login", json={"email": email, "clave": clave})
        assert respuesta.status_code == 200, respuesta.text
        return {"Authorization": f"Bearer {respuesta.json()['token_acceso']}"}

    def entrar_admin(self) -> dict:
        return self.entrar("admin@example.com", self._clave_admin)

    def crear_incidencia(self, cabeceras: dict, **datos) -> dict:
        cuerpo = {"titulo": "Falla de red", "descripcion": "Sin acceso", "prioridad": "media"}
        cuerpo.update(datos)
        respuesta = self.cliente.post("/api/incidencias", json=cuerpo, headers=cabeceras)
        assert respuesta.status_code == 201, respuesta.text
        return respuesta.json()


@pytest.fixture
def api(cliente, clave_admin) -> Api:
    return Api(cliente, clave_admin)
