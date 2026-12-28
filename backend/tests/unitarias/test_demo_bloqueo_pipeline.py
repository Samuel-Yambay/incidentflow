"""Demostración de que el pipeline bloquea un cambio con una prueba fallida (CP-DV-04).

Esta prueba espera un estado inicial EQUIVOCADO a propósito: una incidencia nueva queda
"pendiente" (RF07), no "en proceso". No es un defecto del sistema; sirve para comprobar
que el pull request queda en rojo y no se puede dar por bueno.
"""

import pytest

from app.modulos.incidencias.dominio import EstadoIncidencia, Incidencia
from tests.fabricas import FECHA_BASE

pytestmark = pytest.mark.unitaria


@pytest.mark.caso("CP-DV-04")
def test_demo_incidencia_nueva_con_expectativa_equivocada():
    inc = Incidencia.crear("Demostración", "Prueba fallida a propósito", "media", 1, FECHA_BASE)

    # Expectativa equivocada a propósito: el estado correcto es PENDIENTE.
    assert inc.estado is EstadoIncidencia.EN_PROCESO
