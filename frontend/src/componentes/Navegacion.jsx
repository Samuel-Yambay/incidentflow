import { NavLink, Outlet, useNavigate } from 'react-router-dom'

import { useSesion } from '../contexto/SesionContexto'

/** Estructura común de las páginas con sesión: barra superior y contenido. */
export default function Navegacion() {
  const { usuario, cerrarSesion } = useSesion()
  const navegar = useNavigate()

  async function salir() {
    await cerrarSesion().catch(() => {}) // aunque falle la red, la sesión local se borra
    navegar('/login', { replace: true })
  }

  return (
    <>
      <a className="saltar" href="#contenido">
        Saltar al contenido
      </a>
      <header className="barra">
        <span className="marca">IncidentFlow</span>
        <nav aria-label="Principal">
          <NavLink to="/incidencias" end>
            Incidencias
          </NavLink>
          <NavLink to="/incidencias/nueva">Nueva incidencia</NavLink>
          <NavLink to="/indicadores">Indicadores</NavLink>
        </nav>
        <div className="usuario">
          <span>
            {usuario?.nombre} <small>({usuario?.rol === 'admin' ? 'Administrador' : 'Usuario'})</small>
          </span>
          <button type="button" className="secundario" onClick={salir}>
            Cerrar sesión
          </button>
        </div>
      </header>
      <main id="contenido" className="contenido">
        <Outlet />
      </main>
    </>
  )
}
