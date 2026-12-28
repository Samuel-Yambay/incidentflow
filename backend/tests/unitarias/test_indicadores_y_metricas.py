"""Pruebas unitarias de la calculadora de indicadores, las métricas y la asignación."""

from unittest.mock import Mock

import pytest

from app.modulos.incidencias.dominio import EstadoIncidencia
from app.modulos.incidencias.servicio import GestorIncidencias
from app.modulos.indicadores.calculadora import CalculadoraIndicadores
from app.nucleo.metricas import RegistroMetricas, percentil
from tests import fabricas

pytestmark = pytest.mark.unitaria


@pytest.mark.caso("CP-UT-08")
def test_indicadores_con_datos_conocidos():
    incidencias = [
        fabricas.incidencia(EstadoIncidencia.PENDIENTE),
        fabricas.incidencia(EstadoIncidencia.PENDIENTE, responsable_id=2),
        fabricas.incidencia(EstadoIncidencia.RESUELTA, responsable_id=2),
        fabricas.incidencia(EstadoIncidencia.CERRADA),
    ]

    resultado = CalculadoraIndicadores().calcular(incidencias)

    assert resultado.total == 4
    assert resultado.por_estado == {"pendiente": 2, "en_proceso": 0, "resuelta": 1, "cerrada": 1}
    assert resultado.por_prioridad["media"] == 4
    assert resultado.sin_asignar == 2
    assert resultado.porcentaje_resueltas == 50.0
    # Las fábricas resuelven 2 horas después del registro
    assert resultado.tiempo_medio_resolucion_horas == 2.0


@pytest.mark.caso("CP-UT-12")
def test_indicadores_sin_incidencias_devuelven_ceros_sin_error():
    resultado = CalculadoraIndicadores().calcular([])

    assert resultado.total == 0
    assert set(resultado.por_estado.values()) == {0}
    assert set(resultado.por_prioridad.values()) == {0}
    assert resultado.porcentaje_resueltas == 0.0
    assert resultado.tiempo_medio_resolucion_horas is None


@pytest.mark.caso("CP-UT-10")
def test_asignar_a_usuario_existente_actualiza_responsable():
    inc = fabricas.incidencia(creador_id=1)
    repo_incidencias = Mock()
    repo_incidencias.obtener.return_value = inc
    repo_usuarios = Mock()
    repo_usuarios.obtener_por_id.return_value = fabricas.usuario(5)
    gestor = GestorIncidencias(repo_incidencias, repo_usuarios, Mock())

    resultado = gestor.asignar(inc.id, fabricas.usuario(1), 5)

    assert resultado.responsable_id == 5
    repo_usuarios.obtener_por_id.assert_called_once_with(5)


@pytest.mark.caso("CP-UT-14")
def test_percentil_95_por_rango_mas_cercano():
    valores = list(range(1, 101))  # 1..100

    assert percentil(valores, 95) == 95
    assert percentil([], 95) == 0.0
    assert percentil([7.0], 95) == 7.0


@pytest.mark.caso("CP-UT-14")
def test_registro_de_metricas_cuenta_peticiones_y_errores():
    tiempo = iter([0.0, 12.5])
    metricas = RegistroMetricas(reloj=lambda: next(tiempo))

    metricas.registrar("GET", "/api/incidencias", 200, 10.0)
    metricas.registrar("GET", "/api/incidencias", 200, 30.0)
    metricas.registrar("POST", "/api/incidencias", 422, 5.0)
    metricas.registrar("GET", "/health", 503, 3000.0)
    resumen = metricas.resumen()

    assert resumen["peticiones_totales"] == 4
    assert resumen["errores_4xx"] == 1
    assert resumen["errores_5xx"] == 1
    assert resumen["tiempo_activo_s"] == 12.5
    listado = resumen["por_ruta"]["GET /api/incidencias"]
    assert listado == {
        "peticiones": 2,
        "errores": 0,
        "latencia_media_ms": 20.0,
        "latencia_p95_ms": 30.0,
    }
