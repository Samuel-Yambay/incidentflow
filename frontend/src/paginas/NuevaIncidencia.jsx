/** Registro de incidencias (RF03). */
import { useNavigate } from 'react-router-dom'

import { api } from '../api/cliente'
import FormularioIncidencia from '../componentes/FormularioIncidencia'
import { useDatos } from '../utilidades/useDatos'

export default function NuevaIncidencia() {
  const navegar = useNavigate()
  const usuarios = useDatos(() => api.listarUsuarios(), 'usuarios')

  async function crear(datos) {
    const creada = await api.crearIncidencia(datos)
    navegar(`/incidencias/${creada.id}`, {
      state: { mensaje: `Incidencia N.º ${creada.id} registrada correctamente` },
    })
  }

  return (
    <section className="estrecho">
      <h1>Nueva incidencia</h1>
      <p className="subtitulo">Los campos marcados con * son obligatorios.</p>
      <FormularioIncidencia
        usuarios={usuarios.datos ?? []}
        conResponsable
        textoBoton="Registrar incidencia"
        alEnviar={crear}
        alCancelar={() => navegar('/incidencias')}
      />
    </section>
  )
}
