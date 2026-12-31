// Seguridad básica (Actividad 5 V&V). Ejemplo 4: modificar una incidencia sin autorización.
import { expect, test } from '@playwright/test'

import {
  crearIncidenciaPorApi,
  evidencia,
  nuevoUsuario,
  registrarPorApi,
  tokenPorApi,
  usuarioConSesion,
} from './apoyo.js'

test('CP-ST-04 un usuario no puede modificar una incidencia ajena (RF05, ejemplo 4)', async ({ page, request }, testInfo) => {
  // La crea un usuario; la intenta modificar otro que no es creador, responsable ni administrador
  const duena = nuevoUsuario('st04a')
  await registrarPorApi(request, duena)
  const tokenDuena = await tokenPorApi(request, duena)
  const inc = await crearIncidenciaPorApi(request, tokenDuena, { titulo: `Ajena ${Date.now()}` })

  const intruso = await usuarioConSesion(page, request, 'st04b')
  await page.goto(`/incidencias/${inc.id}`)
  await expect(page.getByText('Solo el creador, el responsable o un administrador pueden modificar esta incidencia.')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Editar' })).toHaveCount(0)
  await expect(page.getByRole('button', { name: /Eliminar/ })).toHaveCount(0)
  await evidencia(page, testInfo, 'sin-permiso')

  // Aunque la interfaz no ofrezca el botón, la API también lo impide (403) y nada cambia
  const tokenIntruso = await tokenPorApi(request, intruso)
  const intento = await request.patch(`/api/incidencias/${inc.id}`, {
    headers: { Authorization: `Bearer ${tokenIntruso}` },
    data: { titulo: 'Modificada sin permiso' },
  })
  expect(intento.status()).toBe(403)
  const borrar = await request.delete(`/api/incidencias/${inc.id}`, { headers: { Authorization: `Bearer ${tokenIntruso}` } })
  expect(borrar.status()).toBe(403)
  const actual = await (await request.get(`/api/incidencias/${inc.id}`, { headers: { Authorization: `Bearer ${tokenDuena}` } })).json()
  expect(actual.titulo).toBe(inc.titulo)
})

test('CP-ST-05 tras cerrar sesión no se puede volver a una ruta protegida (RF02)', async ({ page, request }, testInfo) => {
  const usuario = await usuarioConSesion(page, request, 'st05')
  // Token tomado de la sesión del navegador, para comprobar que el servidor lo revoca
  const token = await page.evaluate(() => JSON.parse(sessionStorage.getItem('incidentflow.sesion')).token)

  await page.getByRole('button', { name: 'Cerrar sesión' }).click()
  await expect(page).toHaveURL(/\/login$/)

  await page.goto('/incidencias')
  await expect(page).toHaveURL(/\/login$/)
  await page.goBack()
  await expect(page).toHaveURL(/\/login$/)
  await evidencia(page, testInfo, 'tras-cerrar-sesion')

  // El token anterior quedó revocado en el servidor
  const yo = await request.get('/api/auth/yo', { headers: { Authorization: `Bearer ${token}` } })
  expect(yo.status()).toBe(401)
  // Sin token tampoco hay acceso a la API
  expect((await request.get('/api/incidencias')).status()).toBe(401)

  // Volver a entrar funciona y lleva a la página que pedía
  await page.goto('/indicadores')
  await expect(page).toHaveURL(/\/login$/)
  await page.getByLabel('Email').fill(usuario.email)
  await page.getByLabel('Contraseña').fill(usuario.clave)
  await page.getByRole('button', { name: 'Iniciar sesión' }).click()
  await expect(page).toHaveURL(/\/indicadores$/)
})

test('CP-ST-11 el texto con HTML se muestra como texto y no se ejecuta', async ({ page, request }, testInfo) => {
  const usuario = await usuarioConSesion(page, request, 'st11')
  const token = await tokenPorApi(request, usuario)
  const titulo = `<img src=x onerror="window.__xss=1"> Prueba ${Date.now()}`
  const inc = await crearIncidenciaPorApi(request, token, {
    titulo,
    descripcion: '<script>window.__xss=2</script>',
  })

  await page.goto(`/incidencias/${inc.id}`)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('<img src=x')
  await page.goto('/incidencias')
  await expect(page.getByRole('link', { name: titulo })).toBeVisible()
  expect(await page.evaluate(() => window.__xss)).toBeUndefined()
  await evidencia(page, testInfo, 'html-como-texto')

  // Cabeceras de seguridad servidas por Nginx
  const respuesta = await request.get('/')
  expect(respuesta.headers()['x-content-type-options']).toBe('nosniff')
})
