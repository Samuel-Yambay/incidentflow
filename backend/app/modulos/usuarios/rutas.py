"""Rutas de usuarios: listado para elegir responsables (RF06)."""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.modulos.autenticacion.dependencias import usuario_actual
from app.modulos.usuarios.dominio import Usuario
from app.modulos.usuarios.esquemas import UsuarioSalida
from app.modulos.usuarios.repositorio import RepositorioUsuarios
from app.nucleo.bd import obtener_sesion

router = APIRouter(prefix="/api/usuarios", tags=["usuarios"])


@router.get("", response_model=list[UsuarioSalida])
def listar_usuarios(
    _: Usuario = Depends(usuario_actual), sesion: Session = Depends(obtener_sesion)
) -> list[Usuario]:
    return RepositorioUsuarios(sesion).listar()
