/**
 * Cliente HTTP de la API de IncidentFlow.
 *
 * Centraliza: la cabecera Authorization, la conversión de errores del backend
 * ({ error, detalle, campos }) en ErrorApi y el aviso de sesión expirada (401).
 * Las rutas son relativas (/api/...): en desarrollo las reenvía Vite y en producción Nginx.
 */

export class ErrorApi extends Error {
  constructor(estado, codigo, detalle, campos = []) {
    super(detalle)
    this.name = 'ErrorApi'
    this.estado = estado
    this.codigo = codigo
    this.campos = campos
  }
}

const SERVICIO_NO_DISPONIBLE = [502, 503, 504]
export const MENSAJE_NO_DISPONIBLE =
  'El servicio no está disponible temporalmente. Intente de nuevo en unos minutos.'

let obtenerToken = () => null
let alExpirarSesion = () => {}

/** El contexto de sesión registra aquí cómo leer el token y qué hacer ante un 401. */
export function configurarCliente({ token, sesionExpirada }) {
  obtenerToken = token
  alExpirarSesion = sesionExpirada
}

export async function peticion(ruta, { metodo = 'GET', cuerpo, parametros, fetchFn = fetch } = {}) {
  const url = new URL(ruta, window.location.origin)
  Object.entries(parametros ?? {}).forEach(([clave, valor]) => {
    if (valor !== undefined && valor !== null && valor !== '') url.searchParams.set(clave, valor)
  })

  const cabeceras = { Accept: 'application/json' }
  if (cuerpo !== undefined) cabeceras['Content-Type'] = 'application/json'
  const token = obtenerToken()
  if (token) cabeceras.Authorization = `Bearer ${token}`

  let respuesta
  try {
    respuesta = await fetchFn(url.pathname + url.search, {
      method: metodo,
      headers: cabeceras,
      body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo),
    })
  } catch {
    throw new ErrorApi(0, 'sin_conexion', 'No se pudo conectar con el servidor. Intente nuevamente.')
  }

  if (respuesta.status === 204) return null
  const datos = await respuesta.json().catch(() => null)
  if (respuesta.ok) return datos

  // Un 401 con sesión iniciada significa token expirado o revocado
  if (respuesta.status === 401 && token) alExpirarSesion()
  // DEF-013: si el backend está caído, Nginx responde 502 o 504 con una página HTML (sin JSON).
  // El usuario debe saber que es temporal, no ver "Error inesperado del servidor (504)".
  if (!datos?.detalle && SERVICIO_NO_DISPONIBLE.includes(respuesta.status)) {
    throw new ErrorApi(respuesta.status, 'servicio_no_disponible', MENSAJE_NO_DISPONIBLE)
  }
  throw new ErrorApi(
    respuesta.status,
    datos?.error ?? 'desconocido',
    datos?.detalle ?? `Error inesperado del servidor (${respuesta.status})`,
    datos?.campos ?? [],
  )
}

export const api = {
  registrar: (datos) => peticion('/api/auth/registro', { metodo: 'POST', cuerpo: datos }),
  iniciarSesion: (email, clave) =>
    peticion('/api/auth/login', { metodo: 'POST', cuerpo: { email, clave } }),
  cerrarSesion: () => peticion('/api/auth/logout', { metodo: 'POST' }),
  usuarioActual: () => peticion('/api/auth/yo'),
  listarUsuarios: () => peticion('/api/usuarios'),

  listarIncidencias: (filtros) => peticion('/api/incidencias', { parametros: filtros }),
  obtenerIncidencia: (id) => peticion(`/api/incidencias/${id}`),
  crearIncidencia: (datos) => peticion('/api/incidencias', { metodo: 'POST', cuerpo: datos }),
  actualizarIncidencia: (id, cambios) =>
    peticion(`/api/incidencias/${id}`, { metodo: 'PATCH', cuerpo: cambios }),
  asignarResponsable: (id, responsableId) =>
    peticion(`/api/incidencias/${id}/responsable`, {
      metodo: 'PUT',
      cuerpo: { responsable_id: responsableId },
    }),
  reabrirIncidencia: (id) => peticion(`/api/incidencias/${id}/reabrir`, { metodo: 'POST' }),
  eliminarIncidencia: (id) => peticion(`/api/incidencias/${id}`, { metodo: 'DELETE' }),
  historial: (id) => peticion(`/api/incidencias/${id}/historial`),
  indicadores: () => peticion('/api/indicadores'),
}
