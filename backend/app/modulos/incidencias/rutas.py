"""Rutas REST de incidencias (RF03 a RF09, RN1 a RN6)."""

from fastapi import APIRouter, Depends, Query, Response
from sqlalchemy.orm import Session

from app.modulos.autenticacion.dependencias import usuario_actual
from app.modulos.historial.esquemas import EntradaHistorialSalida
from app.modulos.historial.repositorio import EntradaHistorial, RegistroHistorial
from app.modulos.incidencias.dominio import (
    EstadoIncidencia,
    FiltrosIncidencias,
    Incidencia,
    Prioridad,
)
from app.modulos.incidencias.esquemas import (
    AsignacionEntrada,
    IncidenciaActualizacion,
    IncidenciaEntrada,
    IncidenciaSalida,
    PaginaIncidencias,
)
from app.modulos.incidencias.repositorio import RepositorioIncidencias
from app.modulos.incidencias.servicio import GestorIncidencias
from app.modulos.usuarios.dominio import Usuario
from app.modulos.usuarios.repositorio import RepositorioUsuarios
from app.nucleo.bd import obtener_sesion

router = APIRouter(prefix="/api/incidencias", tags=["incidencias"])


def obtener_gestor(sesion: Session = Depends(obtener_sesion)) -> GestorIncidencias:
    return GestorIncidencias(
        repo_incidencias=RepositorioIncidencias(sesion),
        repo_usuarios=RepositorioUsuarios(sesion),
        historial=RegistroHistorial(sesion),
        confirmar=sesion.commit,
    )


@router.post("", response_model=IncidenciaSalida, status_code=201)
def crear_incidencia(
    datos: IncidenciaEntrada,
    usuario: Usuario = Depends(usuario_actual),
    gestor: GestorIncidencias = Depends(obtener_gestor),
) -> Incidencia:
    return gestor.crear(
        usuario, datos.titulo, datos.descripcion, datos.prioridad, datos.responsable_id
    )


@router.get("", response_model=PaginaIncidencias)
def listar_incidencias(
    prioridad: Prioridad | None = Query(default=None),
    estado: EstadoIncidencia | None = Query(default=None),
    responsable_id: int | None = Query(default=None, ge=1),
    q: str | None = Query(default=None, max_length=100, description="Texto en el título"),
    pagina: int = Query(default=1, ge=1),
    tamano: int = Query(default=20, ge=1, le=100),
    _: Usuario = Depends(usuario_actual),
    gestor: GestorIncidencias = Depends(obtener_gestor),
) -> PaginaIncidencias:
    filtros = FiltrosIncidencias(prioridad, estado, responsable_id, q.strip() if q else None)
    items, total = gestor.buscar(filtros, pagina, tamano)
    return PaginaIncidencias(
        items=[IncidenciaSalida.model_validate(i) for i in items],
        total=total,
        pagina=pagina,
        tamano=tamano,
    )


@router.get("/{incidencia_id}", response_model=IncidenciaSalida)
def obtener_incidencia(
    incidencia_id: int,
    _: Usuario = Depends(usuario_actual),
    gestor: GestorIncidencias = Depends(obtener_gestor),
) -> Incidencia:
    return gestor.obtener(incidencia_id)


@router.patch("/{incidencia_id}", response_model=IncidenciaSalida)
def actualizar_incidencia(
    incidencia_id: int,
    datos: IncidenciaActualizacion,
    usuario: Usuario = Depends(usuario_actual),
    gestor: GestorIncidencias = Depends(obtener_gestor),
) -> Incidencia:
    return gestor.actualizar(incidencia_id, usuario, **datos.model_dump(exclude_unset=True))


@router.put("/{incidencia_id}/responsable", response_model=IncidenciaSalida)
def asignar_responsable(
    incidencia_id: int,
    datos: AsignacionEntrada,
    usuario: Usuario = Depends(usuario_actual),
    gestor: GestorIncidencias = Depends(obtener_gestor),
) -> Incidencia:
    return gestor.asignar(incidencia_id, usuario, datos.responsable_id)


@router.post("/{incidencia_id}/reabrir", response_model=IncidenciaSalida)
def reabrir_incidencia(
    incidencia_id: int,
    usuario: Usuario = Depends(usuario_actual),
    gestor: GestorIncidencias = Depends(obtener_gestor),
) -> Incidencia:
    return gestor.reabrir(incidencia_id, usuario)


@router.delete("/{incidencia_id}", status_code=204)
def eliminar_incidencia(
    incidencia_id: int,
    usuario: Usuario = Depends(usuario_actual),
    gestor: GestorIncidencias = Depends(obtener_gestor),
) -> Response:
    gestor.eliminar(incidencia_id, usuario)
    return Response(status_code=204)


@router.get("/{incidencia_id}/historial", response_model=list[EntradaHistorialSalida])
def historial_incidencia(
    incidencia_id: int,
    _: Usuario = Depends(usuario_actual),
    gestor: GestorIncidencias = Depends(obtener_gestor),
    sesion: Session = Depends(obtener_sesion),
) -> list[EntradaHistorial]:
    gestor.obtener(incidencia_id)  # 404 si no existe
    return RegistroHistorial(sesion).listar(incidencia_id)
