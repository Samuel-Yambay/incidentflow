// Usabilidad y compatibilidad (Actividad 5 V&V).
import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

import { crearIncidenciaPorApi, evidencia, tokenPorApi, usuarioConSesion } from './apoyo.js'

/** Revisión automática de accesibilidad (axe-core, reglas WCAG 2.1 A y AA). */
async function revisarAccesibilidad(page, testInfo, pantalla) {
  const resultado = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
  const graves = resultado.violations.filter((v) => ['serious', 'critical'].includes(v.impact))
  await testInfo.attach(`axe ${pantalla}`, {
    body: JSON.stringify(resultado.violations.map((v) => ({ id: v.id, impacto: v.impact, nodos: v.nodes.map((n) => n.target.join(' ')) })), null, 2),
    contentType: 'application/json',
  })
  expect(graves.map((v) => `${pantalla}: ${v.id} (${v.impact}) en ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([])
}

test('CP-ST-08 formularios con etiquetas, uso con teclado y sin barreras de accesibilidad graves', async ({ page, request }, testInfo) => {
  // Pantallas sin sesión
  await page.goto('/login')
  await revisarAccesibilidad(page, testInfo, 'login')
  await page.goto('/registro')
  await revisarAccesibilidad(page, testInfo, 'registro')

  // Uso solo con teclado en el login: Tab recorre los campos y el botón en orden
  await page.goto('/login')
  await page.getByLabel('Email').focus()
  await page.keyboard.press('Tab')
  await expect(page.getByLabel('Contraseña')).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('button', { name: 'Iniciar sesión' })).toBeFocused()

  // Pantallas con sesión
  const usuario = await usuarioConSesion(page, request, 'st08')
  const token = await tokenPorApi(request, usuario)
  const inc = await crearIncidenciaPorApi(request, token, { titulo: `Accesibilidad ${Date.now()}`, prioridad: 'baja' })

  // El primer Tab ofrece "Saltar al contenido"
  await page.goto('/incidencias')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Saltar al contenido' })).toBeFocused()
  await revisarAccesibilidad(page, testInfo, 'listado')

  await page.goto('/incidencias/nueva')
  // Todos los campos del formulario tienen nombre accesible (etiqueta asociada)
  for (const nombre of ['Título *', 'Descripción', 'Prioridad *', 'Responsable']) {
    await expect(page.getByLabel(nombre)).toBeVisible()
  }
  // Registrar una incidencia solo con el teclado
  await page.getByLabel('Título *').focus()
  await page.keyboard.type('Creada con teclado')
  await page.getByLabel('Prioridad *').selectOption('media')
  await page.getByRole('button', { name: 'Registrar incidencia' }).focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Creada con teclado')
  await revisarAccesibilidad(page, testInfo, 'nueva-incidencia')

  await page.goto(`/incidencias/${inc.id}`)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await revisarAccesibilidad(page, testInfo, 'detalle')

  await page.goto('/indicadores')
  await expect(page.getByRole('heading', { name: 'Panel de indicadores' })).toBeVisible()
  await revisarAccesibilidad(page, testInfo, 'indicadores')
  await evidencia(page, testInfo, 'indicadores')
})

test('CP-ST-07 la interfaz se adapta al ancho de la pantalla (compatibilidad)', async ({ page, request }, testInfo) => {
  // Esta prueba corre en los cuatro proyectos: Chromium, Firefox, WebKit y celular.
  await usuarioConSesion(page, request, 'st07')
  for (const ruta of ['/incidencias', '/incidencias/nueva', '/indicadores']) {
    await page.goto(ruta)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    // Sin desplazamiento horizontal: el contenido cabe en el ancho de la ventana
    const desborde = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(desborde, `desborde horizontal en ${ruta}`).toBeLessThanOrEqual(1)
  }
  // La navegación principal sigue accesible en pantallas pequeñas
  const nav = page.getByRole('navigation', { name: 'Principal' })
  await expect(nav.getByRole('link', { name: 'Indicadores' })).toBeVisible()
  await nav.getByRole('link', { name: 'Incidencias', exact: true }).click()
  await expect(page).toHaveURL(/\/incidencias$/)
  await evidencia(page, testInfo, 'listado')
})
