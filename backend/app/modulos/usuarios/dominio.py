"""Entidad Usuario y sus roles."""

from dataclasses import dataclass
from datetime import datetime
from enum import StrEnum


class Rol(StrEnum):
    ADMIN = "admin"
    USUARIO = "usuario"


@dataclass(eq=False)
class Usuario:
    nombre: str
    email: str
    rol: Rol = Rol.USUARIO
    hash_clave: str = ""
    id: int | None = None
    creado_en: datetime | None = None

    def es_admin(self) -> bool:
        return self.rol == Rol.ADMIN

    def puede_eliminar_incidencias(self) -> bool:
        """Regla de negocio 6: solo los administradores eliminan incidencias."""
        return self.es_admin()

    @staticmethod
    def normalizar_email(email: str) -> str:
        return email.strip().lower()
