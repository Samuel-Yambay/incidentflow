"""Dominio de incidencias: entidad, prioridades, estados y reglas de negocio.

Este módulo no depende de FastAPI ni de la base de datos. Todas las reglas de negocio
del PDF (RN1, RN2, RN3, RN5) se validan aquí, por eso se pueden probar con pruebas
unitarias puras.
"""

from dataclasses import dataclass, field
from datetime import datetime
from enum import StrEnum

from app.modulos.usuarios.dominio import Usuario
from app.nucleo.errores import (
    DescripcionInvalidaError,
    EstadoInvalidoError,
    FechaResolucionInvalidaError,
    IncidenciaCerradaError,
    PrioridadInvalidaError,
    TituloInvalidoError,
    TransicionInvalidaError,
)
from app.nucleo.tiempo import asegurar_utc, formatear

TITULO_MAX = 150
DESCRIPCION_MAX = 2000


class Prioridad(StrEnum):
    """Regla de negocio 2: la prioridad debe ser baja, media, alta o crítica."""

    BAJA = "baja"
    MEDIA = "media"
    ALTA = "alta"
    CRITICA = "critica"

    @classmethod
    def desde_texto(cls, valor: object) -> "Prioridad":
        if isinstance(valor, Prioridad):
            return valor
        if isinstance(valor, str):
            normalizado = valor.strip().lower().replace("í", "i")
            if normalizado in cls._value2member_map_:
                return cls(normalizado)
        raise PrioridadInvalidaError(
            f"La prioridad '{valor}' no es válida. Valores permitidos: baja, media, alta, critica"
        )


class EstadoIncidencia(StrEnum):
    """RF07: estados del ciclo de vida de una incidencia."""

    PENDIENTE = "pendiente"
    EN_PROCESO = "en_proceso"
    RESUELTA = "resuelta"
    CERRADA = "cerrada"

    def puede_pasar_a(self, destino: "EstadoIncidencia") -> bool:
        return destino in TRANSICIONES_PERMITIDAS[self]

    @classmethod
    def desde_texto(cls, valor: object) -> "EstadoIncidencia":
        if isinstance(valor, EstadoIncidencia):
            return valor
        if isinstance(valor, str):
            normalizado = valor.strip().lower().replace(" ", "_")
            if normalizado in cls._value2member_map_:
                return cls(normalizado)
        raise EstadoInvalidoError(
            f"El estado '{valor}' no es válido. Valores permitidos: "
            "pendiente, en_proceso, resuelta, cerrada"
        )


# Máquina de estados. Desde "cerrada" no se sale con un cambio de estado normal:
# solo con la operación reabrir() (regla de negocio 3).
TRANSICIONES_PERMITIDAS: dict[EstadoIncidencia, frozenset[EstadoIncidencia]] = {
    EstadoIncidencia.PENDIENTE: frozenset({EstadoIncidencia.EN_PROCESO}),
    EstadoIncidencia.EN_PROCESO: frozenset({EstadoIncidencia.RESUELTA}),
    EstadoIncidencia.RESUELTA: frozenset({EstadoIncidencia.EN_PROCESO, EstadoIncidencia.CERRADA}),
    EstadoIncidencia.CERRADA: frozenset(),
}


@dataclass(frozen=True)
class Cambio:
    """Un cambio relevante para el historial (RF09)."""

    campo: str
    anterior: str | None
    nuevo: str | None


@dataclass(frozen=True)
class FiltrosIncidencias:
    """Criterios de búsqueda (RF08). None significa "sin filtrar por ese campo"."""

    prioridad: Prioridad | None = None
    estado: EstadoIncidencia | None = None
    responsable_id: int | None = None
    texto: str | None = None


def validar_titulo(titulo: object) -> str:
    """Regla de negocio 1: no se permite una incidencia sin título."""
    if not isinstance(titulo, str) or not titulo.strip():
        raise TituloInvalidoError("El título es obligatorio")
    limpio = titulo.strip()
    if len(limpio) > TITULO_MAX:
        raise TituloInvalidoError(f"El título no puede superar {TITULO_MAX} caracteres")
    return limpio


def validar_descripcion(descripcion: object) -> str:
    if descripcion is None:
        return ""
    if not isinstance(descripcion, str):
        raise DescripcionInvalidaError("La descripción debe ser texto")
    limpia = descripcion.strip()
    if len(limpia) > DESCRIPCION_MAX:
        raise DescripcionInvalidaError(
            f"La descripción no puede superar {DESCRIPCION_MAX} caracteres"
        )
    return limpia


@dataclass(eq=False)
class Incidencia:
    titulo: str
    descripcion: str
    prioridad: Prioridad
    creador_id: int
    fecha_registro: datetime
    estado: EstadoIncidencia = EstadoIncidencia.PENDIENTE
    fecha_resolucion: datetime | None = None
    responsable_id: int | None = None
    id: int | None = field(default=None)

    # ---------- creación ----------

    @classmethod
    def crear(
        cls,
        titulo: object,
        descripcion: object,
        prioridad: object,
        creador_id: int,
        ahora: datetime,
        responsable_id: int | None = None,
    ) -> "Incidencia":
        """RF03: toda incidencia nace en estado pendiente con la fecha del servidor."""
        return cls(
            titulo=validar_titulo(titulo),
            descripcion=validar_descripcion(descripcion),
            prioridad=Prioridad.desde_texto(prioridad),
            creador_id=creador_id,
            fecha_registro=asegurar_utc(ahora),
            responsable_id=responsable_id,
        )

    # ---------- consultas ----------

    @property
    def esta_cerrada(self) -> bool:
        return self.estado == EstadoIncidencia.CERRADA

    def puede_ser_modificada_por(self, usuario: Usuario) -> bool:
        """Pueden modificar: el creador, el responsable asignado o un administrador."""
        return usuario.es_admin() or usuario.id in (self.creador_id, self.responsable_id)

    # ---------- operaciones ----------

    def actualizar(
        self,
        *,
        titulo: object = None,
        descripcion: object = None,
        prioridad: object = None,
    ) -> list[Cambio]:
        """RF05: modifica datos. Primero valida todo y luego aplica, para que un dato
        inválido no deje la incidencia a medio modificar."""
        self._exigir_editable()
        nuevo_titulo = validar_titulo(titulo) if titulo is not None else self.titulo
        nueva_descripcion = (
            validar_descripcion(descripcion) if descripcion is not None else self.descripcion
        )
        nueva_prioridad = (
            Prioridad.desde_texto(prioridad) if prioridad is not None else self.prioridad
        )

        cambios: list[Cambio] = []
        if nuevo_titulo != self.titulo:
            cambios.append(Cambio("titulo", self.titulo, nuevo_titulo))
        if nueva_descripcion != self.descripcion:
            cambios.append(Cambio("descripcion", self.descripcion, nueva_descripcion))
        if nueva_prioridad != self.prioridad:
            cambios.append(Cambio("prioridad", self.prioridad.value, nueva_prioridad.value))

        self.titulo, self.descripcion, self.prioridad = (
            nuevo_titulo,
            nueva_descripcion,
            nueva_prioridad,
        )
        return cambios

    def asignar(self, responsable_id: int | None) -> list[Cambio]:
        """RF06. Que el usuario exista (RN4) lo comprueba GestorIncidencias, porque la
        entidad no tiene acceso a la base de datos."""
        self._exigir_editable()
        if responsable_id == self.responsable_id:
            return []
        cambio = Cambio(
            "responsable_id",
            _texto(self.responsable_id),
            _texto(responsable_id),
        )
        self.responsable_id = responsable_id
        return [cambio]

    def cambiar_estado(
        self,
        nuevo: object,
        ahora: datetime,
        fecha_resolucion: datetime | None = None,
    ) -> list[Cambio]:
        """RF07 con la máquina de estados. Al resolver se registra la fecha de resolución."""
        destino = EstadoIncidencia.desde_texto(nuevo)
        if destino == self.estado:
            return []
        self._exigir_editable()
        if not self.estado.puede_pasar_a(destino):
            raise TransicionInvalidaError(
                f"No se puede pasar de '{self.estado.value}' a '{destino.value}'"
            )
        if fecha_resolucion is not None and destino != EstadoIncidencia.RESUELTA:
            raise FechaResolucionInvalidaError(
                "La fecha de resolución solo se indica al resolver la incidencia"
            )

        cambios = [Cambio("estado", self.estado.value, destino.value)]
        if destino == EstadoIncidencia.RESUELTA:
            fecha = self._validar_fecha_resolucion(fecha_resolucion or ahora)
            cambios.append(
                Cambio("fecha_resolucion", formatear(self.fecha_resolucion), formatear(fecha))
            )
            self.fecha_resolucion = fecha
        elif destino == EstadoIncidencia.EN_PROCESO and self.fecha_resolucion is not None:
            # La solución fue rechazada: la incidencia vuelve a estar sin resolver
            cambios.append(Cambio("fecha_resolucion", formatear(self.fecha_resolucion), None))
            self.fecha_resolucion = None
        self.estado = destino
        return cambios

    def registrar_resolucion(self, fecha: datetime) -> list[Cambio]:
        """Corrige la fecha de resolución de una incidencia ya resuelta (RN5)."""
        self._exigir_editable()
        if self.estado != EstadoIncidencia.RESUELTA:
            raise TransicionInvalidaError(
                "Solo una incidencia resuelta puede tener fecha de resolución"
            )
        fecha = self._validar_fecha_resolucion(fecha)
        if fecha == self.fecha_resolucion:
            return []
        cambio = Cambio("fecha_resolucion", formatear(self.fecha_resolucion), formatear(fecha))
        self.fecha_resolucion = fecha
        return [cambio]

    def reabrir(self) -> list[Cambio]:
        """RN3: única operación permitida sobre una incidencia cerrada."""
        if not self.esta_cerrada:
            raise TransicionInvalidaError("Solo se puede reabrir una incidencia cerrada")
        cambios = [Cambio("estado", self.estado.value, EstadoIncidencia.EN_PROCESO.value)]
        if self.fecha_resolucion is not None:
            cambios.append(Cambio("fecha_resolucion", formatear(self.fecha_resolucion), None))
        self.estado = EstadoIncidencia.EN_PROCESO
        self.fecha_resolucion = None
        return cambios

    # ---------- reglas internas ----------

    def _exigir_editable(self) -> None:
        """Regla de negocio 3: una incidencia cerrada no se modifica sin reabrirla."""
        if self.esta_cerrada:
            raise IncidenciaCerradaError(
                "La incidencia está cerrada. Debe reabrirla antes de modificarla"
            )

    def _validar_fecha_resolucion(self, fecha: datetime) -> datetime:
        """Regla de negocio 5: la resolución no puede ser anterior al registro."""
        fecha = asegurar_utc(fecha)
        if fecha < self.fecha_registro:
            raise FechaResolucionInvalidaError(
                "La fecha de resolución no puede ser anterior a la fecha de registro"
            )
        return fecha


def _texto(valor: object) -> str | None:
    return None if valor is None else str(valor)
