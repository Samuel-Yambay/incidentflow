/** Más pruebas de páginas: listado con filtros, registro, nueva incidencia y navegación. */
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes, useLocation } from 'react-router-dom'

import { ErrorApi, api } from '../api/cliente'
import Navegacion from '../componentes/Navegacion'
import { ADMIN, USUARIO, iniciarSesionComo, renderizarEnRuta } from '../pruebas/utilidades'
import { Registro } from './Acceso'
import ListaIncidencias from './ListaIncidencias'
import NuevaIncidencia from './NuevaIncidencia'

function MostrarUrl() {
  const ubicacion = useLocation()
  return <output aria-label="url">{ubicacion.pathname + ubicacion.search}</output>
}

const PAGINA = {
  items: [
    {
      id: 1,
      titulo: 'Impresora sin tóner',
      prioridad: 'alta',
      estado: 'pendiente',
      fecha_registro: '2026-12-28T10:00:00Z',
      responsable_id: 2,
    },
  ],
  total: 25,
  pagina: 1,
  tamano: 10,
}

describe('CP-FE-09 listado, búsqueda y filtros (RF04, RF08)', () => {
  beforeEach(() => {
    iniciarSesionComo(USUARIO)
    vi.spyOn(api, 'listarUsuarios').mockResolvedValue([ADMIN, USUARIO])
  })

  it('muestra las incidencias con el nombre del responsable y la paginación', async () => {
    vi.spyOn(api, 'listarIncidencias').mockResolvedValue(PAGINA)
    renderizarEnRuta(<ListaIncidencias />, { ruta: '/incidencias', patron: '/incidencias' })

    expect(await screen.findByRole('link', { name: 'Impresora sin tóner' })).toHaveAttribute(
      'href',
      '/incidencias/1',
    )
    expect(await screen.findByRole('cell', { name: 'Ana' })).toBeInTheDocument()
    expect(screen.getByText('Página 1 de 3 (25 en total)')).toBeInTheDocument()
  })

  it('regresión DEF-011: la tabla del listado se puede enfocar y desplazar con el teclado', async () => {
    vi.spyOn(api, 'listarIncidencias').mockResolvedValue(PAGINA)
    renderizarEnRuta(<ListaIncidencias />, { ruta: '/incidencias', patron: '/incidencias' })

    const region = await screen.findByRole('region', { name: 'Listado de incidencias' })
    expect(region).toHaveAttribute('tabindex', '0')
  })

  it('al elegir un filtro consulta la API con él y lo guarda en la URL', async () => {
    const listar = vi.spyOn(api, 'listarIncidencias').mockResolvedValue(PAGINA)
    const usuario = userEvent.setup()
    renderizarEnRuta(
      <>
        <ListaIncidencias />
        <MostrarUrl />
      </>,
      { ruta: '/incidencias?pagina=2', patron: '/incidencias' },
    )
    await screen.findByText('Impresora sin tóner')

    await usuario.selectOptions(screen.getByLabelText('Estado'), 'en_proceso')

    await waitFor(() =>
      expect(listar).toHaveBeenLastCalledWith(
        expect.objectContaining({ estado: 'en_proceso', pagina: 1, tamano: 10 }),
      ),
    )
    // Al filtrar se vuelve a la página 1
    expect(screen.getByLabelText('url')).toHaveTextContent('/incidencias?estado=en_proceso')
  })

  it('sin resultados lo informa', async () => {
    vi.spyOn(api, 'listarIncidencias').mockResolvedValue({ items: [], total: 0, pagina: 1, tamano: 10 })
    renderizarEnRuta(<ListaIncidencias />, { ruta: '/incidencias', patron: '/incidencias' })

    expect(await screen.findByText('No hay incidencias que coincidan con los filtros.')).toBeInTheDocument()
  })

  it('si el servidor no responde muestra el mensaje de conexión', async () => {
    vi.spyOn(api, 'listarIncidencias').mockRejectedValue(
      new ErrorApi(0, 'sin_conexion', 'No se pudo conectar con el servidor. Intente nuevamente.'),
    )
    renderizarEnRuta(<ListaIncidencias />, { ruta: '/incidencias', patron: '/incidencias' })

    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo conectar')
  })
})

describe('CP-FE-10 registro de usuario y nueva incidencia (RF01, RF03)', () => {
  it('registro inválido muestra errores sin llamar al servidor', async () => {
    const registrar = vi.spyOn(api, 'registrar')
    const usuario = userEvent.setup()
    renderizarEnRuta(<Registro />, { ruta: '/registro', patron: '/registro' })

    await usuario.type(screen.getByLabelText('Email'), 'sin-arroba')
    await usuario.type(screen.getByLabelText('Contraseña'), 'corta')
    await usuario.click(screen.getByRole('button', { name: 'Crear cuenta' }))

    expect(screen.getByText('El nombre es obligatorio')).toBeInTheDocument()
    expect(screen.getByText('Ingrese un email válido')).toBeInTheDocument()
    expect(screen.getByText(/al menos 8 caracteres/)).toBeInTheDocument()
    expect(registrar).not.toHaveBeenCalled()
  })

  async function llenarRegistro(usuario) {
    await usuario.type(screen.getByLabelText('Nombre completo'), 'Ana')
    await usuario.type(screen.getByLabelText('Email'), 'ana@example.com')
    await usuario.type(screen.getByLabelText('Contraseña'), 'ClaveSegura1')
    await usuario.type(screen.getByLabelText('Repita la contraseña'), 'ClaveSegura1')
    await usuario.click(screen.getByRole('button', { name: 'Crear cuenta' }))
  }

  it('email duplicado muestra el mensaje del servidor', async () => {
    vi.spyOn(api, 'registrar').mockRejectedValue(
      new ErrorApi(409, 'email_duplicado', 'Ya existe un usuario registrado con ese email'),
    )
    const usuario = userEvent.setup()
    renderizarEnRuta(<Registro />, { ruta: '/registro', patron: '/registro' })

    await llenarRegistro(usuario)

    expect(await screen.findByRole('alert')).toHaveTextContent('Ya existe un usuario')
  })

  it('registro correcto lleva al login', async () => {
    vi.spyOn(api, 'registrar').mockResolvedValue({ id: 4 })
    const usuario = userEvent.setup()
    renderizarEnRuta(<Registro />, {
      ruta: '/registro',
      patron: '/registro',
      extras: [['/login', <p key="l">Pantalla de login</p>]],
    })

    await llenarRegistro(usuario)

    expect(await screen.findByText('Pantalla de login')).toBeInTheDocument()
  })

  it('crear incidencia lleva a su detalle', async () => {
    iniciarSesionComo(USUARIO)
    vi.spyOn(api, 'listarUsuarios').mockResolvedValue([USUARIO])
    const crear = vi.spyOn(api, 'crearIncidencia').mockResolvedValue({ id: 42 })
    const usuario = userEvent.setup()
    renderizarEnRuta(<NuevaIncidencia />, {
      ruta: '/incidencias/nueva',
      patron: '/incidencias/nueva',
      extras: [['/incidencias/:id', <p key="d">Detalle</p>]],
    })

    await usuario.type(screen.getByLabelText('Título *'), 'Sin VPN')
    await usuario.selectOptions(screen.getByLabelText('Prioridad *'), 'alta')
    await usuario.click(screen.getByRole('button', { name: 'Registrar incidencia' }))

    expect(await screen.findByText('Detalle')).toBeInTheDocument()
    expect(crear).toHaveBeenCalledWith({ titulo: 'Sin VPN', descripcion: '', prioridad: 'alta' })
  })
})

describe('CP-FE-06 cierre de sesión desde la barra de navegación (RF02)', () => {
  it('cerrar sesión revoca el token, borra la sesión y vuelve al login', async () => {
    iniciarSesionComo(ADMIN)
    const cerrar = vi.spyOn(api, 'cerrarSesion').mockResolvedValue(null)
    const usuario = userEvent.setup()
    renderizarEnRuta(
      <Routes>
        <Route element={<Navegacion />}>
          <Route path="/incidencias" element={<p>Contenido</p>} />
        </Route>
      </Routes>,
      {
        ruta: '/incidencias',
        patron: '/*',
        extras: [['/login', <p key="l">Pantalla de login</p>]],
      },
    )

    expect(screen.getByText('(Administrador)')).toBeInTheDocument()
    await usuario.click(screen.getByRole('button', { name: 'Cerrar sesión' }))

    expect(await screen.findByText('Pantalla de login')).toBeInTheDocument()
    expect(cerrar).toHaveBeenCalledOnce()
    expect(sessionStorage.getItem('incidentflow.sesion')).toBeNull()
  })
})
