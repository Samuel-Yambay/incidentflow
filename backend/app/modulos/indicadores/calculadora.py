"""CalculadoraIndicadores: estadísticas del panel (RF10). Lógica pura y probada con
pruebas unitarias."""

from dataclasses import dataclass

from app.modulos.incidencias.dominio import EstadoIncidencia, Incidencia, Prioridad


@dataclass(frozen=True)
class Indicadores:
    total: int
    por_estado: dict[str, int]
    por_prioridad: dict[str, int]
    sin_asignar: int
    porcentaje_resueltas: float
    tiempo_medio_resolucion_horas: float | None


class CalculadoraIndicadores:
    ESTADOS_ATENDIDOS = (EstadoIncidencia.RESUELTA, EstadoIncidencia.CERRADA)

    def calcular(self, incidencias: list[Incidencia]) -> Indicadores:
        por_estado = {estado.value: 0 for estado in EstadoIncidencia}
        por_prioridad = {prioridad.value: 0 for prioridad in Prioridad}
        sin_asignar = 0
        horas_resolucion: list[float] = []

        for incidencia in incidencias:
            por_estado[incidencia.estado.value] += 1
            por_prioridad[incidencia.prioridad.value] += 1
            if incidencia.responsable_id is None:
                sin_asignar += 1
            if incidencia.fecha_resolucion is not None:
                duracion = incidencia.fecha_resolucion - incidencia.fecha_registro
                horas_resolucion.append(duracion.total_seconds() / 3600)

        total = len(incidencias)
        atendidas = sum(por_estado[estado.value] for estado in self.ESTADOS_ATENDIDOS)
        return Indicadores(
            total=total,
            por_estado=por_estado,
            por_prioridad=por_prioridad,
            sin_asignar=sin_asignar,
            # Con cero incidencias el porcentaje es 0 (se evita dividir entre cero)
            porcentaje_resueltas=round(atendidas * 100 / total, 2) if total else 0.0,
            tiempo_medio_resolucion_horas=round(sum(horas_resolucion) / len(horas_resolucion), 2)
            if horas_resolucion
            else None,
        )
