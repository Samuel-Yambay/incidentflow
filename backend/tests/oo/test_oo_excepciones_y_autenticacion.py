"""CP-OO-04: jerarquía de excepciones y su traducción a HTTP.
CP-OO-05: ServicioAutenticacion con colaboradores simulados (mocks)."""

from datetime import UTC, datetime
from unittest.mock import Mock

import pytest
from fastapi import FastAPI
from fastapi.testclient import TestClient

from app.modulos.autenticacion.servicio import MENSAJE_CREDENCIALES, ServicioAutenticacion
from app.modulos.usuarios.dominio import Rol, Usuario
from app.nucleo import errores
from app.nucleo.manejadores import registrar_manejadores
from app.nucleo.seguridad import DatosToken

pytestmark = pytest.mark.oo

# (excepción, familia, código HTTP esperado)
JERARQUIA = [
    (errores.TituloInvalidoError, errores.ErrorValidacion, 422),
    (errores.PrioridadInvalidaError, errores.ErrorValidacion, 422),
    (errores.FechaResolucionInvalidaError, errores.ErrorValidacion, 422),
    (errores.IncidenciaNoEncontradaError, errores.ErrorNoEncontrado, 404),
    (errores.UsuarioNoEncontradoError, errores.ErrorNoEncontrado, 404),
    (errores.IncidenciaCerradaError, errores.ErrorConflicto, 409),
    (errores.TransicionInvalidaError, errores.ErrorConflicto, 409),
    (errores.EmailDuplicadoError, errores.ErrorConflicto, 409),
    (errores.PermisoDenegadoError, errores.ErrorDominio, 403),
    (errores.CredencialesInvalidasError, errores.ErrorAutenticacion, 401),
    (errores.TokenInvalidoError, errores.ErrorAutenticacion, 401),
]


@pytest.mark.caso("CP-OO-04")
@pytest.mark.parametrize(("excepcion", "familia", "codigo_http"), JERARQUIA)
def test_jerarquia_de_excepciones(excepcion, familia, codigo_http):
    error = excepcion("mensaje de prueba")

    assert isinstance(error, familia)
    assert isinstance(error, errores.ErrorDominio)  # polimorfismo: todas son ErrorDominio
    assert error.codigo_http == codigo_http
    assert error.mensaje == "mensaje de prueba"


@pytest.mark.caso("CP-OO-04")
@pytest.mark.parametrize(("excepcion", "familia", "codigo_http"), JERARQUIA)
def test_manejador_global_traduce_cada_excepcion(excepcion, familia, codigo_http):
    app = FastAPI()
    registrar_manejadores(app)

    @app.get("/falla")
    def falla():
        raise excepcion("detalle de la regla")

    respuesta = TestClient(app).get("/falla")

    assert respuesta.status_code == codigo_http
    assert respuesta.json() == {"error": excepcion.codigo, "detalle": "detalle de la regla"}


@pytest.mark.caso("CP-OO-04")
@pytest.mark.parametrize(
    ("metodo", "ruta", "codigo_http", "codigo_error"),
    [
        ("GET", "/api/no-existe", 404, "ruta_no_encontrada"),
        ("DELETE", "/recurso", 405, "metodo_no_permitido"),
    ],
)
def test_errores_http_del_framework_usan_el_formato_uniforme(
    metodo, ruta, codigo_http, codigo_error
):
    """Regresión DEF-006: las rutas inexistentes respondían {"detail": "Not Found"}."""
    app = FastAPI()
    registrar_manejadores(app)

    @app.get("/recurso")
    def recurso():
        return {}

    respuesta = TestClient(app).request(metodo, ruta)

    assert respuesta.status_code == codigo_http
    assert respuesta.json()["error"] == codigo_error
    assert set(respuesta.json()) == {"error", "detalle"}
    if codigo_http == 405:
        assert respuesta.headers["allow"] == "GET"  # se conservan las cabeceras originales


# ---------------------------------------------------------------------------
# CP-OO-05
# ---------------------------------------------------------------------------


@pytest.fixture
def servicio_y_mocks():
    repo_usuarios = Mock(name="RepositorioUsuarios")
    repo_tokens = Mock(name="RepositorioTokensRevocados")
    hasher = Mock(name="HasherClaves")
    gestor_tokens = Mock(name="GestorTokens")
    confirmar = Mock(name="confirmar")
    servicio = ServicioAutenticacion(repo_usuarios, repo_tokens, hasher, gestor_tokens, confirmar)
    return servicio, repo_usuarios, repo_tokens, hasher, gestor_tokens, confirmar


def _usuario() -> Usuario:
    return Usuario(
        id=3, nombre="Ana", email="ana@example.com", hash_clave="$2b$hash", rol=Rol.USUARIO
    )


@pytest.mark.caso("CP-OO-05")
def test_login_valido_emite_token(servicio_y_mocks):
    servicio, repo_usuarios, _, hasher, gestor_tokens, _ = servicio_y_mocks
    repo_usuarios.obtener_por_email.return_value = _usuario()
    hasher.verificar.return_value = True
    gestor_tokens.emitir.return_value = ("token.jwt", Mock())

    sesion = servicio.iniciar_sesion("  ANA@example.com ", "clave")

    repo_usuarios.obtener_por_email.assert_called_once_with("ana@example.com")
    hasher.verificar.assert_called_once_with("clave", "$2b$hash")
    gestor_tokens.emitir.assert_called_once_with(3, "usuario")
    assert sesion.token == "token.jwt"


@pytest.mark.caso("CP-OO-05")
def test_clave_incorrecta_y_email_inexistente_dan_el_mismo_error(servicio_y_mocks):
    servicio, repo_usuarios, _, hasher, gestor_tokens, _ = servicio_y_mocks

    repo_usuarios.obtener_por_email.return_value = _usuario()
    hasher.verificar.return_value = False
    with pytest.raises(errores.CredencialesInvalidasError) as error_clave:
        servicio.iniciar_sesion("ana@example.com", "mala")

    repo_usuarios.obtener_por_email.return_value = None
    with pytest.raises(errores.CredencialesInvalidasError) as error_email:
        servicio.iniciar_sesion("nadie@example.com", "mala")

    # El mensaje no revela si falló el email o la clave
    assert error_clave.value.mensaje == error_email.value.mensaje == MENSAJE_CREDENCIALES
    hasher.simular_verificacion.assert_called_once_with("mala")
    gestor_tokens.emitir.assert_not_called()


@pytest.mark.caso("CP-OO-05")
def test_registro_guarda_hash_y_no_la_clave(servicio_y_mocks):
    servicio, repo_usuarios, _, hasher, _, confirmar = servicio_y_mocks
    repo_usuarios.obtener_por_email.return_value = None
    hasher.generar.return_value = "$2b$12$hash"

    usuario = servicio.registrar(" Ana ", "Ana@Example.COM", "ClaveSegura1")

    guardado = repo_usuarios.agregar.call_args.args[0]
    assert guardado is usuario
    assert guardado.hash_clave == "$2b$12$hash"
    assert guardado.email == "ana@example.com"
    assert guardado.nombre == "Ana"
    assert guardado.rol is Rol.USUARIO
    confirmar.assert_called_once()


@pytest.mark.caso("CP-OO-05")
def test_registro_con_email_duplicado_no_persiste(servicio_y_mocks):
    servicio, repo_usuarios, _, hasher, _, confirmar = servicio_y_mocks
    repo_usuarios.obtener_por_email.return_value = _usuario()

    with pytest.raises(errores.EmailDuplicadoError):
        servicio.registrar("Ana", "ana@example.com", "ClaveSegura1")
    hasher.generar.assert_not_called()
    repo_usuarios.agregar.assert_not_called()
    confirmar.assert_not_called()


@pytest.mark.caso("CP-OO-05")
def test_token_revocado_es_rechazado_y_logout_revoca(servicio_y_mocks):
    servicio, repo_usuarios, repo_tokens, _, gestor_tokens, confirmar = servicio_y_mocks
    datos = DatosToken(3, "usuario", "jti-1", datetime(2027, 1, 1, tzinfo=UTC))
    gestor_tokens.decodificar.return_value = datos

    servicio.cerrar_sesion("token")
    repo_tokens.revocar.assert_called_once_with("jti-1", 3, datos.expira_en)
    confirmar.assert_called_once()

    repo_tokens.esta_revocado.return_value = True
    with pytest.raises(errores.TokenInvalidoError):
        servicio.autenticar_token("token")
    repo_usuarios.obtener_por_id.assert_not_called()


@pytest.mark.caso("CP-OO-05")
def test_token_de_usuario_eliminado_es_rechazado(servicio_y_mocks):
    servicio, repo_usuarios, repo_tokens, _, gestor_tokens, _ = servicio_y_mocks
    gestor_tokens.decodificar.return_value = DatosToken(
        3, "usuario", "jti-2", datetime(2027, 1, 1, tzinfo=UTC)
    )
    repo_tokens.esta_revocado.return_value = False
    repo_usuarios.obtener_por_id.return_value = None

    with pytest.raises(errores.TokenInvalidoError):
        servicio.autenticar_token("token")


@pytest.mark.caso("CP-OO-05")
def test_admin_inicial_solo_se_crea_una_vez(servicio_y_mocks):
    servicio, repo_usuarios, _, hasher, _, _ = servicio_y_mocks
    hasher.generar.return_value = "$2b$hash"

    repo_usuarios.obtener_por_email.return_value = None
    assert servicio.asegurar_admin_inicial("admin@example.com", "ClaveAdmin1", "Admin") is True
    assert repo_usuarios.agregar.call_args.args[0].rol is Rol.ADMIN

    repo_usuarios.obtener_por_email.return_value = _usuario()
    assert servicio.asegurar_admin_inicial("admin@example.com", "ClaveAdmin1", "Admin") is False
    assert servicio.asegurar_admin_inicial(None, None, "Admin") is False
