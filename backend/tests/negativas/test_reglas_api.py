"""Pruebas negativas y de valores límite a través de la API (con PostgreSQL real)."""

import secrets

import pytest

pytestmark = [pytest.mark.integracion, pytest.mark.negativa]


@pytest.mark.caso("CP-NL-01")
@pytest.mark.parametrize(
    "cuerpo",
    [
        {"prioridad": "media"},  # sin campo título
        {"titulo": "", "prioridad": "media"},
        {"titulo": "    ", "prioridad": "media"},
        {"titulo": None, "prioridad": "media"},
    ],
    ids=["ausente", "vacio", "espacios", "nulo"],
)
def test_api_rechaza_incidencia_sin_titulo(api, cuerpo):
    _, cabeceras = api.registrar_y_entrar()

    respuesta = api.cliente.post("/api/incidencias", json=cuerpo, headers=cabeceras)

    assert respuesta.status_code == 422
    listado = api.cliente.get("/api/incidencias", headers=cabeceras).json()
    assert listado["total"] == 0


@pytest.mark.caso("CP-NL-02")
@pytest.mark.parametrize(("longitud", "codigo"), [(1, 201), (150, 201), (151, 422)])
def test_api_limites_del_titulo(api, longitud, codigo):
    _, cabeceras = api.registrar_y_entrar()

    respuesta = api.cliente.post(
        "/api/incidencias", json={"titulo": "t" * longitud, "prioridad": "baja"}, headers=cabeceras
    )

    assert respuesta.status_code == codigo


@pytest.mark.caso("CP-NL-03")
@pytest.mark.parametrize("prioridad", ["urgente", "", "medio"])
def test_api_rechaza_prioridad_invalida(api, prioridad):
    _, cabeceras = api.registrar_y_entrar()

    respuesta = api.cliente.post(
        "/api/incidencias", json={"titulo": "Válido", "prioridad": prioridad}, headers=cabeceras
    )

    assert respuesta.status_code == 422
    assert respuesta.json()["error"] == "prioridad_invalida"


@pytest.mark.caso("CP-NL-04")
def test_api_no_modifica_incidencia_cerrada(api):
    _, cabeceras = api.registrar_y_entrar()
    inc = api.crear_incidencia(cabeceras, titulo="Original")
    ruta = f"/api/incidencias/{inc['id']}"
    for estado in ("en_proceso", "resuelta", "cerrada"):
        api.cliente.patch(ruta, json={"estado": estado}, headers=cabeceras)

    respuesta = api.cliente.patch(ruta, json={"titulo": "Cambiado"}, headers=cabeceras)

    assert respuesta.status_code == 409
    assert respuesta.json()["error"] == "incidencia_cerrada"
    assert api.cliente.get(ruta, headers=cabeceras).json()["titulo"] == "Original"


@pytest.mark.caso("CP-NL-05")
def test_api_no_asigna_a_usuario_inexistente(api):
    _, cabeceras = api.registrar_y_entrar()
    inc = api.crear_incidencia(cabeceras)
    ruta = f"/api/incidencias/{inc['id']}"

    respuesta = api.cliente.put(
        f"{ruta}/responsable", json={"responsable_id": 999999}, headers=cabeceras
    )

    assert respuesta.status_code == 404
    assert respuesta.json()["error"] == "usuario_no_encontrado"
    assert api.cliente.get(ruta, headers=cabeceras).json()["responsable_id"] is None


@pytest.mark.caso("CP-NL-06")
@pytest.mark.parametrize(("segundos", "codigo"), [(-1, 422), (0, 200), (1, 200)])
def test_api_limite_de_fecha_de_resolucion(api, segundos, codigo):
    from datetime import datetime, timedelta

    _, cabeceras = api.registrar_y_entrar()
    inc = api.crear_incidencia(cabeceras)
    ruta = f"/api/incidencias/{inc['id']}"
    api.cliente.patch(ruta, json={"estado": "en_proceso"}, headers=cabeceras)
    registro = datetime.fromisoformat(inc["fecha_registro"])
    fecha = (registro + timedelta(seconds=segundos)).isoformat()

    respuesta = api.cliente.patch(
        ruta, json={"estado": "resuelta", "fecha_resolucion": fecha}, headers=cabeceras
    )

    assert respuesta.status_code == codigo, respuesta.text
    estado = api.cliente.get(ruta, headers=cabeceras).json()["estado"]
    assert estado == ("resuelta" if codigo == 200 else "en_proceso")


@pytest.mark.caso("CP-NL-07")
def test_api_usuario_normal_no_elimina(api):
    _, cabeceras = api.registrar_y_entrar()
    inc = api.crear_incidencia(cabeceras)

    respuesta = api.cliente.delete(f"/api/incidencias/{inc['id']}", headers=cabeceras)

    assert respuesta.status_code == 403
    assert respuesta.json()["error"] == "permiso_denegado"
    assert api.cliente.get(f"/api/incidencias/{inc['id']}", headers=cabeceras).status_code == 200


@pytest.mark.caso("CP-NL-08")
def test_registro_con_email_repetido_responde_409(api):
    cuerpo = {"nombre": "Ana", "email": "ana@example.com", "clave": "ClaveSegura1"}
    assert api.cliente.post("/api/auth/registro", json=cuerpo).status_code == 201

    cuerpo["email"] = "  ANA@example.com "  # mismo email con otra forma
    respuesta = api.cliente.post("/api/auth/registro", json=cuerpo)

    assert respuesta.status_code == 409
    assert respuesta.json()["error"] == "email_duplicado"


@pytest.mark.caso("CP-NL-08")
@pytest.mark.parametrize(
    ("clave", "codigo"),
    [("a" * 7, 422), ("a" * 8, 201), ("a" * 72, 201), ("a" * 73, 422), ("ñ" * 37, 422)],
    ids=["7", "8", "72", "73", "74_bytes"],
)
def test_limites_de_longitud_de_la_clave(api, clave, codigo):
    cuerpo = {"nombre": "Ana", "email": f"{secrets.token_hex(4)}@example.com", "clave": clave}

    assert api.cliente.post("/api/auth/registro", json=cuerpo).status_code == codigo


@pytest.mark.caso("CP-NL-08")
@pytest.mark.parametrize(
    "cuerpo",
    [
        {"nombre": "Ana", "email": "no-es-email", "clave": "ClaveSegura1"},
        {"nombre": "", "email": "a@example.com", "clave": "ClaveSegura1"},
        {"email": "a@example.com", "clave": "ClaveSegura1"},
    ],
    ids=["email_mal_formado", "nombre_vacio", "sin_nombre"],
)
def test_registro_con_datos_invalidos_responde_422(api, cuerpo):
    assert api.cliente.post("/api/auth/registro", json=cuerpo).status_code == 422
