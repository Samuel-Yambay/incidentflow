"""Pruebas negativas y de valores límite sobre las reglas de negocio, a nivel de dominio.

Técnicas: partición de equivalencia (clases válidas e inválidas) y análisis de valores
límite (justo antes, en y justo después del límite).
"""

from datetime import timedelta

import pytest

from app.modulos.incidencias.dominio import TITULO_MAX, EstadoIncidencia, Incidencia
from app.nucleo.errores import (
    DescripcionInvalidaError,
    EstadoInvalidoError,
    FechaResolucionInvalidaError,
    IncidenciaCerradaError,
    PrioridadInvalidaError,
    TituloInvalidoError,
)
from tests import fabricas
from tests.fabricas import FECHA_BASE

pytestmark = [pytest.mark.unitaria, pytest.mark.negativa]


@pytest.mark.caso("CP-NL-01")
@pytest.mark.parametrize("titulo", ["", "   ", "\t\n", None, 123])
def test_titulo_vacio_o_invalido_es_rechazado(titulo):
    with pytest.raises(TituloInvalidoError):
        Incidencia.crear(titulo, "desc", "media", 1, FECHA_BASE)


@pytest.mark.caso("CP-NL-02")
@pytest.mark.parametrize(
    ("longitud", "valido"),
    [(1, True), (TITULO_MAX - 1, True), (TITULO_MAX, True), (TITULO_MAX + 1, False)],
)
def test_limites_de_longitud_del_titulo(longitud, valido):
    titulo = "x" * longitud
    if valido:
        assert Incidencia.crear(titulo, "", "baja", 1, FECHA_BASE).titulo == titulo
    else:
        with pytest.raises(TituloInvalidoError):
            Incidencia.crear(titulo, "", "baja", 1, FECHA_BASE)


@pytest.mark.caso("CP-NL-02")
def test_descripcion_de_2001_caracteres_es_rechazada():
    Incidencia.crear("ok", "d" * 2000, "baja", 1, FECHA_BASE)
    with pytest.raises(DescripcionInvalidaError):
        Incidencia.crear("ok", "d" * 2001, "baja", 1, FECHA_BASE)


@pytest.mark.caso("CP-NL-03")
@pytest.mark.parametrize("prioridad", ["urgente", "", "   ", None, 3, "medio"])
def test_prioridad_fuera_del_dominio_es_rechazada(prioridad):
    with pytest.raises(PrioridadInvalidaError):
        Incidencia.crear("Título", "", prioridad, 1, FECHA_BASE)


@pytest.mark.caso("CP-NL-03")
def test_estado_desconocido_es_rechazado():
    with pytest.raises(EstadoInvalidoError):
        fabricas.incidencia().cambiar_estado("archivada", FECHA_BASE)


@pytest.mark.caso("CP-NL-04")
@pytest.mark.parametrize(
    "operacion",
    [
        lambda inc: inc.actualizar(titulo="Nuevo"),
        lambda inc: inc.asignar(3),
        lambda inc: inc.cambiar_estado("en_proceso", FECHA_BASE),
        lambda inc: inc.registrar_resolucion(FECHA_BASE + timedelta(hours=1)),
    ],
    ids=["actualizar", "asignar", "cambiar_estado", "registrar_resolucion"],
)
def test_incidencia_cerrada_no_se_modifica_sin_reabrir(operacion):
    inc = fabricas.incidencia(EstadoIncidencia.CERRADA)
    titulo_antes = inc.titulo

    with pytest.raises(IncidenciaCerradaError):
        operacion(inc)
    assert inc.estado is EstadoIncidencia.CERRADA
    assert inc.titulo == titulo_antes


@pytest.mark.caso("CP-NL-04")
def test_datos_invalidos_no_dejan_la_incidencia_a_medio_modificar():
    inc = fabricas.incidencia()

    with pytest.raises(PrioridadInvalidaError):
        inc.actualizar(titulo="Título nuevo válido", prioridad="urgente")
    assert inc.titulo == "Falla de impresora"  # no se aplicó el título


@pytest.mark.caso("CP-NL-06")
@pytest.mark.parametrize(
    ("desfase", "valida"),
    [
        (timedelta(days=-1), False),
        (timedelta(seconds=-1), False),  # justo antes del límite
        (timedelta(0), True),  # en el límite
        (timedelta(seconds=1), True),  # justo después
    ],
)
def test_limite_de_fecha_de_resolucion(desfase, valida):
    inc = fabricas.incidencia(EstadoIncidencia.EN_PROCESO)
    fecha = inc.fecha_registro + desfase

    if valida:
        inc.cambiar_estado("resuelta", FECHA_BASE, fecha_resolucion=fecha)
        assert inc.fecha_resolucion == fecha
    else:
        with pytest.raises(FechaResolucionInvalidaError):
            inc.cambiar_estado("resuelta", FECHA_BASE, fecha_resolucion=fecha)
        assert inc.estado is EstadoIncidencia.EN_PROCESO


@pytest.mark.caso("CP-NL-06")
def test_fecha_de_resolucion_solo_se_indica_al_resolver():
    inc = fabricas.incidencia()

    with pytest.raises(FechaResolucionInvalidaError):
        inc.cambiar_estado("en_proceso", FECHA_BASE, fecha_resolucion=FECHA_BASE)
