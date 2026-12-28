import { Navigate, Outlet, useLocation } from 'react-router-dom'

import { useSesion } from '../contexto/SesionContexto'

/** Sin sesión redirige al login y recuerda a dónde quería ir el usuario. */
export default function RutaProtegida() {
  const { autenticado } = useSesion()
  const ubicacion = useLocation()
  if (!autenticado) return <Navigate to="/login" replace state={{ desde: ubicacion.pathname }} />
  return <Outlet />
}
