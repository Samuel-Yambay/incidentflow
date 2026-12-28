"""RegistroHistorial: guarda y consulta los cambios relevantes de cada incidencia (RF09)."""

from collections.abc import Callable
from dataclasses import dataclass
from datetime import datetime

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.modulos.historial.modelos import HistorialCambioModelo
from app.modulos.incidencias.dominio import Cambio
from app.modulos.usuarios.modelos import UsuarioModelo
from app.nucleo.tiempo import ahora_utc


@dataclass(frozen=True)
class EntradaHistorial:
    id: int
    campo: str
    valor_anterior: str | None
    valor_nuevo: str | None
    usuario_id: int
    usuario_nombre: str
    fecha: datetime


class RegistroHistorial:
    def __init__(self, sesion: Session, reloj: Callable[[], datetime] = ahora_utc) -> None:
        self._sesion = sesion
        self._reloj = reloj

    def registrar(self, incidencia_id: int, usuario_id: int, cambios: list[Cambio]) -> None:
        fecha = self._reloj()
        for cambio in cambios:
            self._sesion.add(
                HistorialCambioModelo(
                    incidencia_id=incidencia_id,
                    usuario_id=usuario_id,
                    campo=cambio.campo,
                    valor_anterior=cambio.anterior,
                    valor_nuevo=cambio.nuevo,
                    fecha=fecha,
                )
            )
        self._sesion.flush()

    def listar(self, incidencia_id: int) -> list[EntradaHistorial]:
        consulta = (
            select(HistorialCambioModelo, UsuarioModelo.nombre)
            .join(UsuarioModelo, UsuarioModelo.id == HistorialCambioModelo.usuario_id)
            .where(HistorialCambioModelo.incidencia_id == incidencia_id)
            .order_by(HistorialCambioModelo.fecha.desc(), HistorialCambioModelo.id.desc())
        )
        return [
            EntradaHistorial(
                id=fila.id,
                campo=fila.campo,
                valor_anterior=fila.valor_anterior,
                valor_nuevo=fila.valor_nuevo,
                usuario_id=fila.usuario_id,
                usuario_nombre=nombre,
                fecha=fila.fecha,
            )
            for fila, nombre in self._sesion.execute(consulta)
        ]
