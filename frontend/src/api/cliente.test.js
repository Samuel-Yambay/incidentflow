import { ErrorApi, MENSAJE_NO_DISPONIBLE, configurarCliente, peticion } from './cliente'

function respuesta(status, cuerpo) {
  return {
    status,
    ok: status >= 200 && status < 300,
    json: async () => {
      if (cuerpo === undefined) throw new Error('sin cuerpo')
      return cuerpo
    },
  }
}

describe('CP-FE-04 cliente HTTP de la API', () => {
  let sesionExpirada

  beforeEach(() => {
    sesionExpirada = vi.fn()
    configurarCliente({ token: () => 'abc', sesionExpirada })
  })

  it('envía el token y el cuerpo JSON, y omite parámetros vacíos', async () => {
    const fetchFn = vi.fn().mockResolvedValue(respuesta(200, { ok: true }))

    const datos = await peticion('/api/incidencias', {
      metodo: 'POST',
      cuerpo: { titulo: 'x' },
      parametros: { estado: 'pendiente', prioridad: '', q: null },
      fetchFn,
    })

    expect(datos).toEqual({ ok: true })
    const [url, opciones] = fetchFn.mock.calls[0]
    expect(url).toBe('/api/incidencias?estado=pendiente')
    expect(opciones.headers.Authorization).toBe('Bearer abc')
    expect(opciones.body).toBe('{"titulo":"x"}')
  })

  it('convierte el error del backend en ErrorApi con su código y detalle', async () => {
    const fetchFn = vi.fn().mockResolvedValue(
      respuesta(409, { error: 'incidencia_cerrada', detalle: 'Debe reabrirla' }),
    )

    const error = await peticion('/api/incidencias/1', { metodo: 'PATCH', cuerpo: {}, fetchFn }).catch((e) => e)

    expect(error).toBeInstanceOf(ErrorApi)
    expect(error.estado).toBe(409)
    expect(error.codigo).toBe('incidencia_cerrada')
    expect(error.message).toBe('Debe reabrirla')
    expect(sesionExpirada).not.toHaveBeenCalled()
  })

  it('un 401 con sesión iniciada avisa que la sesión expiró', async () => {
    const fetchFn = vi.fn().mockResolvedValue(respuesta(401, { error: 'token_invalido', detalle: 'x' }))

    await expect(peticion('/api/incidencias', { fetchFn })).rejects.toThrow('x')
    expect(sesionExpirada).toHaveBeenCalledOnce()
  })

  it('un 401 sin sesión (login fallido) no dispara la expiración', async () => {
    configurarCliente({ token: () => null, sesionExpirada })
    const fetchFn = vi.fn().mockResolvedValue(respuesta(401, { error: 'credenciales_invalidas', detalle: 'mal' }))

    await expect(peticion('/api/auth/login', { metodo: 'POST', cuerpo: {}, fetchFn })).rejects.toThrow('mal')
    expect(sesionExpirada).not.toHaveBeenCalled()
    expect(fetchFn.mock.calls[0][1].headers.Authorization).toBeUndefined()
  })

  it('sin conexión con el servidor devuelve un mensaje claro', async () => {
    const fetchFn = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'))

    const error = await peticion('/api/incidencias', { fetchFn }).catch((e) => e)

    expect(error.codigo).toBe('sin_conexion')
    expect(error.message).toMatch(/No se pudo conectar/)
  })

  it('204 devuelve null y un error sin cuerpo JSON tiene mensaje genérico', async () => {
    expect(await peticion('/x', { fetchFn: vi.fn().mockResolvedValue(respuesta(204)) })).toBeNull()
    const error = await peticion('/x', { fetchFn: vi.fn().mockResolvedValue(respuesta(500)) }).catch((e) => e)
    expect(error.message).toBe('Error inesperado del servidor (500)')
  })
})

describe('CP-FE-11 servicio no disponible (regresión de DEF-013)', () => {
  it.each([502, 503, 504])('un %i sin JSON (página de Nginx) dice que el servicio no está disponible', async (estado) => {
    const error = await peticion('/api/incidencias', { fetchFn: vi.fn().mockResolvedValue(respuesta(estado)) }).catch((e) => e)

    expect(error).toBeInstanceOf(ErrorApi)
    expect(error.estado).toBe(estado)
    expect(error.codigo).toBe('servicio_no_disponible')
    expect(error.message).toBe(MENSAJE_NO_DISPONIBLE)
  })

  it('un 503 del backend con su propio detalle conserva ese detalle', async () => {
    const cuerpo = { error: 'servicio_no_disponible', detalle: 'Detalle del backend' }
    const error = await peticion('/api/incidencias', { fetchFn: vi.fn().mockResolvedValue(respuesta(503, cuerpo)) }).catch((e) => e)

    expect(error.message).toBe('Detalle del backend')
  })
})
