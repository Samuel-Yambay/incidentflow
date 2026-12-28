"""Objetos de prueba reutilizables para pruebas unitarias y OO (sin base de datos)."""

from datetime import UTC, datetime, timedelta

from app.modulos.incidencias.dominio import EstadoIncidencia, Incidencia
from app.modulos.usuarios.dominio import Rol, Usuario

FECHA_BASE = datetime(2026, 12, 1, 10, 0, 0, tzinfo=UTC)


def usuario(id_: int = 1, rol: Rol = Rol.USUARIO) -> Usuario:
    return Usuario(id=id_, nombre=f"Usuario {id_}", email=f"u{id_}@example.com", rol=rol)


def admin(id_: int = 99) -> Usuario:
    return usuario(id_, Rol.ADMIN)


def incidencia(
    estado: EstadoIncidencia = EstadoIncidencia.PENDIENTE,
    creador_id: int = 1,
    responsable_id: int | None = None,
    id_: int = 10,
) -> Incidencia:
    """Crea una incidencia válida y la lleva al estado pedido por caminos permitidos."""
    inc = Incidencia.crear(
        "Falla de impresora", "No imprime", "media", creador_id, FECHA_BASE, responsable_id
    )
    inc.id = id_
    camino = {
        EstadoIncidencia.PENDIENTE: [],
        EstadoIncidencia.EN_PROCESO: [EstadoIncidencia.EN_PROCESO],
        EstadoIncidencia.RESUELTA: [EstadoIncidencia.EN_PROCESO, EstadoIncidencia.RESUELTA],
        EstadoIncidencia.CERRADA: [
            EstadoIncidencia.EN_PROCESO,
            EstadoIncidencia.RESUELTA,
            EstadoIncidencia.CERRADA,
        ],
    }[estado]
    for paso in camino:
        inc.cambiar_estado(paso, FECHA_BASE + timedelta(hours=2))
    return inc
