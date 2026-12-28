"""Pruebas unitarias de la entidad Incidencia (sin base de datos)."""

from datetime import timedelta

import pytest

from app.modulos.incidencias.dominio import Cambio, EstadoIncidencia, Incidencia, Prioridad
from app.nucleo.errores import TransicionInvalidaError
from tests import fabricas
from tests.fabricas import FECHA_BASE

pytestmark = pytest.mark.unitaria


@pytest.mark.caso("CP-UT-01")
def test_crear_incidencia_valida_queda_pendiente_con_fecha_de_registro():
    inc = Incidencia.crear("Falla impresora", "No imprime", "media", 1, FECHA_BASE)

    assert inc.titulo == "Falla impresora"
    assert inc.prioridad is Prioridad.MEDIA
    assert inc.estado is EstadoIncidencia.PENDIENTE
    assert inc.fecha_registro == FECHA_BASE
    assert inc.fecha_resolucion is None
    assert inc.responsable_id is None


@pytest.mark.caso("CP-UT-02")
def test_titulo_y_descripcion_se_guardan_sin_espacios_extremos():
    inc = Incidencia.crear("   Error VPN  ", "  detalle  ", "alta", 1, FECHA_BASE)

    assert inc.titulo == "Error VPN"
    assert inc.descripcion == "detalle"


@pytest.mark.caso("CP-UT-02")
def test_fecha_sin_zona_horaria_se_interpreta_como_utc():
    inc = Incidencia.crear("Error", "", "alta", 1, FECHA_BASE.replace(tzinfo=None))

    assert inc.fecha_registro == FECHA_BASE


@pytest.mark.caso("CP-UT-03")
@pytest.mark.parametrize(
    ("entrada", "esperada"),
    [
        ("baja", Prioridad.BAJA),
        ("media", Prioridad.MEDIA),
        ("alta", Prioridad.ALTA),
        ("critica", Prioridad.CRITICA),
        ("Crítica", Prioridad.CRITICA),  # se acepta con tilde y mayúscula
        (" ALTA ", Prioridad.ALTA),
    ],
)
def test_prioridades_validas_son_aceptadas(entrada, esperada):
    assert Prioridad.desde_texto(entrada) is esperada


@pytest.mark.caso("CP-UT-04")
def test_recorrido_completo_de_estados_validos():
    inc = fabricas.incidencia()
    hora = FECHA_BASE + timedelta(hours=1)

    inc.cambiar_estado("en_proceso", hora)
    assert inc.estado is EstadoIncidencia.EN_PROCESO
    inc.cambiar_estado("resuelta", hora)
    assert inc.estado is EstadoIncidencia.RESUELTA
    assert inc.fecha_resolucion == hora
    inc.cambiar_estado("cerrada", hora)
    assert inc.estado is EstadoIncidencia.CERRADA


@pytest.mark.caso("CP-UT-04")
def test_rechazar_solucion_devuelve_a_en_proceso_y_borra_fecha_resolucion():
    inc = fabricas.incidencia(EstadoIncidencia.RESUELTA)

    cambios = inc.cambiar_estado("en_proceso", FECHA_BASE + timedelta(hours=3))

    assert inc.estado is EstadoIncidencia.EN_PROCESO
    assert inc.fecha_resolucion is None
    assert [c.campo for c in cambios] == ["estado", "fecha_resolucion"]


@pytest.mark.caso("CP-UT-04")
def test_cambiar_al_mismo_estado_no_genera_cambios():
    inc = fabricas.incidencia(EstadoIncidencia.EN_PROCESO)

    assert inc.cambiar_estado("en_proceso", FECHA_BASE) == []


@pytest.mark.caso("CP-UT-05")
@pytest.mark.parametrize(
    ("origen", "destino"),
    [
        (EstadoIncidencia.PENDIENTE, "resuelta"),
        (EstadoIncidencia.PENDIENTE, "cerrada"),
        (EstadoIncidencia.EN_PROCESO, "cerrada"),
        (EstadoIncidencia.EN_PROCESO, "pendiente"),
        (EstadoIncidencia.RESUELTA, "pendiente"),
    ],
)
def test_transiciones_invalidas_son_rechazadas(origen, destino):
    inc = fabricas.incidencia(origen)

    with pytest.raises(TransicionInvalidaError):
        inc.cambiar_estado(destino, FECHA_BASE + timedelta(hours=5))
    assert inc.estado is origen  # el objeto no cambia si la operación falla


@pytest.mark.caso("CP-UT-09")
def test_actualizar_devuelve_un_cambio_por_campo_modificado():
    inc = fabricas.incidencia()

    cambios = inc.actualizar(prioridad="alta", titulo="Falla de impresora")

    # El título no cambió (mismo valor), solo la prioridad
    assert cambios == [Cambio("prioridad", "media", "alta")]
    assert inc.prioridad is Prioridad.ALTA


@pytest.mark.caso("CP-UT-09")
def test_actualizar_sin_cambios_reales_devuelve_lista_vacia():
    inc = fabricas.incidencia()

    assert inc.actualizar(titulo="Falla de impresora", descripcion="No imprime") == []


@pytest.mark.caso("CP-UT-09")
def test_asignar_registra_cambio_de_responsable():
    inc = fabricas.incidencia()

    assert inc.asignar(5) == [Cambio("responsable_id", None, "5")]
    assert inc.asignar(5) == []  # reasignar al mismo no genera cambio
    assert inc.asignar(None) == [Cambio("responsable_id", "5", None)]


@pytest.mark.caso("CP-UT-11")
def test_reabrir_incidencia_cerrada_permite_modificarla_otra_vez():
    inc = fabricas.incidencia(EstadoIncidencia.CERRADA)

    cambios = inc.reabrir()
    inc.actualizar(titulo="Falla de impresora del piso 2")

    assert inc.estado is EstadoIncidencia.EN_PROCESO
    assert inc.fecha_resolucion is None
    assert cambios[0] == Cambio("estado", "cerrada", "en_proceso")
    assert inc.titulo == "Falla de impresora del piso 2"


@pytest.mark.caso("CP-UT-11")
def test_reabrir_incidencia_que_no_esta_cerrada_es_rechazado():
    inc = fabricas.incidencia(EstadoIncidencia.EN_PROCESO)

    with pytest.raises(TransicionInvalidaError):
        inc.reabrir()


@pytest.mark.caso("CP-UT-11")
def test_corregir_fecha_de_resolucion_de_incidencia_resuelta():
    inc = fabricas.incidencia(EstadoIncidencia.RESUELTA)
    nueva = FECHA_BASE + timedelta(hours=1)

    assert inc.registrar_resolucion(nueva)[0].campo == "fecha_resolucion"
    assert inc.fecha_resolucion == nueva
    assert inc.registrar_resolucion(nueva) == []


@pytest.mark.caso("CP-UT-11")
def test_fecha_de_resolucion_solo_en_incidencias_resueltas():
    inc = fabricas.incidencia(EstadoIncidencia.EN_PROCESO)

    with pytest.raises(TransicionInvalidaError):
        inc.registrar_resolucion(FECHA_BASE + timedelta(hours=1))
