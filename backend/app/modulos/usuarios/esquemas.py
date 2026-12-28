"""Esquemas Pydantic de entrada y salida para usuarios."""

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator

from app.nucleo.seguridad import LIMITE_BYTES_BCRYPT


class RegistroUsuarioEntrada(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    nombre: str = Field(min_length=1, max_length=100)
    email: EmailStr
    clave: str = Field(min_length=8, max_length=72)

    @field_validator("clave")
    @classmethod
    def clave_dentro_del_limite_bcrypt(cls, valor: str) -> str:
        if len(valor.encode("utf-8")) > LIMITE_BYTES_BCRYPT:
            raise ValueError("La contraseña no puede superar 72 bytes")
        return valor


class UsuarioSalida(BaseModel):
    """Nunca incluye el hash de la contraseña."""

    model_config = ConfigDict(from_attributes=True)

    id: int
    nombre: str
    email: str
    rol: str
