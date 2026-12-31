// Manejo de errores (Actividad 5 V&V). Ejemplo 3: consultar una incidencia inexistente.
import { expect, test } from '@playwright/test'

import { evidencia, tokenPorApi, usuarioConSesion } from './apoyo.js'

test('CP-ST-03 consultar una incidencia inexistente muestra un mensaje claro (RF04, ejemplo 3)', async ({ page, request }, testInfo) => {
  const usuario = await usuarioConSesion(page, request, 'st03')
  const token = await tokenPorApi(request, usuario)
  const id = 999999

  const api = await request.get(`/api/incidencias/${id}`, { headers: { Authorization: `Bearer ${token}` } })
  expect(api.status()).toBe(404)
  expect(await api.json()).toHaveProperty('error')

  await page.goto(`/incidencias/${id}`)
  await expect(page.getByRole('heading', { name: 'Incidencia no encontrada' })).toBeVisible()
  await expect(page.getByText(`La incidencia N.º ${id} no existe`)).toBeVisible()
  await expect(page.getByRole('link', { name: 'Volver al listado' })).toBeVisible()
  await evidencia(page, testInfo, 'inexistente')

  // Una ruta de la interfaz que no existe tampoco deja la pantalla en blanco
  await page.goto('/ruta-que-no-existe')
  await expect(page.getByRole('heading', { name: 'Página no encontrada' })).toBeVisible()
  await evidencia(page, testInfo, 'ruta-inexistente')
})

test('CP-ST-12 si el servidor no responde, la interfaz avisa sin romperse', async ({ page, request }, testInfo) => {
  await usuarioConSesion(page, request, 'st12')

  // Se simula la caída de red solo para las llamadas a la API (no se detiene ningún contenedor)
  await page.route('**/api/**', (ruta) => ruta.abort('connectionrefused'))
  await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Indicadores' }).click()
  await expect(page.getByRole('alert')).toHaveText('No se pudo conectar con el servidor. Intente nuevamente.')
  await evidencia(page, testInfo, 'sin-conexion')

  // Al volver la red, la misma pantalla se recupera con un nuevo intento
  await page.unroute('**/api/**')
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Panel de indicadores' })).toBeVisible()
})
