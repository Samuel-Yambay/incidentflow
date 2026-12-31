/** Listado con búsqueda y filtros (RF04, RF08). Los filtros viven en la URL, así se
 * pueden compartir y el botón Atrás del navegador los respeta. */
import { useMemo } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'

import { api } from '../api/cliente'
import {
  Alerta,
  Cargando,
  ContenedorTabla,
  InsigniaEstado,
  InsigniaPrioridad,
  Paginacion,
} from '../componentes/comunes'
import { ESTADOS, PRIORIDADES, formatearFecha } from '../utilidades/dominio'
import { useDatos } from '../utilidades/useDatos'

const TAMANO = 10

export default function ListaIncidencias() {
  const [parametros, setParametros] = useSearchParams()
  const ubicacion = useLocation()
  const filtros = useMemo(
    () => ({
      prioridad: parametros.get('prioridad') ?? '',
      estado: parametros.get('estado') ?? '',
      responsable_id: parametros.get('responsable_id') ?? '',
      q: parametros.get('q') ?? '',
      pagina: Number(parametros.get('pagina') ?? 1),
    }),
    [parametros],
  )

  const listado = useDatos(
    () => api.listarIncidencias({ ...filtros, tamano: TAMANO }),
    JSON.stringify(filtros),
  )
  const usuarios = useDatos(() => api.listarUsuarios(), 'usuarios')
  const nombres = useMemo(
    () => Object.fromEntries((usuarios.datos ?? []).map((u) => [u.id, u.nombre])),
    [usuarios.datos],
  )

  function cambiarFiltro(nombre, valor) {
    const nuevos = new URLSearchParams(parametros)
    if (valor) nuevos.set(nombre, valor)
    else nuevos.delete(nombre)
    if (nombre !== 'pagina') nuevos.delete('pagina') // al filtrar se vuelve a la página 1
    setParametros(nuevos)
  }

  return (
    <section>
      <div className="encabezado">
        <h1>Incidencias</h1>
        <Link className="boton" to="/incidencias/nueva">
          Nueva incidencia
        </Link>
      </div>
      <Alerta tipo="exito">{ubicacion.state?.mensaje}</Alerta>

      <form className="filtros" role="search" onSubmit={(e) => e.preventDefault()}>
        <div className="campo">
          <label htmlFor="filtro-q">Buscar en el título</label>
          <input
            id="filtro-q"
            type="search"
            defaultValue={filtros.q}
            onChange={(e) => cambiarFiltro('q', e.target.value.trim())}
          />
        </div>
        <div className="campo">
          <label htmlFor="filtro-prioridad">Prioridad</label>
          <select
            id="filtro-prioridad"
            value={filtros.prioridad}
            onChange={(e) => cambiarFiltro('prioridad', e.target.value)}
          >
            <option value="">Todas</option>
            {PRIORIDADES.map((p) => (
              <option key={p.valor} value={p.valor}>
                {p.etiqueta}
              </option>
            ))}
          </select>
        </div>
        <div className="campo">
          <label htmlFor="filtro-estado">Estado</label>
          <select
            id="filtro-estado"
            value={filtros.estado}
            onChange={(e) => cambiarFiltro('estado', e.target.value)}
          >
            <option value="">Todos</option>
            {ESTADOS.map((e) => (
              <option key={e.valor} value={e.valor}>
                {e.etiqueta}
              </option>
            ))}
          </select>
        </div>
        <div className="campo">
          <label htmlFor="filtro-responsable">Responsable</label>
          <select
            id="filtro-responsable"
            value={filtros.responsable_id}
            onChange={(e) => cambiarFiltro('responsable_id', e.target.value)}
          >
            <option value="">Todos</option>
            {(usuarios.datos ?? []).map((u) => (
              <option key={u.id} value={u.id}>
                {u.nombre}
              </option>
            ))}
          </select>
        </div>
      </form>

      {listado.cargando && <Cargando />}
      <Alerta>{listado.error?.message}</Alerta>
      {listado.datos && listado.datos.items.length === 0 && (
        <p className="vacio">No hay incidencias que coincidan con los filtros.</p>
      )}
      {listado.datos && listado.datos.items.length > 0 && (
        <>
          <ContenedorTabla etiqueta="Listado de incidencias">
            <table>
              <caption className="solo-lectores">Listado de incidencias</caption>
              <thead>
                <tr>
                  <th scope="col">N.º</th>
                  <th scope="col">Título</th>
                  <th scope="col">Prioridad</th>
                  <th scope="col">Estado</th>
                  <th scope="col">Responsable</th>
                  <th scope="col">Registro</th>
                </tr>
              </thead>
              <tbody>
                {listado.datos.items.map((inc) => (
                  <tr key={inc.id}>
                    <td>{inc.id}</td>
                    <td>
                      <Link to={`/incidencias/${inc.id}`}>{inc.titulo}</Link>
                    </td>
                    <td>
                      <InsigniaPrioridad prioridad={inc.prioridad} />
                    </td>
                    <td>
                      <InsigniaEstado estado={inc.estado} />
                    </td>
                    <td>{inc.responsable_id ? nombres[inc.responsable_id] ?? `#${inc.responsable_id}` : 'Sin asignar'}</td>
                    <td>{formatearFecha(inc.fecha_registro)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ContenedorTabla>
          <Paginacion
            pagina={listado.datos.pagina}
            tamano={listado.datos.tamano}
            total={listado.datos.total}
            alCambiar={(p) => cambiarFiltro('pagina', String(p))}
          />
        </>
      )}
    </section>
  )
}
