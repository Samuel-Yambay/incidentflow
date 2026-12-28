"""Pruebas unitarias de hash de contraseñas, tokens JWT y permisos por rol."""

from datetime import timedelta

import jwt
import pytest

from app.modulos.incidencias.dominio import EstadoIncidencia
from app.modulos.usuarios.dominio import Usuario
from app.nucleo.errores import TokenInvalidoError
from app.nucleo.seguridad import GestorTokens, HasherClaves
from tests import fabricas
from tests.fabricas import FECHA_BASE

pytestmark = pytest.mark.unitaria

SECRETO = "s" * 40


@pytest.mark.caso("CP-UT-06")
def test_hash_de_clave_es_bcrypt_con_sal_y_se_verifica():
    hasher = HasherClaves(rondas=4)
    clave = "ClaveSegura123"

    hash_1 = hasher.generar(clave)
    hash_2 = hasher.generar(clave)

    assert clave not in hash_1
    assert hash_1.startswith("$2b$04$")  # identificador de bcrypt y costo
    assert hash_1 != hash_2  # sal aleatoria: mismo texto, hashes distintos
    assert hasher.verificar(clave, hash_1)
    assert not hasher.verificar("OtraClave123", hash_1)


@pytest.mark.caso("CP-UT-06")
def test_hash_corrupto_nunca_autentica():
    assert HasherClaves(rondas=4).verificar("cualquiera", "no-es-un-hash") is False


@pytest.mark.caso("CP-UT-07")
def test_solo_el_admin_puede_eliminar_incidencias():
    assert fabricas.admin().puede_eliminar_incidencias() is True
    assert fabricas.usuario().puede_eliminar_incidencias() is False


@pytest.mark.caso("CP-UT-07")
@pytest.mark.parametrize(
    ("usuario", "esperado"),
    [
        (fabricas.usuario(1), True),  # creador
        (fabricas.usuario(2), True),  # responsable
        (fabricas.usuario(3), False),  # ajeno
        (fabricas.admin(), True),  # administrador
    ],
)
def test_permiso_de_modificacion_por_relacion_con_la_incidencia(usuario, esperado):
    inc = fabricas.incidencia(EstadoIncidencia.PENDIENTE, creador_id=1, responsable_id=2)

    assert inc.puede_ser_modificada_por(usuario) is esperado


@pytest.mark.caso("CP-UT-07")
def test_email_se_normaliza_en_minusculas():
    assert Usuario.normalizar_email("  Ana@Correo.COM ") == "ana@correo.com"


@pytest.mark.caso("CP-UT-13")
def test_token_emitido_se_decodifica_con_sus_datos():
    gestor = GestorTokens(SECRETO, 30)

    token, datos = gestor.emitir(7, "usuario")
    leido = gestor.decodificar(token)

    assert leido.usuario_id == 7
    assert leido.rol == "usuario"
    assert leido.jti == datos.jti


@pytest.mark.caso("CP-UT-13")
def test_token_expirado_es_rechazado():
    gestor = GestorTokens(SECRETO, 1, reloj=lambda: FECHA_BASE - timedelta(days=1))
    token, _ = gestor.emitir(7, "usuario")

    with pytest.raises(TokenInvalidoError, match="expiró"):
        GestorTokens(SECRETO, 1).decodificar(token)


@pytest.mark.caso("CP-UT-13")
def test_token_firmado_con_otro_secreto_es_rechazado():
    token, _ = GestorTokens("x" * 40, 30).emitir(7, "admin")

    with pytest.raises(TokenInvalidoError):
        GestorTokens(SECRETO, 30).decodificar(token)


@pytest.mark.caso("CP-UT-13")
def test_token_sin_jti_es_rechazado():
    token = jwt.encode({"sub": "7", "exp": 9999999999}, SECRETO, algorithm="HS256")

    with pytest.raises(TokenInvalidoError):
        GestorTokens(SECRETO, 30).decodificar(token)
