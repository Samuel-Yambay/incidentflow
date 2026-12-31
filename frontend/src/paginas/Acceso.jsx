/** Páginas públicas: inicio de sesión (RF02) y registro de usuarios (RF01). */
import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'

import { api } from '../api/cliente'
import { Alerta, Campo } from '../componentes/comunes'
import { useSesion } from '../contexto/SesionContexto'
import { CLAVE_MIN, validarRegistro } from '../utilidades/dominio'

export function Login() {
  const { autenticado, iniciarSesion, aviso, limpiarAviso } = useSesion()
  const navegar = useNavigate()
  const ubicacion = useLocation()
  const [email, setEmail] = useState('')
  const [clave, setClave] = useState('')
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)
  // DEF-010: destino único tras el login. Al guardar la sesión, este componente se vuelve a
  // dibujar ya autenticado; si la redirección de abajo fuera a otro sitio, competiría con
  // navegar(destino) y el usuario a veces no volvería a la página protegida que pidió.
  const destino = ubicacion.state?.desde ?? '/incidencias'

  if (autenticado) return <Navigate to={destino} replace />

  async function enviar(evento) {
    evento.preventDefault()
    setError('')
    if (!email.trim() || !clave) {
      setError('Ingrese su email y su contraseña')
      return
    }
    setEnviando(true)
    try {
      await iniciarSesion(email.trim(), clave)
      limpiarAviso()
      navegar(destino, { replace: true })
    } catch (fallo) {
      setError(fallo.message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <main className="tarjeta-acceso">
      <h1>IncidentFlow</h1>
      <p className="subtitulo">Gestión de incidencias tecnológicas</p>
      <Alerta tipo="info">{aviso}</Alerta>
      {/* DEF-004: el aviso de cuenta creada se oculta si después hay un error de acceso */}
      {ubicacion.state?.registrado && !error && (
        <Alerta tipo="exito">Cuenta creada. Ya puede iniciar sesión.</Alerta>
      )}
      <form className="formulario" onSubmit={enviar} noValidate aria-label="Iniciar sesión">
        <Alerta>{error}</Alerta>
        <Campo id="login-email" etiqueta="Email">
          {(props) => (
            <input
              {...props}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
            />
          )}
        </Campo>
        <Campo id="login-clave" etiqueta="Contraseña">
          {(props) => (
            <input
              {...props}
              type="password"
              value={clave}
              onChange={(e) => setClave(e.target.value)}
              autoComplete="current-password"
            />
          )}
        </Campo>
        <button type="submit" disabled={enviando}>
          {enviando ? 'Ingresando...' : 'Iniciar sesión'}
        </button>
      </form>
      <p>
        ¿No tiene cuenta? <Link to="/registro">Regístrese</Link>
      </p>
    </main>
  )
}

export function Registro() {
  const { autenticado } = useSesion()
  const navegar = useNavigate()
  const [datos, setDatos] = useState({ nombre: '', email: '', clave: '', confirmacion: '' })
  const [errores, setErrores] = useState({})
  const [errorServidor, setErrorServidor] = useState('')
  const [enviando, setEnviando] = useState(false)

  if (autenticado) return <Navigate to="/incidencias" replace />

  function cambiar(evento) {
    const { name, value } = evento.target
    setDatos((previos) => ({ ...previos, [name]: value }))
    setErrores((previos) => ({ ...previos, [name]: undefined }))
  }

  async function enviar(evento) {
    evento.preventDefault()
    setErrorServidor('')
    const encontrados = validarRegistro(datos)
    setErrores(encontrados)
    if (Object.keys(encontrados).length > 0) return
    setEnviando(true)
    try {
      await api.registrar({
        nombre: datos.nombre.trim(),
        email: datos.email.trim(),
        clave: datos.clave,
      })
      navegar('/login', { replace: true, state: { registrado: true } })
    } catch (fallo) {
      setErrorServidor(fallo.message)
    } finally {
      setEnviando(false)
    }
  }

  const campos = [
    { nombre: 'nombre', etiqueta: 'Nombre completo', tipo: 'text', auto: 'name' },
    { nombre: 'email', etiqueta: 'Email', tipo: 'email', auto: 'email' },
    {
      nombre: 'clave',
      etiqueta: 'Contraseña',
      tipo: 'password',
      auto: 'new-password',
      ayuda: `Mínimo ${CLAVE_MIN} caracteres`,
    },
    { nombre: 'confirmacion', etiqueta: 'Repita la contraseña', tipo: 'password', auto: 'new-password' },
  ]

  return (
    <main className="tarjeta-acceso">
      <h1>Crear cuenta</h1>
      <form className="formulario" onSubmit={enviar} noValidate aria-label="Registro de usuario">
        <Alerta>{errorServidor}</Alerta>
        {campos.map((c) => (
          <Campo key={c.nombre} id={`registro-${c.nombre}`} etiqueta={c.etiqueta} error={errores[c.nombre]} ayuda={c.ayuda}>
            {(props) => (
              <input
                {...props}
                name={c.nombre}
                type={c.tipo}
                value={datos[c.nombre]}
                onChange={cambiar}
                autoComplete={c.auto}
              />
            )}
          </Campo>
        ))}
        <button type="submit" disabled={enviando}>
          {enviando ? 'Registrando...' : 'Crear cuenta'}
        </button>
      </form>
      <p>
        ¿Ya tiene cuenta? <Link to="/login">Inicie sesión</Link>
      </p>
    </main>
  )
}
