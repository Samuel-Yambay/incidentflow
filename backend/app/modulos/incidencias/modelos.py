"""Tabla incidencias. Las restricciones CHECK repiten las reglas de negocio en la BD
como segunda línea de defensa."""

from datetime import datetime

from sqlalchemy import CheckConstraint, DateTime, ForeignKey, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.nucleo.bd import Base


class IncidenciaModelo(Base):
    __tablename__ = "incidencias"
    __table_args__ = (
        CheckConstraint("length(trim(titulo)) > 0", name="ck_incidencias_titulo"),
        CheckConstraint(
            "prioridad IN ('baja', 'media', 'alta', 'critica')", name="ck_incidencias_prioridad"
        ),
        CheckConstraint(
            "estado IN ('pendiente', 'en_proceso', 'resuelta', 'cerrada')",
            name="ck_incidencias_estado",
        ),
        CheckConstraint(
            "fecha_resolucion IS NULL OR fecha_resolucion >= fecha_registro",
            name="ck_incidencias_fecha_resolucion",
        ),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    titulo: Mapped[str] = mapped_column(String(150))
    descripcion: Mapped[str] = mapped_column(Text, default="")
    prioridad: Mapped[str] = mapped_column(String(10), index=True)
    estado: Mapped[str] = mapped_column(String(12), index=True)
    fecha_registro: Mapped[datetime] = mapped_column(DateTime(timezone=True), index=True)
    fecha_resolucion: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    creador_id: Mapped[int] = mapped_column(ForeignKey("usuarios.id", ondelete="RESTRICT"))
    responsable_id: Mapped[int | None] = mapped_column(
        ForeignKey("usuarios.id", ondelete="SET NULL"), index=True
    )
