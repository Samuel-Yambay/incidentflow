/**
 * Formulario de incidencia (crear y editar). Valida en el navegador las reglas 1 y 2 antes
 * de enviar y además muestra los errores que devuelva el servidor.
 */
import { useState } from 'react'

import { DESCRIPCION_MAX, PRIORIDADES, TITULO_MAX, validarIncidencia } from '../utilidades/dominio'
import { Alerta, Campo } from './comunes'

const VACIO = { titulo: '', descripcion: '', prioridad: '', responsable_id: '' }

export default function FormularioIncidencia({
  inicial = VACIO,
  usuarios = [],
  conResponsable = false,
  textoBoton = 'Guardar',
  alEnviar,
  alCancelar,
}) {
  const [datos, setDatos] = useState({ ...VACIO, ...inicial })
  const [errores, setErrores] = useState({})
  const [errorServidor, setErrorServidor] = useState('')
  const [enviando, setEnviando] = useState(false)

  function cambiar(evento) {
    const { name, value } = evento.target
    setDatos((previos) => ({ ...previos, [name]: value }))
    setErrores((previos) => ({ ...previos, [name]: undefined }))
  }

  async function enviar(evento) {
    evento.preventDefault()
    setErrorServidor('')
    const encontrados = validarIncidencia(datos)
    setErrores(encontrados)
    if (Object.keys(encontrados).length > 0) {
      // Lleva el foco al primer campo con error (accesibilidad y usabilidad)
      document.getElementById(`incidencia-${Object.keys(encontrados)[0]}`)?.focus()
      return
    }
    setEnviando(true)
    try {
      await alEnviar({
        titulo: datos.titulo.trim(),
        descripcion: datos.descripcion.trim(),
        prioridad: datos.prioridad,
        ...(conResponsable && datos.responsable_id
          ? { responsable_id: Number(datos.responsable_id) }
          : {}),
      })
    } catch (error) {
      setErrorServidor(error.message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form className="formulario" onSubmit={enviar} noValidate aria-label="Formulario de incidencia">
      <Alerta>{errorServidor}</Alerta>
      <Campo
        id="incidencia-titulo"
        etiqueta="Título *"
        error={errores.titulo}
        ayuda={`${datos.titulo.trim().length} de ${TITULO_MAX} caracteres`}
      >
        {(props) => (
          <input {...props} name="titulo" value={datos.titulo} onChange={cambiar} autoComplete="off" />
        )}
      </Campo>
      <Campo
        id="incidencia-descripcion"
        etiqueta="Descripción"
        error={errores.descripcion}
        ayuda={`Opcional, hasta ${DESCRIPCION_MAX} caracteres`}
      >
        {(props) => (
          <textarea {...props} name="descripcion" rows={5} value={datos.descripcion} onChange={cambiar} />
        )}
      </Campo>
      <Campo id="incidencia-prioridad" etiqueta="Prioridad *" error={errores.prioridad}>
        {(props) => (
          <select {...props} name="prioridad" value={datos.prioridad} onChange={cambiar}>
            <option value="">Seleccione...</option>
            {PRIORIDADES.map((p) => (
              <option key={p.valor} value={p.valor}>
                {p.etiqueta}
              </option>
            ))}
          </select>
        )}
      </Campo>
      {conResponsable && (
        <Campo id="incidencia-responsable_id" etiqueta="Responsable">
          {(props) => (
            <select {...props} name="responsable_id" value={datos.responsable_id} onChange={cambiar}>
              <option value="">Sin asignar</option>
              {usuarios.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.nombre}
                </option>
              ))}
            </select>
          )}
        </Campo>
      )}
      <div className="acciones">
        <button type="submit" disabled={enviando}>
          {enviando ? 'Guardando...' : textoBoton}
        </button>
        {alCancelar && (
          <button type="button" className="secundario" onClick={alCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}
