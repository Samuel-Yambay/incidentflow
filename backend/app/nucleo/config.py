"""Configuración de la aplicación leída desde variables de entorno.

Ningún valor sensible (URL con contraseña, secreto JWT, clave del admin) tiene valor
por defecto: si falta, la aplicación no arranca. Así se evita subir secretos al repositorio.
"""

from typing import Literal

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Configuracion(BaseSettings):
    model_config = SettingsConfigDict(extra="ignore", case_sensitive=False)

    entorno: Literal["desarrollo", "pruebas", "produccion"] = "desarrollo"
    version: str = "1.0.0"

    # Base de datos. Ejemplo: postgresql+psycopg://usuario:clave@db:5432/incidentflow
    database_url: str
    # Pool de conexiones por proceso: conexiones fijas, extra bajo demanda y espera máxima.
    # El control de admisión (app/main.py) usa tamano + extra como límite de peticiones simultáneas.
    bd_pool_tamano: int = Field(default=10, ge=1, le=100)
    bd_pool_extra: int = Field(default=20, ge=0, le=100)
    bd_pool_espera_s: float = Field(default=30, gt=0, le=120)

    # Autenticación
    jwt_secret: str = Field(min_length=32)
    jwt_expira_minutos: int = Field(default=60, ge=1, le=1440)
    bcrypt_rondas: int = Field(default=12, ge=4, le=15)

    # Observabilidad
    log_nivel: Literal["DEBUG", "INFO", "WARNING", "ERROR"] = "INFO"
    docs_habilitados: bool = True

    # Orígenes permitidos para CORS separados por coma (solo desarrollo con Vite)
    cors_origenes: str = ""

    # Administrador inicial: se crea al arrancar si ambos valores existen
    admin_email: str | None = None
    admin_clave: str | None = None
    admin_nombre: str = "Administrador"

    @property
    def lista_cors(self) -> list[str]:
        return [origen.strip() for origen in self.cors_origenes.split(",") if origen.strip()]
