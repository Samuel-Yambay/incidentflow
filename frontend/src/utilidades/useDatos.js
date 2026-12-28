import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Carga datos asíncronos y expone { datos, error, cargando, recargar }.
 *
 * `clave` identifica la consulta (por ejemplo el id o los filtros en texto): cuando cambia,
 * se vuelve a cargar. "cargando" no se guarda en el estado, se DERIVA comparando la clave del
 * último resultado con la clave actual; así no hay setState síncrono dentro del efecto.
 * Las respuestas que llegan tarde (de una consulta anterior) se descartan.
 */
export function useDatos(cargar, clave) {
  const [resultado, setResultado] = useState({ clave: null, datos: null, error: null })
  const [version, setVersion] = useState(0)
  const cargarActual = useRef(cargar)
  const claveActual = `${clave}#${version}`

  useEffect(() => {
    cargarActual.current = cargar
  })

  useEffect(() => {
    let vigente = true
    cargarActual
      .current()
      .then((datos) => vigente && setResultado({ clave: claveActual, datos, error: null }))
      .catch((error) => vigente && setResultado({ clave: claveActual, datos: null, error }))
    return () => {
      vigente = false
    }
  }, [claveActual])

  const recargar = useCallback(() => setVersion((v) => v + 1), [])
  const cargando = resultado.clave !== claveActual
  // Mientras recarga se conservan los datos anteriores para evitar parpadeos
  return { datos: resultado.datos, error: cargando ? null : resultado.error, cargando, recargar }
}
