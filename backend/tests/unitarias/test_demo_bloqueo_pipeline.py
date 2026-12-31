"""Demostración de que el pipeline bloquea un cambio con una prueba fallida (CP-DV-04).

En el primer commit de la rama, esta prueba esperaba a propósito un estado inicial
equivocado ("en proceso") y el pull request #5 quedó en rojo. Ahora espera el estado
correcto: una incidencia nueva queda "pendiente" (RF07). No fue un defecto del sistema.
"""

import pytest

from app.modulos.incidencias.dominio import EstadoIncidencia, Incidencia
from tests.fabricas import FECHA_BASE

pytestmark = pytest.mark.unitaria


@pytest.mark.caso("CP-DV-04")
def test_demo_incidencia_nueva_queda_pendiente():
    inc = Incidencia.crear("Demostración", "Prueba de bloqueo del pipeline", "media", 1, FECHA_BASE)

    assert inc.estado is EstadoIncidencia.PENDIENTE
