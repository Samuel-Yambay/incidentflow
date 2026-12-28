"""GestorIncidencias: coordina entidades, repositorios e historial.

Es la clase que aplica las reglas que necesitan consultar otros datos (RN4: el responsable
debe existir; RN6 y permisos de modificación) y que registra el historial (RF09).
"""

from collections.abc import Callable
from datetime import datetime
from typing import Any

from app.modulos.incidencias.dominio import Cambio, FiltrosIncidencias, Incidencia
from app.modulos.usuarios.dominio import Usuario
from app.nucleo.errores import (
    IncidenciaNoEncontradaError,
    PermisoDenegadoError,
    UsuarioNoEncontradoError,
)
from app.nucleo.registro import obtener_logger
from app.nucleo.tiempo import ahora_utc

logger = obtener_logger("incidencias")


class GestorIncidencias:
    def __init__(
        self,
        repo_incidencias,
        repo_usuarios,
        historial,
        confirmar: Callable[[], None] = lambda: None,
        reloj: Callable[[], datetime] = ahora_utc,
    ) -> None:
        self._incidencias = repo_incidencias
        self._usuarios = repo_usuarios
        self._historial = historial
        self._confirmar = confirmar
        self._reloj = reloj

    # ---------- consultas ----------

    def obtener(self, incidencia_id: int) -> Incidencia:
        incidencia = self._incidencias.obtener(incidencia_id)
        if incidencia is None:
            raise IncidenciaNoEncontradaError(f"La incidencia {incidencia_id} no existe")
        return incidencia

    def buscar(
        self, filtros: FiltrosIncidencias, pagina: int = 1, tamano: int = 20
    ) -> tuple[list[Incidencia], int]:
        return self._incidencias.buscar(filtros, pagina, tamano)

    # ---------- comandos ----------

    def crear(
        self,
        autor: Usuario,
        titulo: Any,
        descripcion: Any,
        prioridad: Any,
        responsable_id: int | None = None,
    ) -> Incidencia:
        if responsable_id is not None:
            self._exigir_usuario_existente(responsable_id)
        incidencia = Incidencia.crear(
            titulo=titulo,
            descripcion=descripcion,
            prioridad=prioridad,
            creador_id=autor.id,
            ahora=self._reloj(),
            responsable_id=responsable_id,
        )
        self._incidencias.agregar(incidencia)
        cambios = [Cambio("creacion", None, incidencia.titulo)]
        if responsable_id is not None:
            cambios.append(Cambio("responsable_id", None, str(responsable_id)))
        self._historial.registrar(incidencia.id, autor.id, cambios)
        self._confirmar()
        logger.info(
            "Incidencia creada",
            extra={
                "evento": "incidencia_creada",
                "incidencia_id": incidencia.id,
                "usuario_id": autor.id,
            },
        )
        return incidencia

    def actualizar(
        self,
        incidencia_id: int,
        autor: Usuario,
        *,
        titulo: Any = None,
        descripcion: Any = None,
        prioridad: Any = None,
        estado: Any = None,
        fecha_resolucion: datetime | None = None,
    ) -> Incidencia:
        """RF05. Aplica primero los datos y luego el estado, así se puede editar y
        cerrar en una misma operación."""
        incidencia = self._obtener_para_modificar(incidencia_id, autor)
        cambios = incidencia.actualizar(titulo=titulo, descripcion=descripcion, prioridad=prioridad)
        if estado is not None:
            cambios += incidencia.cambiar_estado(estado, self._reloj(), fecha_resolucion)
        elif fecha_resolucion is not None:
            cambios += incidencia.registrar_resolucion(fecha_resolucion)
        return self._guardar_si_cambio(incidencia, autor, cambios)

    def asignar(self, incidencia_id: int, autor: Usuario, responsable_id: int | None) -> Incidencia:
        """RF06 con RN4: solo se asigna a un usuario registrado."""
        incidencia = self._obtener_para_modificar(incidencia_id, autor)
        if responsable_id is not None:
            self._exigir_usuario_existente(responsable_id)
        cambios = incidencia.asignar(responsable_id)
        return self._guardar_si_cambio(incidencia, autor, cambios)

    def reabrir(self, incidencia_id: int, autor: Usuario) -> Incidencia:
        incidencia = self._obtener_para_modificar(incidencia_id, autor)
        cambios = incidencia.reabrir()
        return self._guardar_si_cambio(incidencia, autor, cambios)

    def eliminar(self, incidencia_id: int, autor: Usuario) -> None:
        """RN6: los usuarios sin permisos administrativos no pueden eliminar."""
        if not autor.puede_eliminar_incidencias():
            logger.warning(
                "Intento de eliminación sin permiso",
                extra={
                    "evento": "eliminacion_denegada",
                    "incidencia_id": incidencia_id,
                    "usuario_id": autor.id,
                },
            )
            raise PermisoDenegadoError("Solo un administrador puede eliminar incidencias")
        self.obtener(incidencia_id)
        self._incidencias.eliminar(incidencia_id)
        self._confirmar()
        logger.info(
            "Incidencia eliminada",
            extra={
                "evento": "incidencia_eliminada",
                "incidencia_id": incidencia_id,
                "usuario_id": autor.id,
            },
        )

    # ---------- apoyo ----------

    def _obtener_para_modificar(self, incidencia_id: int, autor: Usuario) -> Incidencia:
        incidencia = self.obtener(incidencia_id)
        if not incidencia.puede_ser_modificada_por(autor):
            raise PermisoDenegadoError(
                "Solo el creador, el responsable o un administrador pueden modificar la incidencia"
            )
        return incidencia

    def _exigir_usuario_existente(self, usuario_id: int) -> None:
        if self._usuarios.obtener_por_id(usuario_id) is None:
            raise UsuarioNoEncontradoError(
                f"El usuario {usuario_id} no está registrado y no puede ser responsable"
            )

    def _guardar_si_cambio(
        self, incidencia: Incidencia, autor: Usuario, cambios: list[Cambio]
    ) -> Incidencia:
        if not cambios:
            return incidencia
        self._incidencias.guardar(incidencia)
        self._historial.registrar(incidencia.id, autor.id, cambios)
        self._confirmar()
        logger.info(
            "Incidencia modificada",
            extra={
                "evento": "incidencia_modificada",
                "incidencia_id": incidencia.id,
                "usuario_id": autor.id,
            },
        )
        return incidencia
