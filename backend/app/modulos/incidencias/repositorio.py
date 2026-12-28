"""Acceso a datos de incidencias."""

from sqlalchemy import Select, func, select
from sqlalchemy.orm import Session

from app.modulos.incidencias.dominio import (
    EstadoIncidencia,
    FiltrosIncidencias,
    Incidencia,
    Prioridad,
)
from app.modulos.incidencias.modelos import IncidenciaModelo


def _a_dominio(modelo: IncidenciaModelo) -> Incidencia:
    return Incidencia(
        id=modelo.id,
        titulo=modelo.titulo,
        descripcion=modelo.descripcion,
        prioridad=Prioridad(modelo.prioridad),
        estado=EstadoIncidencia(modelo.estado),
        fecha_registro=modelo.fecha_registro,
        fecha_resolucion=modelo.fecha_resolucion,
        creador_id=modelo.creador_id,
        responsable_id=modelo.responsable_id,
    )


def _copiar_a_modelo(incidencia: Incidencia, modelo: IncidenciaModelo) -> None:
    modelo.titulo = incidencia.titulo
    modelo.descripcion = incidencia.descripcion
    modelo.prioridad = incidencia.prioridad.value
    modelo.estado = incidencia.estado.value
    modelo.fecha_registro = incidencia.fecha_registro
    modelo.fecha_resolucion = incidencia.fecha_resolucion
    modelo.creador_id = incidencia.creador_id
    modelo.responsable_id = incidencia.responsable_id


def _aplicar_filtros(consulta: Select, filtros: FiltrosIncidencias) -> Select:
    if filtros.prioridad is not None:
        consulta = consulta.where(IncidenciaModelo.prioridad == filtros.prioridad.value)
    if filtros.estado is not None:
        consulta = consulta.where(IncidenciaModelo.estado == filtros.estado.value)
    if filtros.responsable_id is not None:
        consulta = consulta.where(IncidenciaModelo.responsable_id == filtros.responsable_id)
    if filtros.texto:
        # Se escapan % y _ para que el usuario busque esos caracteres de forma literal
        texto = filtros.texto.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")
        consulta = consulta.where(IncidenciaModelo.titulo.ilike(f"%{texto}%", escape="\\"))
    return consulta


class RepositorioIncidencias:
    def __init__(self, sesion: Session) -> None:
        self._sesion = sesion

    def agregar(self, incidencia: Incidencia) -> Incidencia:
        modelo = IncidenciaModelo()
        _copiar_a_modelo(incidencia, modelo)
        self._sesion.add(modelo)
        self._sesion.flush()
        incidencia.id = modelo.id
        return incidencia

    def obtener(self, incidencia_id: int) -> Incidencia | None:
        modelo = self._sesion.get(IncidenciaModelo, incidencia_id)
        return _a_dominio(modelo) if modelo else None

    def guardar(self, incidencia: Incidencia) -> None:
        modelo = self._sesion.get(IncidenciaModelo, incidencia.id)
        _copiar_a_modelo(incidencia, modelo)
        self._sesion.flush()

    def eliminar(self, incidencia_id: int) -> None:
        modelo = self._sesion.get(IncidenciaModelo, incidencia_id)
        if modelo is not None:
            self._sesion.delete(modelo)
            self._sesion.flush()

    def buscar(
        self, filtros: FiltrosIncidencias, pagina: int, tamano: int
    ) -> tuple[list[Incidencia], int]:
        """Devuelve una página de resultados y el total, ordenado del más reciente al más
        antiguo. El texto se busca con parámetros enlazados (sin riesgo de inyección SQL)."""
        total = self._sesion.scalar(
            _aplicar_filtros(select(func.count(IncidenciaModelo.id)), filtros)
        )
        consulta = (
            _aplicar_filtros(select(IncidenciaModelo), filtros)
            .order_by(IncidenciaModelo.fecha_registro.desc(), IncidenciaModelo.id.desc())
            .offset((pagina - 1) * tamano)
            .limit(tamano)
        )
        return [_a_dominio(m) for m in self._sesion.scalars(consulta)], int(total or 0)

    def listar_todas(self) -> list[Incidencia]:
        return [_a_dominio(m) for m in self._sesion.scalars(select(IncidenciaModelo))]
