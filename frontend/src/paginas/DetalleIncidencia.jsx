/**
 * Detalle de una incidencia: datos, cambio de estado (RF07), edición (RF05),
 * asignación (RF06), eliminación solo para administradores (RN6) e historial (RF09).
 */
import { useMemo, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'

import { api } from '../api/cliente'
import FormularioIncidencia from '../componentes/FormularioIncidencia'
import { Alerta, Cargando, ContenedorTabla, InsigniaEstado, InsigniaPrioridad } from '../componentes/comunes'
import { useSesion } from '../contexto/SesionContexto'
import {
  ACCIONES_ESTADO,
  etiquetaCampo,
  etiquetaEstado,
  etiquetaPrioridad,
  formatearFecha,
  localAIso,
  puedeModificar,
} from '../utilidades/dominio'
import { useDatos } from '../utilidades/useDatos'

function valorLegible(campo, valor, nombres) {
  if (valor === null || valor === undefined) return 'Sin valor'
  if (campo === 'estado') return etiquetaEstado(valor)
  if (campo === 'prioridad') return etiquetaPrioridad(valor)
  if (campo === 'responsable_id') return nombres[valor] ?? `#${valor}`
  if (campo === 'fecha_resolucion') return formatearFecha(valor)
  return valor
}

export default function DetalleIncidencia() {
  const { id } = useParams()
  const ubicacion = useLocation()
  const navegar = useNavigate()
  const { usuario, esAdmin } = useSesion()

  const incidencia = useDatos(() => api.obtenerIncidencia(id), id)
  const historial = useDatos(() => api.historial(id), id)
  const usuarios = useDatos(() => api.listarUsuarios(), 'usuarios')
  const nombres = useMemo(
    () => Object.fromEntries((usuarios.datos ?? []).map((u) => [String(u.id), u.nombre])),
    [usuarios.datos],
  )

  const [editando, setEditando] = useState(false)
  const [fechaResolucion, setFechaResolucion] = useState('')
  const [mensaje, setMensaje] = useState(ubicacion.state?.mensaje ?? '')
  const [error, setError] = useState('')
  const [ocupado, setOcupado] = useState(false)

  if (incidencia.cargando && !incidencia.datos) return <Cargando />
  if (incidencia.error?.estado === 404) {
    return (
      <section>
        <h1>Incidencia no encontrada</h1>
        <p>La incidencia N.º {id} no existe o fue eliminada.</p>
        <Link to="/incidencias">Volver al listado</Link>
      </section>
    )
  }
  if (incidencia.error) return <Alerta>{incidencia.error.message}</Alerta>

  const inc = incidencia.datos
  const permitido = puedeModificar(usuario, inc)
  const cerrada = inc.estado === 'cerrada'

  // terminaEdicion: solo guardar (o cerrar la incidencia) termina la edición. Asignar o cambiar
  // el estado no debe desmontar el formulario, porque con él se perdería lo escrito (DEF-015).
  async function ejecutar(accion, textoExito, { terminaEdicion = false } = {}) {
    setError('')
    setMensaje('')
    setOcupado(true)
    try {
      await accion()
      setMensaje(textoExito)
      if (terminaEdicion) setEditando(false)
      setFechaResolucion('')
      incidencia.recargar()
      historial.recargar()
    } catch (fallo) {
      setError(fallo.message)
    } finally {
      setOcupado(false)
    }
  }

  function cambiarEstado(destino) {
    // Una incidencia cerrada no admite cambios (RN3): cerrar con la edición abierta la descarta,
    // así que se avisa antes en lugar de perder el texto en silencio (DEF-015).
    const cierraConEdicion = destino === 'cerrada' && editando
    if (
      cierraConEdicion &&
      !window.confirm('Tiene cambios sin guardar en los datos. Si cierra la incidencia se descartarán. ¿Desea cerrarla?')
    )
      return
    const cambios = { estado: destino }
    if (destino === 'resuelta' && fechaResolucion) cambios.fecha_resolucion = localAIso(fechaResolucion)
    return ejecutar(
      () => api.actualizarIncidencia(inc.id, cambios),
      `Estado cambiado a "${etiquetaEstado(destino)}"`,
      { terminaEdicion: cierraConEdicion },
    )
  }

  async function eliminar() {
    if (!window.confirm(`¿Eliminar definitivamente la incidencia N.º ${inc.id}? Esta acción no se puede deshacer.`))
      return
    setError('')
    try {
      await api.eliminarIncidencia(inc.id)
      navegar('/incidencias', { state: { mensaje: `Incidencia N.º ${inc.id} eliminada` } })
    } catch (fallo) {
      setError(fallo.message)
    }
  }

  return (
    <section>
      <p>
        <Link to="/incidencias">← Volver al listado</Link>
      </p>
      <div className="encabezado">
        <h1>
          N.º {inc.id}: {inc.titulo}
        </h1>
        <div className="insignias">
          <InsigniaPrioridad prioridad={inc.prioridad} />
          <InsigniaEstado estado={inc.estado} />
        </div>
      </div>

      <Alerta tipo="exito">{mensaje}</Alerta>
      <Alerta>{error}</Alerta>
      {!permitido && (
        <Alerta tipo="info">
          Solo el creador, el responsable o un administrador pueden modificar esta incidencia.
        </Alerta>
      )}
      {permitido && cerrada && (
        <Alerta tipo="info">La incidencia está cerrada. Para modificarla primero debe reabrirla.</Alerta>
      )}

      <div className="rejilla">
        <article className="panel">
          <h2>Datos</h2>
          {editando ? (
            <FormularioIncidencia
              inicial={{ titulo: inc.titulo, descripcion: inc.descripcion, prioridad: inc.prioridad }}
              textoBoton="Guardar cambios"
              alEnviar={(datos) =>
                ejecutar(() => api.actualizarIncidencia(inc.id, datos), 'Cambios guardados', {
                  terminaEdicion: true,
                })
              }
              alCancelar={() => setEditando(false)}
            />
          ) : (
            <>
              <dl className="datos">
                <dt>Descripción</dt>
                <dd className="texto-largo">{inc.descripcion || 'Sin descripción'}</dd>
                <dt>Registrada por</dt>
                <dd>{nombres[inc.creador_id] ?? `#${inc.creador_id}`}</dd>
                <dt>Responsable</dt>
                <dd>{inc.responsable_id ? nombres[inc.responsable_id] ?? `#${inc.responsable_id}` : 'Sin asignar'}</dd>
                <dt>Fecha de registro</dt>
                <dd>{formatearFecha(inc.fecha_registro)}</dd>
                <dt>Fecha de resolución</dt>
                <dd>{formatearFecha(inc.fecha_resolucion)}</dd>
              </dl>
              {permitido && !cerrada && (
                <button type="button" className="secundario" onClick={() => setEditando(true)}>
                  Editar datos
                </button>
              )}
            </>
          )}
        </article>

        {permitido && (
          <article className="panel">
            <h2>Gestión</h2>
            <h3>Estado</h3>
            {inc.estado === 'en_proceso' && (
              <div className="campo">
                <label htmlFor="fecha-resolucion">Fecha de resolución (opcional)</label>
                <input
                  id="fecha-resolucion"
                  type="datetime-local"
                  value={fechaResolucion}
                  onChange={(e) => setFechaResolucion(e.target.value)}
                  aria-describedby="fecha-resolucion-ayuda"
                />
                <small id="fecha-resolucion-ayuda" className="ayuda">
                  Si la deja vacía se usa la fecha actual. No puede ser anterior al registro.
                </small>
              </div>
            )}
            <div className="acciones">
              {ACCIONES_ESTADO[inc.estado].map((accion) => (
                <button key={accion.destino} type="button" disabled={ocupado} onClick={() => cambiarEstado(accion.destino)}>
                  {accion.texto}
                </button>
              ))}
              {cerrada && (
                <button
                  type="button"
                  disabled={ocupado}
                  onClick={() => ejecutar(() => api.reabrirIncidencia(inc.id), 'Incidencia reabierta')}
                >
                  Reabrir incidencia
                </button>
              )}
            </div>

            {!cerrada && (
              <>
                <h3>Responsable</h3>
                <div className="campo">
                  <label htmlFor="asignar-responsable">Asignar a</label>
                  <select
                    id="asignar-responsable"
                    value={inc.responsable_id ?? ''}
                    disabled={ocupado}
                    onChange={(e) =>
                      ejecutar(
                        () => api.asignarResponsable(inc.id, e.target.value ? Number(e.target.value) : null),
                        'Responsable actualizado',
                      )
                    }
                  >
                    <option value="">Sin asignar</option>
                    {(usuarios.datos ?? []).map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.nombre}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}

            {esAdmin && (
              <>
                <h3>Zona de administración</h3>
                <button type="button" className="peligro" onClick={eliminar}>
                  Eliminar incidencia
                </button>
              </>
            )}
          </article>
        )}
      </div>

      <article className="panel">
        <h2>Historial de cambios</h2>
        {historial.cargando && <Cargando />}
        {historial.datos && (
          <ContenedorTabla etiqueta="Historial de cambios">
            <table>
              <thead>
                <tr>
                  <th scope="col">Fecha</th>
                  <th scope="col">Usuario</th>
                  <th scope="col">Campo</th>
                  <th scope="col">Antes</th>
                  <th scope="col">Después</th>
                </tr>
              </thead>
              <tbody>
                {historial.datos.map((h) => (
                  <tr key={h.id}>
                    <td>{formatearFecha(h.fecha)}</td>
                    <td>{h.usuario_nombre}</td>
                    <td>{etiquetaCampo(h.campo)}</td>
                    <td>{h.campo === 'creacion' ? '' : valorLegible(h.campo, h.valor_anterior, nombres)}</td>
                    <td>{valorLegible(h.campo, h.valor_nuevo, nombres)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ContenedorTabla>
        )}
      </article>
    </section>
  )
}
