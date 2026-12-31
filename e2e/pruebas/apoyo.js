// Funciones comunes de las pruebas de sistema.
//
// Cada prueba crea sus propios usuarios con un email único (@example.com) y una contraseña
// aleatoria generada en el momento: no se usa ninguna contraseña fija ni la del administrador,
// así que nada sensible queda en el repositorio ni en los reportes.
import { randomBytes } from 'node:crypto'
import { mkdirSync } from 'node:fs'
import path from 'node:path'

import { expect } from '@playwright/test'

/** Datos de un usuario nuevo y único para esta prueba. */
export function nuevoUsuario(prefijo = 'e2e') {
  const sufijo = randomBytes(5).toString('hex')
  return {
    nombre: `Usuario ${prefijo} ${sufijo}`,
    email: `${prefijo}.${sufijo}@example.com`,
    clave: `Clave-${randomBytes(9).toString('base64url')}`,
  }
}

/** Registra un usuario por la API (para preparar datos sin pasar por la interfaz). */
export async function registrarPorApi(request, usuario) {
  const respuesta = await request.post('/api/auth/registro', {
    data: { nombre: usuario.nombre, email: usuario.email, clave: usuario.clave },
  })
  expect(respuesta.status(), 'registro por API').toBe(201)
  return respuesta.json()
}

/** Inicia sesión por la API y devuelve el token de acceso. */
export async function tokenPorApi(request, usuario) {
  const respuesta = await request.post('/api/auth/login', {
    data: { email: usuario.email, clave: usuario.clave },
  })
  expect(respuesta.status(), 'login por API').toBe(200)
  return (await respuesta.json()).token_acceso
}

/** Crea una incidencia por la API con el token dado. */
export async function crearIncidenciaPorApi(request, token, datos) {
  const respuesta = await request.post('/api/incidencias', {
    headers: { Authorization: `Bearer ${token}` },
    data: { descripcion: '', prioridad: 'media', ...datos },
  })
  expect(respuesta.status(), 'creación de incidencia por API').toBe(201)
  return respuesta.json()
}

/** Inicia sesión desde la pantalla de login, como lo haría un usuario. */
export async function iniciarSesionUI(page, usuario) {
  await page.goto('/login')
  await page.getByLabel('Email').fill(usuario.email)
  await page.getByLabel('Contraseña').fill(usuario.clave)
  await page.getByRole('button', { name: 'Iniciar sesión' }).click()
  await expect(page).toHaveURL(/\/incidencias$/)
}

/** Usuario registrado por API y con sesión iniciada en la interfaz. */
export async function usuarioConSesion(page, request, prefijo) {
  const usuario = nuevoUsuario(prefijo)
  usuario.datos = await registrarPorApi(request, usuario)
  await iniciarSesionUI(page, usuario)
  return usuario
}

/**
 * Captura de evidencia: se guarda en reportes/capturas/<navegador>/ y se adjunta al reporte HTML.
 * Los campos de contraseña se tapan con una máscara, aunque el navegador ya los muestra ocultos.
 */
export async function evidencia(page, testInfo, nombre) {
  const caso = testInfo.title.match(/CP-ST-\d+/)?.[0] ?? 'CP-ST'
  const carpeta = path.join('reportes', 'capturas', testInfo.project.name)
  mkdirSync(carpeta, { recursive: true })
  const archivo = path.join(carpeta, `${caso}-${nombre}.png`)
  await page.screenshot({
    path: archivo,
    fullPage: true,
    mask: [page.locator('input[type="password"]')],
  })
  await testInfo.attach(`${caso} ${nombre}`, { path: archivo, contentType: 'image/png' })
}
