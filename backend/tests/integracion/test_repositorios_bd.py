"""CP-IT-01: integración Backend y PostgreSQL (repositorios + esquema creado por Alembic).

Primer paso de la estrategia ascendente: se integra la capa más baja (repositorio) con
la base de datos real antes de probar servicios y API.
"""

from datetime import timedelta

import pytest
from sqlalchemy import text
from sqlalchemy.exc import IntegrityError

from app.modulos.historial.repositorio import RegistroHistorial
from app.modulos.incidencias.dominio import (
    Cambio,
    EstadoIncidencia,
    FiltrosIncidencias,
    Incidencia,
    Prioridad,
)
from app.modulos.incidencias.repositorio import RepositorioIncidencias
from app.modulos.usuarios.dominio import Usuario
from app.modulos.usuarios.repositorio import RepositorioUsuarios
from tests.fabricas import FECHA_BASE

pytestmark = pytest.mark.integracion


def _crear_usuario(sesion, nombre="Ana") -> Usuario:
    return RepositorioUsuarios(sesion).agregar(
        Usuario(nombre=nombre, email=f"{nombre.lower()}@example.com", hash_clave="$2b$x")
    )


@pytest.mark.caso("CP-IT-01")
def test_repositorio_guarda_y_recupera_incidencia_identica(sesion_bd):
    autor = _crear_usuario(sesion_bd)
    repo = RepositorioIncidencias(sesion_bd)
    original = Incidencia.crear("Sin VPN", "Desde casa", "alta", autor.id, FECHA_BASE, autor.id)

    repo.agregar(original)
    sesion_bd.commit()
    sesion_bd.expunge_all()  # obliga a leer de PostgreSQL, no de la memoria de la sesión
    leida = repo.obtener(original.id)

    assert leida is not None
    assert (leida.titulo, leida.descripcion, leida.prioridad, leida.estado) == (
        "Sin VPN",
        "Desde casa",
        Prioridad.ALTA,
        EstadoIncidencia.PENDIENTE,
    )
    assert leida.fecha_registro == FECHA_BASE
    assert leida.responsable_id == autor.id


@pytest.mark.caso("CP-IT-01")
def test_repositorio_actualiza_y_elimina(sesion_bd):
    autor = _crear_usuario(sesion_bd)
    repo = RepositorioIncidencias(sesion_bd)
    inc = repo.agregar(Incidencia.crear("Lenta", "", "baja", autor.id, FECHA_BASE))

    inc.cambiar_estado("en_proceso", FECHA_BASE)
    inc.cambiar_estado("resuelta", FECHA_BASE + timedelta(hours=1))
    repo.guardar(inc)
    sesion_bd.commit()
    sesion_bd.expunge_all()
    assert repo.obtener(inc.id).fecha_resolucion == FECHA_BASE + timedelta(hours=1)

    repo.eliminar(inc.id)
    sesion_bd.commit()
    assert repo.obtener(inc.id) is None


@pytest.mark.caso("CP-IT-01")
def test_busqueda_paginada_y_por_texto_literal(sesion_bd):
    autor = _crear_usuario(sesion_bd)
    repo = RepositorioIncidencias(sesion_bd)
    for numero in range(5):
        repo.agregar(
            Incidencia.crear(
                f"Equipo {numero}", "", "media", autor.id, FECHA_BASE + timedelta(minutes=numero)
            )
        )
    repo.agregar(Incidencia.crear("Uso 100% de CPU", "", "alta", autor.id, FECHA_BASE))
    sesion_bd.commit()

    pagina, total = repo.buscar(FiltrosIncidencias(), pagina=1, tamano=2)
    assert total == 6
    assert [i.titulo for i in pagina] == ["Equipo 4", "Equipo 3"]  # más reciente primero

    resultado, total = repo.buscar(FiltrosIncidencias(texto="100%"), 1, 10)
    assert total == 1 and resultado[0].titulo == "Uso 100% de CPU"
    # "%" se busca literal, no como comodín
    assert repo.buscar(FiltrosIncidencias(texto="%"), 1, 10)[1] == 1


@pytest.mark.caso("CP-IT-01")
def test_historial_se_lee_con_nombre_de_usuario(sesion_bd):
    autor = _crear_usuario(sesion_bd, "Luis")
    inc = RepositorioIncidencias(sesion_bd).agregar(
        Incidencia.crear("Correo", "", "media", autor.id, FECHA_BASE)
    )
    historial = RegistroHistorial(sesion_bd, reloj=lambda: FECHA_BASE)
    historial.registrar(inc.id, autor.id, [Cambio("prioridad", "media", "alta")])
    sesion_bd.commit()

    entradas = historial.listar(inc.id)

    assert len(entradas) == 1
    assert entradas[0].usuario_nombre == "Luis"
    assert (entradas[0].valor_anterior, entradas[0].valor_nuevo) == ("media", "alta")


@pytest.mark.caso("CP-IT-01")
@pytest.mark.parametrize(
    ("columna", "valor"),
    [("prioridad", "'urgente'"), ("estado", "'archivada'"), ("titulo", "'   '")],
)
def test_restricciones_check_de_la_bd_bloquean_datos_invalidos(sesion_bd, columna, valor):
    """Segunda línea de defensa: aunque alguien salte el dominio, la BD rechaza el dato."""
    autor = _crear_usuario(sesion_bd)
    inc = RepositorioIncidencias(sesion_bd).agregar(
        Incidencia.crear("Válida", "", "media", autor.id, FECHA_BASE)
    )
    sesion_bd.commit()

    with pytest.raises(IntegrityError):
        sesion_bd.execute(
            text(f"UPDATE incidencias SET {columna} = {valor} WHERE id = :id"), {"id": inc.id}
        )
    sesion_bd.rollback()


@pytest.mark.caso("CP-IT-01")
def test_restriccion_check_de_fecha_de_resolucion(sesion_bd):
    autor = _crear_usuario(sesion_bd)
    inc = RepositorioIncidencias(sesion_bd).agregar(
        Incidencia.crear("Válida", "", "media", autor.id, FECHA_BASE)
    )
    sesion_bd.commit()

    with pytest.raises(IntegrityError):
        sesion_bd.execute(
            text(
                "UPDATE incidencias SET fecha_resolucion = fecha_registro - interval '1 second' "
                "WHERE id = :id"
            ),
            {"id": inc.id},
        )
    sesion_bd.rollback()
