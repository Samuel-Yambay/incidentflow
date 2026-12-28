/**
 * Reglas y textos del dominio para la interfaz.
 *
 * La validación del navegador da respuesta inmediata al usuario, pero NO reemplaza a la
 * del backend: el servidor vuelve a validar todo y es la autoridad final.
 */

export const TITULO_MAX = 150
export const DESCRIPCION_MAX = 2000
export const CLAVE_MIN = 8
export const CLAVE_MAX = 72

export const PRIORIDADES = [
  { valor: 'baja', etiqueta: 'Baja' },
  { valor: 'media', etiqueta: 'Media' },
  { valor: 'alta', etiqueta: 'Alta' },
  { valor: 'critica', etiqueta: 'Crítica' },
]

export const ESTADOS = [
  { valor: 'pendiente', etiqueta: 'Pendiente' },
  { valor: 'en_proceso', etiqueta: 'En proceso' },
  { valor: 'resuelta', etiqueta: 'Resuelta' },
  { valor: 'cerrada', etiqueta: 'Cerrada' },
]

/** Acciones de estado que la interfaz ofrece según el estado actual (misma máquina que el backend). */
export const ACCIONES_ESTADO = {
  pendiente: [{ destino: 'en_proceso', texto: 'Iniciar atención' }],
  en_proceso: [{ destino: 'resuelta', texto: 'Marcar como resuelta' }],
  resuelta: [
    { destino: 'cerrada', texto: 'Cerrar incidencia' },
    { destino: 'en_proceso', texto: 'Rechazar solución' },
  ],
  cerrada: [],
}

const CAMPOS_HISTORIAL = {
  creacion: 'Creación',
  titulo: 'Título',
  descripcion: 'Descripción',
  prioridad: 'Prioridad',
  estado: 'Estado',
  responsable_id: 'Responsable',
  fecha_resolucion: 'Fecha de resolución',
}

export function etiquetaPrioridad(valor) {
  return PRIORIDADES.find((p) => p.valor === valor)?.etiqueta ?? valor
}

export function etiquetaEstado(valor) {
  return ESTADOS.find((e) => e.valor === valor)?.etiqueta ?? valor
}

export function etiquetaCampo(campo) {
  return CAMPOS_HISTORIAL[campo] ?? campo
}

export function formatearFecha(iso) {
  if (!iso) return 'Sin registrar'
  return new Date(iso).toLocaleString('es-EC', { dateStyle: 'medium', timeStyle: 'short' })
}

/** Regla 1 (título obligatorio), regla 2 (prioridad válida) y longitudes. */
export function validarIncidencia({ titulo, descripcion, prioridad }) {
  const errores = {}
  const limpio = (titulo ?? '').trim()
  if (!limpio) errores.titulo = 'El título es obligatorio'
  else if (limpio.length > TITULO_MAX)
    errores.titulo = `El título no puede superar ${TITULO_MAX} caracteres`
  if ((descripcion ?? '').trim().length > DESCRIPCION_MAX)
    errores.descripcion = `La descripción no puede superar ${DESCRIPCION_MAX} caracteres`
  if (!PRIORIDADES.some((p) => p.valor === prioridad))
    errores.prioridad = 'Seleccione una prioridad válida'
  return errores
}

export function validarRegistro({ nombre, email, clave, confirmacion }) {
  const errores = {}
  if (!(nombre ?? '').trim()) errores.nombre = 'El nombre es obligatorio'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((email ?? '').trim()))
    errores.email = 'Ingrese un email válido'
  const bytes = new TextEncoder().encode(clave ?? '').length
  if ((clave ?? '').length < CLAVE_MIN)
    errores.clave = `La contraseña debe tener al menos ${CLAVE_MIN} caracteres`
  else if (bytes > CLAVE_MAX) errores.clave = `La contraseña es demasiado larga (máximo ${CLAVE_MAX} bytes)`
  if (clave !== confirmacion) errores.confirmacion = 'Las contraseñas no coinciden'
  return errores
}

/** Convierte el valor de un <input type="datetime-local"> (hora local) a ISO con zona. */
export function localAIso(valorLocal) {
  return valorLocal ? new Date(valorLocal).toISOString() : null
}

/** Puede modificar: administrador, creador o responsable (misma regla que el backend). */
export function puedeModificar(usuario, incidencia) {
  if (!usuario || !incidencia) return false
  return (
    usuario.rol === 'admin' ||
    usuario.id === incidencia.creador_id ||
    usuario.id === incidencia.responsable_id
  )
}
