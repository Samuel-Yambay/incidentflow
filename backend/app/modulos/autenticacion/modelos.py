"""Tabla de tokens revocados: guarda el jti de cada token cerrado con logout."""

from datetime import datetime

from sqlalchemy import DateTime, ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column

from app.nucleo.bd import Base


class TokenRevocadoModelo(Base):
    __tablename__ = "tokens_revocados"

    jti: Mapped[str] = mapped_column(String(64), primary_key=True)
    usuario_id: Mapped[int] = mapped_column(ForeignKey("usuarios.id", ondelete="CASCADE"))
    expira_en: Mapped[datetime] = mapped_column(DateTime(timezone=True), index=True)
