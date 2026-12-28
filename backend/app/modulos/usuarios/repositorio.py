"""Acceso a datos de usuarios. Convierte entre la tabla y la entidad de dominio."""

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.modulos.usuarios.dominio import Rol, Usuario
from app.modulos.usuarios.modelos import UsuarioModelo


def _a_dominio(modelo: UsuarioModelo) -> Usuario:
    return Usuario(
        id=modelo.id,
        nombre=modelo.nombre,
        email=modelo.email,
        rol=Rol(modelo.rol),
        hash_clave=modelo.hash_clave,
        creado_en=modelo.creado_en,
    )


class RepositorioUsuarios:
    def __init__(self, sesion: Session) -> None:
        self._sesion = sesion

    def agregar(self, usuario: Usuario) -> Usuario:
        modelo = UsuarioModelo(
            nombre=usuario.nombre,
            email=usuario.email,
            hash_clave=usuario.hash_clave,
            rol=usuario.rol.value,
        )
        self._sesion.add(modelo)
        self._sesion.flush()  # obtiene el id generado por PostgreSQL
        usuario.id = modelo.id
        usuario.creado_en = modelo.creado_en
        return usuario

    def obtener_por_id(self, usuario_id: int) -> Usuario | None:
        modelo = self._sesion.get(UsuarioModelo, usuario_id)
        return _a_dominio(modelo) if modelo else None

    def obtener_por_email(self, email: str) -> Usuario | None:
        modelo = self._sesion.scalar(select(UsuarioModelo).where(UsuarioModelo.email == email))
        return _a_dominio(modelo) if modelo else None

    def listar(self) -> list[Usuario]:
        modelos = self._sesion.scalars(select(UsuarioModelo).order_by(UsuarioModelo.nombre))
        return [_a_dominio(m) for m in modelos]
