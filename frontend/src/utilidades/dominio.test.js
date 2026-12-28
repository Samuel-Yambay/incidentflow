import {
  ACCIONES_ESTADO,
  TITULO_MAX,
  etiquetaEstado,
  etiquetaPrioridad,
  formatearFecha,
  localAIso,
  puedeModificar,
  validarIncidencia,
  validarRegistro,
} from './dominio'

const VALIDA = { titulo: 'Falla de red', descripcion: '', prioridad: 'media' }

describe('CP-FE-01 validación de incidencias en el navegador (RN1, RN2)', () => {
  it.each(['', '   ', undefined])('rechaza título vacío: %j', (titulo) => {
    expect(validarIncidencia({ ...VALIDA, titulo }).titulo).toBe('El título es obligatorio')
  })

  it.each([
    [1, true],
    [TITULO_MAX, true],
    [TITULO_MAX + 1, false],
  ])('límite de longitud del título: %i caracteres, válido=%s', (longitud, valido) => {
    const errores = validarIncidencia({ ...VALIDA, titulo: 'x'.repeat(longitud) })
    expect('titulo' in errores).toBe(!valido)
  })

  it.each(['', 'urgente', undefined])('rechaza prioridad inválida: %j', (prioridad) => {
    expect(validarIncidencia({ ...VALIDA, prioridad }).prioridad).toBeDefined()
  })

  it('rechaza descripción de 2001 caracteres', () => {
    expect(validarIncidencia({ ...VALIDA, descripcion: 'd'.repeat(2001) }).descripcion).toBeDefined()
    expect(validarIncidencia({ ...VALIDA, descripcion: 'd'.repeat(2000) })).toEqual({})
  })

  it('acepta una incidencia válida', () => {
    expect(validarIncidencia(VALIDA)).toEqual({})
  })
})

describe('CP-FE-02 validación del registro de usuario (RF01)', () => {
  const base = { nombre: 'Ana', email: 'ana@example.com', clave: 'a'.repeat(8), confirmacion: 'a'.repeat(8) }

  it('acepta datos válidos con clave de 8 caracteres', () => {
    expect(validarRegistro(base)).toEqual({})
  })

  it('rechaza clave de 7 caracteres y claves que no coinciden', () => {
    const errores = validarRegistro({ ...base, clave: 'a'.repeat(7), confirmacion: 'b' })
    expect(errores.clave).toMatch(/al menos 8/)
    expect(errores.confirmacion).toBe('Las contraseñas no coinciden')
  })

  it('rechaza clave de más de 72 bytes aunque tenga menos de 72 caracteres', () => {
    const clave = 'ñ'.repeat(37) // 74 bytes en UTF-8
    expect(validarRegistro({ ...base, clave, confirmacion: clave }).clave).toMatch(/72 bytes/)
  })

  it.each(['sin-arroba', 'a@b', ''])('rechaza email mal formado: %j', (email) => {
    expect(validarRegistro({ ...base, email }).email).toBe('Ingrese un email válido')
  })

  it('rechaza nombre vacío', () => {
    expect(validarRegistro({ ...base, nombre: '  ' }).nombre).toBeDefined()
  })
})

describe('CP-FE-03 reglas de interfaz coherentes con el backend', () => {
  it('las acciones de estado siguen la misma máquina de estados (RF07, RN3)', () => {
    const destinos = Object.fromEntries(
      Object.entries(ACCIONES_ESTADO).map(([origen, acciones]) => [
        origen,
        acciones.map((a) => a.destino).sort(),
      ]),
    )
    expect(destinos).toEqual({
      pendiente: ['en_proceso'],
      en_proceso: ['resuelta'],
      resuelta: ['cerrada', 'en_proceso'],
      cerrada: [], // solo se puede reabrir
    })
  })

  it.each([
    [{ id: 1, rol: 'usuario' }, true], // creador
    [{ id: 2, rol: 'usuario' }, true], // responsable
    [{ id: 3, rol: 'usuario' }, false], // ajeno
    [{ id: 9, rol: 'admin' }, true],
    [null, false],
  ])('permiso de modificación para %j: %s', (usuario, esperado) => {
    expect(puedeModificar(usuario, { creador_id: 1, responsable_id: 2 })).toBe(esperado)
  })

  it('traduce valores a etiquetas legibles', () => {
    expect(etiquetaEstado('en_proceso')).toBe('En proceso')
    expect(etiquetaPrioridad('critica')).toBe('Crítica')
    expect(etiquetaEstado('desconocido')).toBe('desconocido')
  })

  it('convierte fechas locales a ISO y formatea fechas vacías', () => {
    expect(localAIso('')).toBeNull()
    expect(localAIso('2026-12-28T10:30')).toMatch(/^2026-12-28T\d{2}:30:00\.000Z$/)
    expect(formatearFecha(null)).toBe('Sin registrar')
  })
})
