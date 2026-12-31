"""Conexión a PostgreSQL con SQLAlchemy 2."""

from collections.abc import Iterator

from fastapi import Request
from sqlalchemy import Engine, create_engine
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker


class Base(DeclarativeBase):
    """Clase base de todos los modelos (tablas) SQLAlchemy."""


def crear_motor(url: str, tamano: int = 10, extra: int = 20, espera_s: float = 30) -> Engine:
    # pool_pre_ping detecta conexiones caídas (por ejemplo tras reiniciar la BD)
    # connect_timeout evita que /health se quede colgado si la BD no responde
    return create_engine(
        url,
        pool_pre_ping=True,
        pool_size=tamano,
        max_overflow=extra,
        pool_timeout=espera_s,
        connect_args={"connect_timeout": 3},
    )


def crear_fabrica_sesiones(motor: Engine) -> sessionmaker[Session]:
    return sessionmaker(bind=motor, autoflush=False, expire_on_commit=False)


def obtener_sesion(request: Request) -> Iterator[Session]:
    """Dependencia de FastAPI: una sesión por petición.

    Los servicios confirman (commit) explícitamente cuando terminan bien. Si ocurre un
    error antes, la sesión se cierra sin commit y PostgreSQL descarta los cambios.
    """
    sesion = request.app.state.fabrica_sesiones()
    try:
        yield sesion
    finally:
        sesion.close()
