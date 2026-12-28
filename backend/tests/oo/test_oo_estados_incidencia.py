"""CP-OO-01: prueba basada en estados de la clase Incidencia.

Se recorre la tabla completa de 4 x 4 pares (estado origen, estado destino) y se compara
con la máquina de estados esperada. Además se verifica que el objeto quede consistente:
si la transición falla, el estado no cambia; si es válida, los atributos dependientes
(fecha_resolucion) quedan coherentes con el nuevo estado.
"""

import itertools
from datetime import timedelta

import pytest

from app.modulos.incidencias.dominio import EstadoIncidencia as E
from app.nucleo.errores import IncidenciaCerradaError, TransicionInvalidaError
from tests import fabricas
from tests.fabricas import FECHA_BASE

pytestmark = pytest.mark.oo

# Tabla de verdad esperada, escrita de forma independiente al código de producción
ESPERADO = {
    (E.PENDIENTE, E.EN_PROCESO),
    (E.EN_PROCESO, E.RESUELTA),
    (E.RESUELTA, E.EN_PROCESO),
    (E.RESUELTA, E.CERRADA),
}


@pytest.mark.caso("CP-OO-01")
@pytest.mark.parametrize(("origen", "destino"), list(itertools.product(E, E)))
def test_tabla_completa_de_transiciones(origen, destino):
    inc = fabricas.incidencia(origen)
    hora = FECHA_BASE + timedelta(hours=4)

    if origen == destino:
        assert inc.cambiar_estado(destino, hora) == []
    elif (origen, destino) in ESPERADO:
        inc.cambiar_estado(destino, hora)
        assert inc.estado is destino
    else:
        esperada = IncidenciaCerradaError if origen is E.CERRADA else TransicionInvalidaError
        with pytest.raises(esperada):
            inc.cambiar_estado(destino, hora)
        assert inc.estado is origen


@pytest.mark.caso("CP-OO-01")
@pytest.mark.parametrize("estado", list(E))
def test_invariante_fecha_resolucion_segun_estado(estado):
    """Invariante de clase: solo resuelta y cerrada tienen fecha de resolución."""
    inc = fabricas.incidencia(estado)

    tiene_fecha = inc.fecha_resolucion is not None
    assert tiene_fecha is (estado in (E.RESUELTA, E.CERRADA))
    if tiene_fecha:
        assert inc.fecha_resolucion >= inc.fecha_registro


@pytest.mark.caso("CP-OO-01")
def test_ciclo_de_vida_completo_con_reapertura():
    inc = fabricas.incidencia(E.CERRADA)

    inc.reabrir()
    inc.cambiar_estado(E.RESUELTA, FECHA_BASE + timedelta(hours=6))
    inc.cambiar_estado(E.CERRADA, FECHA_BASE + timedelta(hours=6))

    assert inc.esta_cerrada
    assert inc.fecha_resolucion == FECHA_BASE + timedelta(hours=6)
