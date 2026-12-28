/** Panel de indicadores (RF10). Las barras son CSS simple; cada una lleva su valor en texto
 * para que también sea legible con lector de pantalla. */
import { api } from '../api/cliente'
import { Alerta, Cargando } from '../componentes/comunes'
import { ESTADOS, PRIORIDADES } from '../utilidades/dominio'
import { useDatos } from '../utilidades/useDatos'

function Barras({ titulo, conteos, opciones, total, prefijo }) {
  return (
    <article className="panel">
      <h2>{titulo}</h2>
      <ul className="barras">
        {opciones.map((o) => {
          const valor = conteos[o.valor] ?? 0
          const porcentaje = total ? Math.round((valor * 100) / total) : 0
          return (
            <li key={o.valor}>
              <span className="barra-etiqueta">{o.etiqueta}</span>
              <span className="barra-pista">
                <span className={`barra-relleno ${prefijo}-${o.valor}`} style={{ width: `${porcentaje}%` }} />
              </span>
              <span className="barra-valor">
                {valor} ({porcentaje} %)
              </span>
            </li>
          )
        })}
      </ul>
    </article>
  )
}

export default function Indicadores() {
  const { datos, error, cargando, recargar } = useDatos(() => api.indicadores(), 'indicadores')

  if (cargando && !datos) return <Cargando />
  if (error) return <Alerta>{error.message}</Alerta>

  const tarjetas = [
    { titulo: 'Total de incidencias', valor: datos.total },
    { titulo: 'Resueltas o cerradas', valor: `${datos.porcentaje_resueltas} %` },
    {
      titulo: 'Tiempo medio de resolución',
      valor:
        datos.tiempo_medio_resolucion_horas === null
          ? 'Sin datos'
          : `${datos.tiempo_medio_resolucion_horas} h`,
    },
    { titulo: 'Sin responsable', valor: datos.sin_asignar },
  ]

  return (
    <section>
      <div className="encabezado">
        <h1>Panel de indicadores</h1>
        <button type="button" className="secundario" onClick={recargar}>
          Actualizar
        </button>
      </div>
      <div className="tarjetas">
        {tarjetas.map((t) => (
          <article key={t.titulo} className="tarjeta">
            <h2>{t.titulo}</h2>
            <p className="cifra">{t.valor}</p>
          </article>
        ))}
      </div>
      <div className="rejilla">
        <Barras titulo="Por estado" conteos={datos.por_estado} opciones={ESTADOS} total={datos.total} prefijo="estado" />
        <Barras
          titulo="Por prioridad"
          conteos={datos.por_prioridad}
          opciones={PRIORIDADES}
          total={datos.total}
          prefijo="prioridad"
        />
      </div>
    </section>
  )
}
