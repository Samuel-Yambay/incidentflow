"""Entorno de ejecución de Alembic. Toma la URL de la configuración (pruebas) o de la
variable de entorno DATABASE_URL (contenedores)."""

import os

from alembic import context
from sqlalchemy import create_engine, pool

config = context.config
url = config.get_main_option("sqlalchemy.url") or os.environ.get("DATABASE_URL")
if not url:
    raise RuntimeError("Defina DATABASE_URL para ejecutar las migraciones")


def ejecutar_migraciones() -> None:
    motor = create_engine(url, poolclass=pool.NullPool)
    with motor.connect() as conexion:
        context.configure(connection=conexion, target_metadata=None)
        with context.begin_transaction():
            context.run_migrations()
    motor.dispose()


ejecutar_migraciones()
