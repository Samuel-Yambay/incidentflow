"""Esquemas de autenticación."""

from datetime import datetime

from pydantic import BaseModel, Field

from app.modulos.usuarios.esquemas import UsuarioSalida


class LoginEntrada(BaseModel):
    email: str = Field(min_length=3, max_length=254)
    clave: str = Field(min_length=1, max_length=72)


class SesionSalida(BaseModel):
    token_acceso: str
    tipo: str = "bearer"
    expira_en: datetime
    usuario: UsuarioSalida
