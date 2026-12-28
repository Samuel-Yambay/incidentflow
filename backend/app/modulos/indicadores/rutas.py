"""Ruta del panel de indicadores (RF10)."""

from dataclasses import asdict

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.modulos.autenticacion.dependencias import usuario_actual
from app.modulos.incidencias.repositorio import RepositorioIncidencias
from app.modulos.indicadores.calculadora import CalculadoraIndicadores
from app.modulos.usuarios.dominio import Usuario
from app.nucleo.bd import obtener_sesion

router = APIRouter(prefix="/api/indicadores", tags=["indicadores"])


@router.get("")
def obtener_indicadores(
    _: Usuario = Depends(usuario_actual), sesion: Session = Depends(obtener_sesion)
) -> dict:
    incidencias = RepositorioIncidencias(sesion).listar_todas()
    return asdict(CalculadoraIndicadores().calcular(incidencias))
