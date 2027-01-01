/** Pruebas de páginas con la API simulada (vi.mock): comportamiento visible para el usuario. */
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'

import { ErrorApi, api } from '../api/cliente'
import RutaProtegida from '../componentes/RutaProtegida'
import { ProveedorSesion } from '../contexto/SesionContexto'
import {
  ADMIN,
  USUARIO,
  iniciarSesionComo,
  renderizarEnRuta,
} from '../pruebas/utilidades'
import { Login } from './Acceso'
import DetalleIncidencia from './DetalleIncidencia'
import Indicadores from './Indicadores'

const INCIDENCIA = {
  id: 5,
  titulo: 'Servidor caído',
  descripcion: 'No responde',
  prioridad: 'critica',
  estado: 'pendiente',
  fecha_registro: '2026-12-28T10:00:00Z',
  fecha_resolucion: null,
  creador_id: 3,
  responsable_id: null,
}

function simularDetalle(incidencia = INCIDENCIA) {
  vi.spyOn(api, 'obtenerIncidencia').mockResolvedValue(incidencia)
  vi.spyOn(api, 'historial').mockResolvedValue([])
  vi.spyOn(api, 'listarUsuarios').mockResolvedValue([ADMIN, USUARIO, { id: 3, nombre: 'Pedro' }])
}

describe('CP-FE-06 acceso y sesión (RF02)', () => {
  it('sin sesión una ruta protegida redirige al login', () => {
    renderizarEnRuta(<RutaProtegida />, {
      ruta: '/incidencias',
      patron: '/incidencias',
      extras: [['/login', <p key="l">Pantalla de login</p>]],
    })

    expect(screen.getByText('Pantalla de login')).toBeInTheDocument()
  })

  it('credenciales incorrectas muestran el mensaje del servidor', async () => {
    vi.spyOn(api, 'iniciarSesion').mockRejectedValue(
      new ErrorApi(401, 'credenciales_invalidas', 'Email o contraseña incorrectos'),
    )
    const usuario = userEvent.setup()
    renderizarEnRuta(<Login />, { ruta: '/login', patron: '/login' })

    await usuario.type(screen.getByLabelText('Email'), 'ana@example.com')
    await usuario.type(screen.getByLabelText('Contraseña'), 'mala')
    await usuario.click(screen.getByRole('button', { name: 'Iniciar sesión' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Email o contraseña incorrectos')
  })

  it('regresión DEF-004: tras registrarse, un login fallido oculta el aviso de cuenta creada', async () => {
    vi.spyOn(api, 'iniciarSesion').mockRejectedValue(
      new ErrorApi(401, 'credenciales_invalidas', 'Email o contraseña incorrectos'),
    )
    const usuario = userEvent.setup()
    render(
      <MemoryRouter initialEntries={[{ pathname: '/login', state: { registrado: true } }]}>
        <ProveedorSesion>
          <Login />
        </ProveedorSesion>
      </MemoryRouter>,
    )
    expect(screen.getByText('Cuenta creada. Ya puede iniciar sesión.')).toBeInTheDocument()

    await usuario.type(screen.getByLabelText('Email'), 'ana@example.com')
    await usuario.type(screen.getByLabelText('Contraseña'), 'mala')
    await usuario.click(screen.getByRole('button', { name: 'Iniciar sesión' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Email o contraseña incorrectos')
    expect(screen.queryByText('Cuenta creada. Ya puede iniciar sesión.')).not.toBeInTheDocument()
  })

  it('login correcto guarda la sesión y entra al listado', async () => {
    vi.spyOn(api, 'iniciarSesion').mockResolvedValue({ token_acceso: 't', usuario: USUARIO })
    const usuario = userEvent.setup()
    renderizarEnRuta(<Login />, {
      ruta: '/login',
      patron: '/login',
      extras: [['/incidencias', <p key="i">Listado</p>]],
    })

    await usuario.type(screen.getByLabelText('Email'), 'ana@example.com')
    await usuario.type(screen.getByLabelText('Contraseña'), 'ClaveSegura1')
    await usuario.click(screen.getByRole('button', { name: 'Iniciar sesión' }))

    expect(await screen.findByText('Listado')).toBeInTheDocument()
    expect(JSON.parse(sessionStorage.getItem('incidentflow.sesion')).token).toBe('t')
  })

  it('regresión DEF-010: tras el login vuelve a la página protegida que se pidió', async () => {
    vi.spyOn(api, 'iniciarSesion').mockResolvedValue({ token_acceso: 't', usuario: USUARIO })
    const usuario = userEvent.setup()
    renderizarEnRuta(<Login />, {
      ruta: { pathname: '/login', state: { desde: '/indicadores' } },
      patron: '/login',
      extras: [
        ['/incidencias', <p key="i">Listado</p>],
        ['/indicadores', <p key="p">Panel</p>],
      ],
    })

    await usuario.type(screen.getByLabelText('Email'), 'ana@example.com')
    await usuario.type(screen.getByLabelText('Contraseña'), 'ClaveSegura1')
    await usuario.click(screen.getByRole('button', { name: 'Iniciar sesión' }))

    expect(await screen.findByText('Panel')).toBeInTheDocument()
    expect(screen.queryByText('Listado')).not.toBeInTheDocument()
  })

  it('regresión DEF-010: con sesión ya iniciada, el login respeta la página pedida', () => {
    iniciarSesionComo(USUARIO)
    renderizarEnRuta(<Login />, {
      ruta: { pathname: '/login', state: { desde: '/indicadores' } },
      patron: '/login',
      extras: [
        ['/incidencias', <p key="i">Listado</p>],
        ['/indicadores', <p key="p">Panel</p>],
      ],
    })

    expect(screen.getByText('Panel')).toBeInTheDocument()
  })

  it('campos vacíos no llaman al servidor', async () => {
    const espia = vi.spyOn(api, 'iniciarSesion')
    const usuario = userEvent.setup()
    renderizarEnRuta(<Login />, { ruta: '/login', patron: '/login' })

    await usuario.click(screen.getByRole('button', { name: 'Iniciar sesión' }))

    expect(screen.getByRole('alert')).toHaveTextContent('Ingrese su email y su contraseña')
    expect(espia).not.toHaveBeenCalled()
  })
})

describe('CP-FE-07 detalle de incidencia: permisos y errores (RF04, RF05, RN3, RN6)', () => {
  it('incidencia inexistente muestra "Incidencia no encontrada"', async () => {
    iniciarSesionComo(USUARIO)
    vi.spyOn(api, 'obtenerIncidencia').mockRejectedValue(
      new ErrorApi(404, 'incidencia_no_encontrada', 'No existe'),
    )
    vi.spyOn(api, 'historial').mockRejectedValue(new ErrorApi(404, 'x', 'No existe'))
    vi.spyOn(api, 'listarUsuarios').mockResolvedValue([])
    renderizarEnRuta(<DetalleIncidencia />, { ruta: '/incidencias/999', patron: '/incidencias/:id' })

    expect(await screen.findByRole('heading', { name: 'Incidencia no encontrada' })).toBeInTheDocument()
  })

  it('un usuario ajeno ve el aviso y no ve los controles de gestión', async () => {
    iniciarSesionComo(USUARIO) // id 2, la incidencia es del usuario 3
    simularDetalle()
    renderizarEnRuta(<DetalleIncidencia />, { ruta: '/incidencias/5', patron: '/incidencias/:id' })

    expect(await screen.findByText(/Solo el creador, el responsable o un administrador/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Iniciar atención' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Eliminar incidencia' })).not.toBeInTheDocument()
  })

  it('el administrador puede cambiar el estado y ve la opción de eliminar', async () => {
    iniciarSesionComo(ADMIN)
    simularDetalle()
    const actualizar = vi
      .spyOn(api, 'actualizarIncidencia')
      .mockResolvedValue({ ...INCIDENCIA, estado: 'en_proceso' })
    const usuario = userEvent.setup()
    renderizarEnRuta(<DetalleIncidencia />, { ruta: '/incidencias/5', patron: '/incidencias/:id' })

    expect(await screen.findByRole('button', { name: 'Eliminar incidencia' })).toBeInTheDocument()
    await usuario.click(screen.getByRole('button', { name: 'Iniciar atención' }))

    expect(actualizar).toHaveBeenCalledWith(5, { estado: 'en_proceso' })
    expect(await screen.findByText('Estado cambiado a "En proceso"')).toBeInTheDocument()
  })

  it('regresión DEF-011: la tabla del historial se puede enfocar y desplazar con el teclado', async () => {
    iniciarSesionComo(USUARIO)
    simularDetalle()
    renderizarEnRuta(<DetalleIncidencia />, { ruta: '/incidencias/5', patron: '/incidencias/:id' })

    const region = await screen.findByRole('region', { name: 'Historial de cambios' })
    expect(region).toHaveAttribute('tabindex', '0')
    expect(within(region).getByRole('table')).toBeInTheDocument()
  })

  it('una incidencia cerrada solo ofrece reabrir', async () => {
    iniciarSesionComo({ ...USUARIO, id: 3 }) // creador
    simularDetalle({ ...INCIDENCIA, estado: 'cerrada', fecha_resolucion: '2026-12-28T12:00:00Z' })
    renderizarEnRuta(<DetalleIncidencia />, { ruta: '/incidencias/5', patron: '/incidencias/:id' })

    expect(await screen.findByRole('button', { name: 'Reabrir incidencia' })).toBeInTheDocument()
    expect(screen.getByText(/primero debe reabrirla/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Editar datos' })).not.toBeInTheDocument()
    expect(screen.queryByLabelText('Asignar a')).not.toBeInTheDocument()
  })

  it('muestra el error del servidor si la fecha de resolución es inválida (RN5)', async () => {
    iniciarSesionComo({ ...USUARIO, id: 3 })
    simularDetalle({ ...INCIDENCIA, estado: 'en_proceso' })
    vi.spyOn(api, 'actualizarIncidencia').mockRejectedValue(
      new ErrorApi(422, 'fecha_resolucion_invalida', 'La fecha de resolución no puede ser anterior a la fecha de registro'),
    )
    const usuario = userEvent.setup()
    renderizarEnRuta(<DetalleIncidencia />, { ruta: '/incidencias/5', patron: '/incidencias/:id' })

    await usuario.type(await screen.findByLabelText('Fecha de resolución (opcional)'), '2020-01-01T08:00')
    await usuario.click(screen.getByRole('button', { name: 'Marcar como resuelta' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('no puede ser anterior')
    expect(api.actualizarIncidencia).toHaveBeenCalledWith(5, {
      estado: 'resuelta',
      fecha_resolucion: expect.stringMatching(/^2020-01-01T/),
    })
  })
})

describe('CP-FE-08 panel de indicadores (RF10)', () => {
  it('muestra las cifras y los porcentajes de cada barra', async () => {
    iniciarSesionComo(USUARIO)
    vi.spyOn(api, 'indicadores').mockResolvedValue({
      total: 4,
      por_estado: { pendiente: 2, en_proceso: 0, resuelta: 1, cerrada: 1 },
      por_prioridad: { baja: 0, media: 4, alta: 0, critica: 0 },
      sin_asignar: 2,
      porcentaje_resueltas: 50,
      tiempo_medio_resolucion_horas: null,
    })
    renderizarEnRuta(<Indicadores />, { ruta: '/indicadores', patron: '/indicadores' })

    const total = await screen.findByRole('heading', { name: 'Total de incidencias' })
    expect(within(total.closest('article')).getByText('4')).toBeInTheDocument()
    expect(screen.getByText('50 %')).toBeInTheDocument()
    expect(screen.getByText('Sin datos')).toBeInTheDocument()
    expect(screen.getAllByText('2 (50 %)').length).toBeGreaterThan(0)
  })
})

describe('CP-FE-12 edición sin guardar (regresión de DEF-015)', () => {
  // El creador (id 3) edita su incidencia y, sin guardar, usa otra acción del panel de gestión
  async function abrirEdicion(incidencia) {
    iniciarSesionComo({ ...USUARIO, id: 3 })
    simularDetalle(incidencia)
    const usuario = userEvent.setup()
    renderizarEnRuta(<DetalleIncidencia />, { ruta: '/incidencias/5', patron: '/incidencias/:id' })
    await usuario.click(await screen.findByRole('button', { name: 'Editar datos' }))
    const titulo = screen.getByLabelText('Título *')
    await usuario.clear(titulo)
    await usuario.type(titulo, 'Título sin guardar')
    return usuario
  }

  it('asignar un responsable no cierra la edición ni borra lo escrito', async () => {
    const asignar = vi.spyOn(api, 'asignarResponsable').mockResolvedValue({ ...INCIDENCIA, responsable_id: 2 })
    const usuario = await abrirEdicion()

    await usuario.selectOptions(screen.getByLabelText('Asignar a'), '2')

    expect(asignar).toHaveBeenCalledWith(5, 2)
    expect(await screen.findByText('Responsable actualizado')).toBeInTheDocument()
    expect(screen.getByLabelText('Título *')).toHaveValue('Título sin guardar')
    expect(screen.getByRole('button', { name: 'Guardar cambios' })).toBeInTheDocument()
  })

  it('cambiar el estado no cierra la edición ni borra lo escrito', async () => {
    vi.spyOn(api, 'actualizarIncidencia').mockResolvedValue({ ...INCIDENCIA, estado: 'en_proceso' })
    const usuario = await abrirEdicion()

    await usuario.click(screen.getByRole('button', { name: 'Iniciar atención' }))

    expect(await screen.findByText('Estado cambiado a "En proceso"')).toBeInTheDocument()
    expect(api.actualizarIncidencia).toHaveBeenCalledWith(5, { estado: 'en_proceso' })
    expect(screen.getByLabelText('Título *')).toHaveValue('Título sin guardar')
  })

  it('cerrar mientras se edita pide confirmación; si se cancela no cierra y conserva el texto', async () => {
    const actualizar = vi.spyOn(api, 'actualizarIncidencia')
    const confirmar = vi.spyOn(window, 'confirm').mockReturnValue(false)
    const usuario = await abrirEdicion({ ...INCIDENCIA, estado: 'resuelta' })

    await usuario.click(screen.getByRole('button', { name: 'Cerrar incidencia' }))

    expect(confirmar).toHaveBeenCalledWith(expect.stringMatching(/cambios sin guardar/))
    expect(actualizar).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Título *')).toHaveValue('Título sin guardar')
  })

  it('cerrar mientras se edita y confirmar cierra la incidencia y termina la edición', async () => {
    const resuelta = { ...INCIDENCIA, estado: 'resuelta' }
    const actualizar = vi.spyOn(api, 'actualizarIncidencia').mockResolvedValue({ ...resuelta, estado: 'cerrada' })
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    const usuario = await abrirEdicion(resuelta)
    api.obtenerIncidencia.mockResolvedValue({ ...resuelta, estado: 'cerrada' })

    await usuario.click(screen.getByRole('button', { name: 'Cerrar incidencia' }))

    expect(actualizar).toHaveBeenCalledWith(5, { estado: 'cerrada' })
    expect(await screen.findByText('Estado cambiado a "Cerrada"')).toBeInTheDocument()
    expect(await screen.findByRole('button', { name: 'Reabrir incidencia' })).toBeInTheDocument()
    expect(screen.queryByLabelText('Título *')).not.toBeInTheDocument()
  })

  it('guardar sigue terminando la edición', async () => {
    const actualizar = vi.spyOn(api, 'actualizarIncidencia').mockResolvedValue(INCIDENCIA)
    const usuario = await abrirEdicion()

    await usuario.click(screen.getByRole('button', { name: 'Guardar cambios' }))

    expect(actualizar).toHaveBeenCalledWith(5, expect.objectContaining({ titulo: 'Título sin guardar' }))
    expect(await screen.findByText('Cambios guardados')).toBeInTheDocument()
    expect(screen.queryByLabelText('Título *')).not.toBeInTheDocument()
  })
})
