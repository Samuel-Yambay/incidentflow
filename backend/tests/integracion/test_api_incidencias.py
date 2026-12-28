"""CP-IT-02, CP-IT-06, CP-IT-07 y CP-IT-08: API + lógica de negocio + PostgreSQL."""

import pytest
from sqlalchemy import text

pytestmark = pytest.mark.integracion


@pytest.mark.caso("CP-IT-02")
def test_crear_incidencia_guarda_fila_y_entrada_de_historial(api, bd_limpia):
    _, cabeceras = api.registrar_y_entrar("Ana")

    respuesta = api.cliente.post(
        "/api/incidencias",
        json={"titulo": "  Impresora sin tóner ", "descripcion": "Piso 3", "prioridad": "alta"},
        headers=cabeceras,
    )

    assert respuesta.status_code == 201
    creada = respuesta.json()
    assert creada["titulo"] == "Impresora sin tóner"
    assert creada["estado"] == "pendiente"
    assert creada["fecha_resolucion"] is None
    with bd_limpia.state.motor.connect() as conexion:
        filas = conexion.execute(
            text("SELECT campo, valor_nuevo FROM historial_cambios WHERE incidencia_id = :id"),
            {"id": creada["id"]},
        ).all()
    assert filas == [("creacion", "Impresora sin tóner")]


@pytest.mark.caso("CP-IT-02")
def test_consultar_detalle_e_inexistente(api):
    _, cabeceras = api.registrar_y_entrar()
    creada = api.crear_incidencia(cabeceras)

    detalle = api.cliente.get(f"/api/incidencias/{creada['id']}", headers=cabeceras)
    inexistente = api.cliente.get("/api/incidencias/999999", headers=cabeceras)

    assert detalle.status_code == 200 and detalle.json() == creada
    assert inexistente.status_code == 404
    assert inexistente.json()["error"] == "incidencia_no_encontrada"


@pytest.mark.caso("CP-IT-02")
def test_error_de_validacion_no_deja_datos_a_medias(api, bd_limpia):
    """Si la creación falla, no debe quedar ni la incidencia ni su historial."""
    _, cabeceras = api.registrar_y_entrar()

    respuesta = api.cliente.post(
        "/api/incidencias",
        json={"titulo": "Válido", "prioridad": "alta", "responsable_id": 999999},
        headers=cabeceras,
    )

    assert respuesta.status_code == 404
    with bd_limpia.state.motor.connect() as conexion:
        assert conexion.execute(text("SELECT count(*) FROM incidencias")).scalar_one() == 0
        assert conexion.execute(text("SELECT count(*) FROM historial_cambios")).scalar_one() == 0


@pytest.mark.caso("CP-IT-06")
def test_filtros_combinados_por_prioridad_estado_y_responsable(api):
    tecnico, cabeceras_tecnico = api.registrar_y_entrar("Técnico")
    _, cabeceras = api.registrar_y_entrar("Ana")
    a = api.crear_incidencia(cabeceras, titulo="A", prioridad="alta", responsable_id=tecnico["id"])
    api.crear_incidencia(cabeceras, titulo="B", prioridad="alta")
    api.crear_incidencia(cabeceras, titulo="C", prioridad="baja", responsable_id=tecnico["id"])
    d = api.crear_incidencia(cabeceras, titulo="D", prioridad="alta", responsable_id=tecnico["id"])
    api.cliente.patch(
        f"/api/incidencias/{d['id']}", json={"estado": "en_proceso"}, headers=cabeceras_tecnico
    )

    def titulos(**filtros):
        respuesta = api.cliente.get("/api/incidencias", params=filtros, headers=cabeceras)
        assert respuesta.status_code == 200, respuesta.text
        return sorted(i["titulo"] for i in respuesta.json()["items"])

    assert titulos(prioridad="alta") == ["A", "B", "D"]
    assert titulos(responsable_id=tecnico["id"]) == ["A", "C", "D"]
    assert titulos(estado="en_proceso") == ["D"]
    assert titulos(prioridad="alta", responsable_id=tecnico["id"], estado="pendiente") == ["A"]
    assert titulos(q="a") == ["A"]  # búsqueda por texto sin distinguir mayúsculas
    assert a["responsable_id"] == tecnico["id"]


@pytest.mark.caso("CP-IT-06")
@pytest.mark.parametrize(
    "filtros",
    [{"prioridad": "urgente"}, {"estado": "archivada"}, {"pagina": 0}, {"tamano": 101}],
)
def test_filtros_invalidos_responden_422(api, filtros):
    _, cabeceras = api.registrar_y_entrar()

    respuesta = api.cliente.get("/api/incidencias", params=filtros, headers=cabeceras)

    assert respuesta.status_code == 422
    assert respuesta.json()["error"] == "validacion"


@pytest.mark.caso("CP-IT-06")
def test_paginacion_devuelve_total_y_pagina(api):
    _, cabeceras = api.registrar_y_entrar()
    for numero in range(5):
        api.crear_incidencia(cabeceras, titulo=f"Inc {numero}")

    respuesta = api.cliente.get(
        "/api/incidencias", params={"pagina": 2, "tamano": 2}, headers=cabeceras
    ).json()

    assert respuesta["total"] == 5
    assert respuesta["pagina"] == 2
    assert len(respuesta["items"]) == 2


@pytest.mark.caso("CP-IT-07")
def test_modificar_y_asignar_generan_historial(api):
    tecnico, _ = api.registrar_y_entrar("Técnico")
    _, cabeceras = api.registrar_y_entrar("Ana")
    inc = api.crear_incidencia(cabeceras)
    ruta = f"/api/incidencias/{inc['id']}"

    editada = api.cliente.patch(
        ruta, json={"prioridad": "critica", "estado": "en_proceso"}, headers=cabeceras
    )
    asignada = api.cliente.put(
        f"{ruta}/responsable", json={"responsable_id": tecnico["id"]}, headers=cabeceras
    )
    historial = api.cliente.get(f"{ruta}/historial", headers=cabeceras).json()

    assert editada.status_code == 200 and editada.json()["prioridad"] == "critica"
    assert asignada.status_code == 200 and asignada.json()["responsable_id"] == tecnico["id"]
    campos = [(h["campo"], h["valor_anterior"], h["valor_nuevo"]) for h in historial]
    assert ("prioridad", "media", "critica") in campos
    assert ("estado", "pendiente", "en_proceso") in campos
    assert ("responsable_id", None, str(tecnico["id"])) in campos
    assert ("creacion", None, "Falla de red") in campos
    assert all(h["usuario_nombre"] == "Ana" for h in historial)


@pytest.mark.caso("CP-IT-07")
def test_ciclo_completo_resolver_cerrar_y_reabrir(api):
    _, cabeceras = api.registrar_y_entrar()
    inc = api.crear_incidencia(cabeceras)
    ruta = f"/api/incidencias/{inc['id']}"

    for estado in ("en_proceso", "resuelta", "cerrada"):
        respuesta = api.cliente.patch(ruta, json={"estado": estado}, headers=cabeceras)
        assert respuesta.status_code == 200, respuesta.text
    assert respuesta.json()["fecha_resolucion"] is not None

    reabierta = api.cliente.post(f"{ruta}/reabrir", headers=cabeceras)
    assert reabierta.status_code == 200
    assert reabierta.json()["estado"] == "en_proceso"
    assert reabierta.json()["fecha_resolucion"] is None


@pytest.mark.caso("CP-IT-07")
def test_responsable_asignado_puede_modificar(api):
    tecnico, cabeceras_tecnico = api.registrar_y_entrar("Técnico")
    _, cabeceras = api.registrar_y_entrar("Ana")
    inc = api.crear_incidencia(cabeceras, responsable_id=tecnico["id"])

    respuesta = api.cliente.patch(
        f"/api/incidencias/{inc['id']}", json={"estado": "en_proceso"}, headers=cabeceras_tecnico
    )

    assert respuesta.status_code == 200


@pytest.mark.caso("CP-IT-07")
def test_campos_desconocidos_en_patch_son_rechazados(api):
    _, cabeceras = api.registrar_y_entrar()
    inc = api.crear_incidencia(cabeceras)

    respuesta = api.cliente.patch(
        f"/api/incidencias/{inc['id']}", json={"creador_id": 99}, headers=cabeceras
    )

    assert respuesta.status_code == 422


@pytest.mark.caso("CP-IT-08")
def test_indicadores_coinciden_con_los_datos_insertados(api):
    tecnico, _ = api.registrar_y_entrar("Técnico")
    _, cabeceras = api.registrar_y_entrar()
    api.crear_incidencia(cabeceras, prioridad="alta")
    api.crear_incidencia(cabeceras, prioridad="baja", responsable_id=tecnico["id"])
    resuelta = api.crear_incidencia(cabeceras, prioridad="critica")
    for estado in ("en_proceso", "resuelta"):
        api.cliente.patch(
            f"/api/incidencias/{resuelta['id']}", json={"estado": estado}, headers=cabeceras
        )

    indicadores = api.cliente.get("/api/indicadores", headers=cabeceras).json()

    assert indicadores["total"] == 3
    assert indicadores["por_estado"] == {
        "pendiente": 2,
        "en_proceso": 0,
        "resuelta": 1,
        "cerrada": 0,
    }
    assert indicadores["por_prioridad"] == {"baja": 1, "media": 0, "alta": 1, "critica": 1}
    assert indicadores["sin_asignar"] == 2
    assert indicadores["porcentaje_resueltas"] == pytest.approx(33.33)
    assert indicadores["tiempo_medio_resolucion_horas"] is not None


@pytest.mark.caso("CP-IT-08")
def test_listado_de_usuarios_para_asignar(api):
    _, cabeceras = api.registrar_y_entrar("Zoe")

    usuarios = api.cliente.get("/api/usuarios", headers=cabeceras).json()

    assert {u["nombre"] for u in usuarios} == {"Zoe", "Admin Pruebas"}
    assert all("hash_clave" not in u for u in usuarios)
