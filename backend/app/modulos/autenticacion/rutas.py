"""Rutas de autenticación: registro, login y logout (RF01, RF02)."""

from fastapi import APIRouter, Depends, Response

from app.modulos.autenticacion.dependencias import (
    obtener_servicio_autenticacion,
    token_actual,
    usuario_actual,
)
from app.modulos.autenticacion.esquemas import LoginEntrada, SesionSalida
from app.modulos.autenticacion.servicio import ServicioAutenticacion
from app.modulos.usuarios.dominio import Usuario
from app.modulos.usuarios.esquemas import RegistroUsuarioEntrada, UsuarioSalida

router = APIRouter(prefix="/api/auth", tags=["autenticación"])


@router.post("/registro", response_model=UsuarioSalida, status_code=201)
def registrar(
    datos: RegistroUsuarioEntrada,
    servicio: ServicioAutenticacion = Depends(obtener_servicio_autenticacion),
) -> Usuario:
    return servicio.registrar(datos.nombre, str(datos.email), datos.clave)


@router.post("/login", response_model=SesionSalida)
def iniciar_sesion(
    datos: LoginEntrada,
    servicio: ServicioAutenticacion = Depends(obtener_servicio_autenticacion),
) -> SesionSalida:
    sesion = servicio.iniciar_sesion(datos.email, datos.clave)
    return SesionSalida(
        token_acceso=sesion.token,
        expira_en=sesion.datos.expira_en,
        usuario=UsuarioSalida.model_validate(sesion.usuario),
    )


@router.post("/logout", status_code=204)
def cerrar_sesion(
    _: Usuario = Depends(usuario_actual),
    token: str = Depends(token_actual),
    servicio: ServicioAutenticacion = Depends(obtener_servicio_autenticacion),
) -> Response:
    servicio.cerrar_sesion(token)
    return Response(status_code=204)


@router.get("/yo", response_model=UsuarioSalida)
def usuario_en_sesion(usuario: Usuario = Depends(usuario_actual)) -> Usuario:
    return usuario
