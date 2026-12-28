import { Link, Navigate, Route, Routes } from 'react-router-dom'

import Navegacion from './componentes/Navegacion'
import RutaProtegida from './componentes/RutaProtegida'
import { Login, Registro } from './paginas/Acceso'
import DetalleIncidencia from './paginas/DetalleIncidencia'
import Indicadores from './paginas/Indicadores'
import ListaIncidencias from './paginas/ListaIncidencias'
import NuevaIncidencia from './paginas/NuevaIncidencia'

function PaginaNoEncontrada() {
  return (
    <section>
      <h1>Página no encontrada</h1>
      <Link to="/incidencias">Ir al listado de incidencias</Link>
    </section>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/registro" element={<Registro />} />
      <Route element={<RutaProtegida />}>
        <Route element={<Navegacion />}>
          <Route path="/" element={<Navigate to="/incidencias" replace />} />
          <Route path="/incidencias" element={<ListaIncidencias />} />
          <Route path="/incidencias/nueva" element={<NuevaIncidencia />} />
          <Route path="/incidencias/:id" element={<DetalleIncidencia />} />
          <Route path="/indicadores" element={<Indicadores />} />
          <Route path="*" element={<PaginaNoEncontrada />} />
        </Route>
      </Route>
    </Routes>
  )
}
