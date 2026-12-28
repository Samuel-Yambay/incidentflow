"""Dependencias de FastAPI para autenticación y autorización."""

from fastapi import Depends, Request
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session

from app.modulos.autenticacion.repositorio import RepositorioTokensRevocados
from app.modulos.autenticacion.servicio import ServicioAutenticacion
from app.modulos.usuarios.dominio import Usuario
from app.modulos.usuarios.repositorio import RepositorioUsuarios
from app.nucleo.bd import obtener_sesion
from app.nucleo.errores import PermisoDenegadoError, TokenInvalidoError

# auto_error=False: si falta el token respondemos 401 con nuestro formato de error
esquema_bearer = HTTPBearer(auto_error=False)


def obtener_servicio_autenticacion(
    request: Request, sesion: Session = Depends(obtener_sesion)
) -> ServicioAutenticacion:
    return ServicioAutenticacion(
        repo_usuarios=RepositorioUsuarios(sesion),
        repo_tokens=RepositorioTokensRevocados(sesion),
        hasher=request.app.state.hasher,
        gestor_tokens=request.app.state.gestor_tokens,
        confirmar=sesion.commit,
    )


def token_actual(
    credenciales: HTTPAuthorizationCredentials | None = Depends(esquema_bearer),
) -> str:
    if credenciales is None:
        raise TokenInvalidoError("Se requiere iniciar sesión")
    return credenciales.credentials


def usuario_actual(
    request: Request,
    token: str = Depends(token_actual),
    servicio: ServicioAutenticacion = Depends(obtener_servicio_autenticacion),
) -> Usuario:
    usuario = servicio.autenticar_token(token)
    request.state.usuario_id = usuario.id  # el middleware lo incluye en el log
    return usuario


def requiere_admin(usuario: Usuario = Depends(usuario_actual)) -> Usuario:
    if not usuario.es_admin():
        raise PermisoDenegadoError("Se requieren permisos de administrador")
    return usuario
