/** Componentes pequeños reutilizables. */
import { etiquetaEstado, etiquetaPrioridad } from '../utilidades/dominio'

/** Mensaje accesible: los lectores de pantalla anuncian los errores (role="alert"). */
export function Alerta({ tipo = 'error', children }) {
  if (!children) return null
  return (
    <div className={`alerta alerta-${tipo}`} role={tipo === 'error' ? 'alert' : 'status'}>
      {children}
    </div>
  )
}

/** Campo de formulario con etiqueta asociada y mensaje de error enlazado (aria-describedby). */
export function Campo({ id, etiqueta, error, ayuda, children }) {
  const idError = `${id}-error`
  const idAyuda = `${id}-ayuda`
  const describe = [error ? idError : null, ayuda ? idAyuda : null].filter(Boolean).join(' ')
  return (
    <div className="campo">
      <label htmlFor={id}>{etiqueta}</label>
      {children({ id, 'aria-invalid': Boolean(error), 'aria-describedby': describe || undefined })}
      {ayuda && (
        <small id={idAyuda} className="ayuda">
          {ayuda}
        </small>
      )}
      {error && (
        <small id={idError} className="error-campo">
          {error}
        </small>
      )}
    </div>
  )
}

/**
 * Contenedor de tabla con desplazamiento horizontal (pantallas angostas).
 * DEF-011: tabIndex=0 permite enfocarlo y desplazarlo con las flechas del teclado, y
 * role="region" con un nombre le dice al lector de pantalla qué contiene (WCAG 2.1.1).
 */
export function ContenedorTabla({ etiqueta, children }) {
  return (
    <div className="tabla-contenedor" role="region" aria-label={etiqueta} tabIndex={0}>
      {children}
    </div>
  )
}

export function InsigniaEstado({ estado }) {
  return <span className={`insignia estado-${estado}`}>{etiquetaEstado(estado)}</span>
}

export function InsigniaPrioridad({ prioridad }) {
  return <span className={`insignia prioridad-${prioridad}`}>{etiquetaPrioridad(prioridad)}</span>
}

export function Cargando({ texto = 'Cargando...' }) {
  return (
    <p className="cargando" role="status">
      {texto}
    </p>
  )
}

export function Paginacion({ pagina, tamano, total, alCambiar }) {
  const paginas = Math.max(1, Math.ceil(total / tamano))
  return (
    <nav className="paginacion" aria-label="Paginación">
      <button type="button" onClick={() => alCambiar(pagina - 1)} disabled={pagina <= 1}>
        Anterior
      </button>
      <span>
        Página {pagina} de {paginas} ({total} en total)
      </span>
      <button type="button" onClick={() => alCambiar(pagina + 1)} disabled={pagina >= paginas}>
        Siguiente
      </button>
    </nav>
  )
}
