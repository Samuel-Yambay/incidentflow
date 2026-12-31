// Funcionalidad (Actividad 5 V&V). Ejemplo 1 del PDF: registrar una incidencia correctamente.
import { expect, test } from '@playwright/test'

import { evidencia, iniciarSesionUI, nuevoUsuario, tokenPorApi, usuarioConSesion } from './apoyo.js'

test('CP-ST-01 registrar usuario, iniciar sesión, registrar una incidencia y verla en el listado (RF01 a RF04, ejemplo 1)', async ({ page }, testInfo) => {
  const usuario = nuevoUsuario('st01')
  const titulo = `Impresora del piso 2 sin conexión ${Date.now()}`

  // RF01: registro desde la interfaz
  await page.goto('/registro')
  await page.getByLabel('Nombre completo').fill(usuario.nombre)
  await page.getByLabel('Email').fill(usuario.email)
  await page.getByLabel('Contraseña', { exact: true }).fill(usuario.clave)
  await page.getByLabel('Repita la contraseña').fill(usuario.clave)
  await evidencia(page, testInfo, '1-registro')
  await page.getByRole('button', { name: 'Crear cuenta' }).click()
  await expect(page).toHaveURL(/\/login$/)
  await expect(page.getByRole('status')).toContainText('Cuenta creada')

  // RF02: inicio de sesión
  await iniciarSesionUI(page, usuario)

  // RF03: registrar la incidencia (título, descripción, prioridad; la fecha la pone el sistema)
  await page.getByRole('link', { name: 'Nueva incidencia' }).first().click()
  await page.getByLabel('Título *').fill(titulo)
  await page.getByLabel('Descripción').fill('No responde desde la mañana.')
  await page.getByLabel('Prioridad *').selectOption('alta')
  await evidencia(page, testInfo, '2-formulario')
  await page.getByRole('button', { name: 'Registrar incidencia' }).click()

  await expect(page.getByRole('status').filter({ hasText: 'registrada correctamente' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 1 })).toContainText(titulo)
  await expect(page.getByText('Pendiente').first()).toBeVisible()
  await expect(page.getByText('Alta').first()).toBeVisible()
  await evidencia(page, testInfo, '3-detalle')

  // RF04: aparece en el listado con sus datos
  await page.getByRole('link', { name: 'Incidencias', exact: true }).click()
  const fila = page.getByRole('row').filter({ hasText: titulo })
  await expect(fila).toBeVisible()
  await expect(fila).toContainText('Alta')
  await expect(fila).toContainText('Pendiente')
  await evidencia(page, testInfo, '4-listado')
})

test('CP-ST-06 el panel de indicadores coincide con la API (RF10)', async ({ page, request }, testInfo) => {
  const usuario = await usuarioConSesion(page, request, 'st06')
  const token = await tokenPorApi(request, usuario)

  // Se crea una incidencia para que el panel tenga datos de esta ejecución
  await request.post('/api/incidencias', {
    headers: { Authorization: `Bearer ${token}` },
    data: { titulo: `Indicadores ${Date.now()}`, descripcion: '', prioridad: 'critica' },
  })

  const api = await (await request.get('/api/indicadores', { headers: { Authorization: `Bearer ${token}` } })).json()

  await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Indicadores' }).click()
  await expect(page.getByRole('heading', { name: 'Panel de indicadores' })).toBeVisible()

  const cifra = (titulo) => page.locator('article.tarjeta').filter({ has: page.getByRole('heading', { name: titulo }) }).locator('.cifra')
  await expect(cifra('Total de incidencias')).toHaveText(String(api.total))
  await expect(cifra('Resueltas o cerradas')).toHaveText(`${api.porcentaje_resueltas} %`)
  await expect(cifra('Sin responsable')).toHaveText(String(api.sin_asignar))
  const tiempo = api.tiempo_medio_resolucion_horas === null ? 'Sin datos' : `${api.tiempo_medio_resolucion_horas} h`
  await expect(cifra('Tiempo medio de resolución')).toHaveText(tiempo)
  await evidencia(page, testInfo, 'panel')
})
