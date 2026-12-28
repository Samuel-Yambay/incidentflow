"""Esquemas de la API de incidencias. Pydantic valida tipos y longitudes; las reglas de
negocio (título no vacío, prioridad válida, fechas) las valida el dominio."""

from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class IncidenciaEntrada(BaseModel):
    titulo: str = Field(max_length=500)
    descripcion: str = Field(default="", max_length=5000)
    prioridad: str = Field(max_length=20)
    responsable_id: int | None = Field(default=None, ge=1)


class IncidenciaActualizacion(BaseModel):
    """Todos los campos son opcionales: solo se cambia lo que se envía.
    extra="forbid" rechaza campos desconocidos para detectar errores del cliente."""

    model_config = ConfigDict(extra="forbid")

    titulo: str | None = Field(default=None, max_length=500)
    descripcion: str | None = Field(default=None, max_length=5000)
    prioridad: str | None = Field(default=None, max_length=20)
    estado: str | None = Field(default=None, max_length=20)
    fecha_resolucion: datetime | None = None


class AsignacionEntrada(BaseModel):
    responsable_id: int | None = Field(default=None, ge=1)


class IncidenciaSalida(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    titulo: str
    descripcion: str
    prioridad: str
    estado: str
    fecha_registro: datetime
    fecha_resolucion: datetime | None
    creador_id: int
    responsable_id: int | None


class PaginaIncidencias(BaseModel):
    items: list[IncidenciaSalida]
    total: int
    pagina: int
    tamano: int
