/**
 * Estado de la sesión del usuario (RF02).
 *
 * El token se guarda en sessionStorage: dura mientras la pestaña esté abierta y se borra
 * al cerrarla, lo que reduce el riesgo en equipos compartidos del área de soporte.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

import { api, configurarCliente } from '../api/cliente'

const CLAVE_ALMACEN = 'incidentflow.sesion'
const SesionContexto = createContext(null)

function leerSesionGuardada() {
  try {
    return JSON.parse(sessionStorage.getItem(CLAVE_ALMACEN)) ?? null
  } catch {
    return null
  }
}

// Se configura al cargar el módulo y no en un useEffect: React ejecuta los efectos de los
// hijos antes que los del padre, y la primera petición de una página saldría sin token.
let manejarExpiracion = () => {}
configurarCliente({
  token: () => leerSesionGuardada()?.token ?? null,
  sesionExpirada: () => manejarExpiracion(),
})

export function ProveedorSesion({ children }) {
  const [sesion, setSesion] = useState(leerSesionGuardada)
  const [aviso, setAviso] = useState('')

  const guardar = useCallback((nueva) => {
    if (nueva) sessionStorage.setItem(CLAVE_ALMACEN, JSON.stringify(nueva))
    else sessionStorage.removeItem(CLAVE_ALMACEN)
    setSesion(nueva)
  }, [])

  // Cuando el servidor responde 401 se borra la sesión y se avisa al usuario
  useEffect(() => {
    manejarExpiracion = () => {
      guardar(null)
      setAviso('Su sesión expiró o fue cerrada. Inicie sesión nuevamente.')
    }
  }, [guardar])

  const iniciarSesion = useCallback(
    async (email, clave) => {
      const respuesta = await api.iniciarSesion(email, clave)
      setAviso('')
      guardar({ token: respuesta.token_acceso, usuario: respuesta.usuario })
      return respuesta.usuario
    },
    [guardar],
  )

  const cerrarSesion = useCallback(async () => {
    try {
      await api.cerrarSesion() // revoca el token en el servidor
    } finally {
      guardar(null)
    }
  }, [guardar])

  const valor = useMemo(
    () => ({
      usuario: sesion?.usuario ?? null,
      autenticado: Boolean(sesion?.token),
      esAdmin: sesion?.usuario?.rol === 'admin',
      aviso,
      limpiarAviso: () => setAviso(''),
      iniciarSesion,
      cerrarSesion,
    }),
    [sesion, aviso, iniciarSesion, cerrarSesion],
  )

  return <SesionContexto.Provider value={valor}>{children}</SesionContexto.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSesion() {
  const contexto = useContext(SesionContexto)
  if (!contexto) throw new Error('useSesion debe usarse dentro de ProveedorSesion')
  return contexto
}
