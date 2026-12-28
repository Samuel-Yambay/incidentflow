"""CP-OO-02 y CP-OO-03: interacción entre GestorIncidencias y sus colaboradores.

GestorIncidencias recibe sus dependencias por el constructor, así que se reemplazan por
mocks (unittest.mock). Se verifica QUÉ mensajes envía a cada colaborador, en qué orden y
con qué datos, sin tocar la base de datos.
"""

from unittest.mock import Mock, call

import pytest

from app.modulos.incidencias.dominio import Cambio, EstadoIncidencia, FiltrosIncidencias
from app.modulos.incidencias.servicio import GestorIncidencias
from app.nucleo.errores import (
    IncidenciaNoEncontradaError,
    PermisoDenegadoError,
    UsuarioNoEncontradoError,
)
from tests import fabricas
from tests.fabricas import FECHA_BASE

pytestmark = pytest.mark.oo


@pytest.fixture
def colaboradores():
    repo_incidencias = Mock(name="RepositorioIncidencias")
    repo_usuarios = Mock(name="RepositorioUsuarios")
    historial = Mock(name="RegistroHistorial")
    confirmar = Mock(name="confirmar")
    gestor = GestorIncidencias(
        repo_incidencias, repo_usuarios, historial, confirmar=confirmar, reloj=lambda: FECHA_BASE
    )
    return gestor, repo_incidencias, repo_usuarios, historial, confirmar


@pytest.mark.caso("CP-OO-02")
def test_asignar_consulta_usuario_guarda_y_confirma_una_sola_vez(colaboradores):
    gestor, repo_inc, repo_usu, historial, confirmar = colaboradores
    repo_inc.obtener.return_value = fabricas.incidencia(creador_id=1)
    repo_usu.obtener_por_id.return_value = fabricas.usuario(5)

    gestor.asignar(10, fabricas.usuario(1), 5)

    repo_usu.obtener_por_id.assert_called_once_with(5)
    repo_inc.guardar.assert_called_once()
    historial.registrar.assert_called_once_with(10, 1, [Cambio("responsable_id", None, "5")])
    confirmar.assert_called_once()


@pytest.mark.caso("CP-OO-02")
def test_asignar_a_usuario_inexistente_no_guarda_ni_confirma(colaboradores):
    gestor, repo_inc, repo_usu, historial, confirmar = colaboradores
    repo_inc.obtener.return_value = fabricas.incidencia(creador_id=1)
    repo_usu.obtener_por_id.return_value = None

    with pytest.raises(UsuarioNoEncontradoError):
        gestor.asignar(10, fabricas.usuario(1), 999)

    repo_inc.guardar.assert_not_called()
    historial.registrar.assert_not_called()
    confirmar.assert_not_called()


@pytest.mark.caso("CP-OO-02")
def test_crear_con_responsable_verifica_usuario_antes_de_persistir(colaboradores):
    gestor, repo_inc, repo_usu, historial, confirmar = colaboradores
    repo_usu.obtener_por_id.return_value = fabricas.usuario(4)
    orden = Mock()
    orden.attach_mock(repo_usu.obtener_por_id, "verificar_usuario")
    orden.attach_mock(repo_inc.agregar, "agregar")
    orden.attach_mock(historial.registrar, "registrar_historial")
    orden.attach_mock(confirmar, "confirmar")

    incidencia = gestor.crear(fabricas.usuario(1), "Sin internet", "", "alta", responsable_id=4)

    assert incidencia.estado is EstadoIncidencia.PENDIENTE
    assert [c[0] for c in orden.mock_calls] == [
        "verificar_usuario",
        "agregar",
        "registrar_historial",
        "confirmar",
    ]


@pytest.mark.caso("CP-OO-02")
def test_usuario_ajeno_no_puede_modificar(colaboradores):
    gestor, repo_inc, _, historial, confirmar = colaboradores
    repo_inc.obtener.return_value = fabricas.incidencia(creador_id=1)

    with pytest.raises(PermisoDenegadoError):
        gestor.actualizar(10, fabricas.usuario(3), titulo="Cambio")
    historial.registrar.assert_not_called()
    confirmar.assert_not_called()


@pytest.mark.caso("CP-OO-02")
def test_eliminar_verifica_permiso_antes_de_consultar(colaboradores):
    gestor, repo_inc, *_ = colaboradores

    with pytest.raises(PermisoDenegadoError):
        gestor.eliminar(10, fabricas.usuario(1))
    repo_inc.obtener.assert_not_called()
    repo_inc.eliminar.assert_not_called()


@pytest.mark.caso("CP-OO-02")
def test_admin_elimina_incidencia_existente(colaboradores):
    gestor, repo_inc, *_, confirmar = colaboradores
    repo_inc.obtener.return_value = fabricas.incidencia()

    gestor.eliminar(10, fabricas.admin())

    repo_inc.eliminar.assert_called_once_with(10)
    confirmar.assert_called_once()


@pytest.mark.caso("CP-OO-02")
def test_buscar_delega_en_el_repositorio(colaboradores):
    gestor, repo_inc, *_ = colaboradores
    repo_inc.buscar.return_value = ([], 0)
    filtros = FiltrosIncidencias(estado=EstadoIncidencia.PENDIENTE)

    assert gestor.buscar(filtros, 2, 5) == ([], 0)
    repo_inc.buscar.assert_called_once_with(filtros, 2, 5)


@pytest.mark.caso("CP-OO-02")
def test_obtener_inexistente_lanza_no_encontrada(colaboradores):
    gestor, repo_inc, *_ = colaboradores
    repo_inc.obtener.return_value = None

    with pytest.raises(IncidenciaNoEncontradaError):
        gestor.obtener(404)


@pytest.mark.caso("CP-OO-03")
def test_actualizar_envia_al_historial_los_cambios_exactos(colaboradores):
    gestor, repo_inc, _, historial, confirmar = colaboradores
    repo_inc.obtener.return_value = fabricas.incidencia(creador_id=1)

    gestor.actualizar(10, fabricas.usuario(1), prioridad="critica", estado="en_proceso")

    historial.registrar.assert_called_once_with(
        10,
        1,
        [Cambio("prioridad", "media", "critica"), Cambio("estado", "pendiente", "en_proceso")],
    )
    confirmar.assert_called_once()


@pytest.mark.caso("CP-OO-03")
def test_actualizar_sin_cambios_no_toca_historial_ni_confirma(colaboradores):
    gestor, repo_inc, _, historial, confirmar = colaboradores
    repo_inc.obtener.return_value = fabricas.incidencia(creador_id=1)

    gestor.actualizar(10, fabricas.usuario(1), titulo="Falla de impresora")

    repo_inc.guardar.assert_not_called()
    historial.registrar.assert_not_called()
    confirmar.assert_not_called()


@pytest.mark.caso("CP-OO-03")
def test_crear_registra_la_creacion_en_el_historial(colaboradores):
    gestor, repo_inc, _, historial, _ = colaboradores

    def asignar_id(incidencia):
        incidencia.id = 77
        return incidencia

    repo_inc.agregar.side_effect = asignar_id

    gestor.crear(fabricas.usuario(1), "Servidor caído", "", "critica")

    assert historial.registrar.call_args == call(
        77, 1, [Cambio("creacion", None, "Servidor caído")]
    )


@pytest.mark.caso("CP-OO-03")
def test_reabrir_y_corregir_fecha_quedan_en_historial(colaboradores):
    gestor, repo_inc, _, historial, _ = colaboradores
    repo_inc.obtener.return_value = fabricas.incidencia(EstadoIncidencia.CERRADA, creador_id=1)

    gestor.reabrir(10, fabricas.usuario(1))

    campos = [c.campo for c in historial.registrar.call_args.args[2]]
    assert campos == ["estado", "fecha_resolucion"]
