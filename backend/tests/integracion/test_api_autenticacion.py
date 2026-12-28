"""CP-IT-03, CP-IT-04 y CP-IT-05: autenticación y autorización a través de la API,
con la lógica de negocio y PostgreSQL reales."""

import pytest
from sqlalchemy import text

pytestmark = pytest.mark.integracion


@pytest.mark.caso("CP-IT-03")
def test_registro_login_y_acceso_a_ruta_protegida(api):
    cliente = api.cliente

    assert cliente.get("/api/incidencias").status_code == 401  # sin token

    usuario, cabeceras = api.registrar_y_entrar("Carla")
    assert usuario["rol"] == "usuario"
    assert "clave" not in usuario and "hash_clave" not in usuario

    respuesta = cliente.get("/api/auth/yo", headers=cabeceras)
    assert respuesta.status_code == 200
    assert respuesta.json()["id"] == usuario["id"]
    assert cliente.get("/api/incidencias", headers=cabeceras).status_code == 200


@pytest.mark.caso("CP-IT-03")
def test_clave_guardada_en_bd_es_hash_bcrypt(api, bd_limpia):
    usuario, _ = api.registrar_y_entrar("Hash")

    with bd_limpia.state.motor.connect() as conexion:
        hash_guardado = conexion.execute(
            text("SELECT hash_clave FROM usuarios WHERE id = :id"), {"id": usuario["id"]}
        ).scalar_one()
    assert hash_guardado.startswith("$2b$")


@pytest.mark.caso("CP-IT-03")
@pytest.mark.parametrize(
    "cabecera",
    ["Bearer token.invalido", "Bearer ", "Basic abc", ""],
)
def test_tokens_malformados_responden_401(api, cabecera):
    respuesta = api.cliente.get("/api/incidencias", headers={"Authorization": cabecera})

    assert respuesta.status_code == 401
    assert respuesta.json()["error"] in ("token_invalido", "no_autenticado")


@pytest.mark.caso("CP-IT-03")
def test_credenciales_incorrectas_responden_401_sin_revelar_el_motivo(api):
    api.registrar_y_entrar("Pedro")

    mala_clave = api.cliente.post(
        "/api/auth/login", json={"email": "admin@example.com", "clave": "incorrecta"}
    )
    sin_usuario = api.cliente.post(
        "/api/auth/login", json={"email": "nadie@example.com", "clave": "incorrecta"}
    )

    assert mala_clave.status_code == sin_usuario.status_code == 401
    assert mala_clave.json() == sin_usuario.json()


@pytest.mark.caso("CP-IT-04")
def test_logout_revoca_el_token(api):
    _, cabeceras = api.registrar_y_entrar("Sofia")

    assert api.cliente.post("/api/auth/logout", headers=cabeceras).status_code == 204
    respuesta = api.cliente.get("/api/incidencias", headers=cabeceras)

    assert respuesta.status_code == 401
    assert "cerrada" in respuesta.json()["detalle"]


@pytest.mark.caso("CP-IT-04")
def test_logout_no_afecta_otras_sesiones_del_mismo_usuario(api):
    primera = api.entrar_admin()
    segunda = api.entrar_admin()

    api.cliente.post("/api/auth/logout", headers=primera)

    assert api.cliente.get("/api/auth/yo", headers=segunda).status_code == 200


@pytest.mark.caso("CP-IT-05")
def test_solo_el_admin_elimina_incidencias(api):
    _, usuario = api.registrar_y_entrar("Creador")
    incidencia = api.crear_incidencia(usuario)
    ruta = f"/api/incidencias/{incidencia['id']}"

    denegado = api.cliente.delete(ruta, headers=usuario)
    assert denegado.status_code == 403
    assert api.cliente.get(ruta, headers=usuario).status_code == 200  # sigue existiendo

    assert api.cliente.delete(ruta, headers=api.entrar_admin()).status_code == 204
    assert api.cliente.get(ruta, headers=usuario).status_code == 404


@pytest.mark.caso("CP-IT-05")
def test_metricas_solo_para_administradores(api):
    _, usuario = api.registrar_y_entrar("Normal")

    assert api.cliente.get("/api/metricas", headers=usuario).status_code == 403
    respuesta = api.cliente.get("/api/metricas", headers=api.entrar_admin())
    assert respuesta.status_code == 200
    assert respuesta.json()["peticiones_totales"] >= 1
