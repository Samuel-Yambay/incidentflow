// Ayudas para renderizar páginas con enrutador y sesión en las pruebas.
import { render } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'

import { ProveedorSesion } from '../contexto/SesionContexto'

export const USUARIO = { id: 2, nombre: 'Ana', email: 'ana@example.com', rol: 'usuario' }
export const ADMIN = { id: 1, nombre: 'Admin', email: 'admin@example.com', rol: 'admin' }

export function iniciarSesionComo(usuario) {
  sessionStorage.setItem('incidentflow.sesion', JSON.stringify({ token: 'token-prueba', usuario }))
}

/** Renderiza `elemento` en la ruta `patron`, entrando por `ruta`. */
export function renderizarEnRuta(elemento, { ruta = '/', patron = '/', extras = [] } = {}) {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <ProveedorSesion>
        <Routes>
          <Route path={patron} element={elemento} />
          {extras.map(([camino, contenido]) => (
            <Route key={camino} path={camino} element={contenido} />
          ))}
        </Routes>
      </ProveedorSesion>
    </MemoryRouter>,
  )
}
