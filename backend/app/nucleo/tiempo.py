"""Utilidades de fecha y hora. Todo el sistema trabaja en UTC con zona horaria explícita."""

from datetime import UTC, datetime


def ahora_utc() -> datetime:
    return datetime.now(UTC)


def asegurar_utc(fecha: datetime) -> datetime:
    """Si la fecha llega sin zona horaria se asume UTC; si trae otra zona se convierte a UTC."""
    if fecha.tzinfo is None:
        return fecha.replace(tzinfo=UTC)
    return fecha.astimezone(UTC)


def formatear(fecha: datetime | None) -> str | None:
    return fecha.isoformat() if fecha else None
