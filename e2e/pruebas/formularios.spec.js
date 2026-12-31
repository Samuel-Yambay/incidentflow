// Formularios (Actividad 5 V&V). Ejemplo 2: registrar una incidencia sin título.
// Ejemplo 5: validar el comportamiento de los formularios.
import { expect, test } from '@playwright/test'

import { evidencia, nuevoUsuario, registrarPorApi, tokenPorApi, usuarioConSesion } from './apoyo.js'

test('CP-ST-02 una incidencia sin título no se registra (RN1, ejemplo 2)', async ({ page, request }, testInfo) => {
  const usuario = await usuarioConSesion(page, request, 'st02')
  const token = await tokenPorApi(request, usuario)
  const antes = (await (await request.get('/api/incidencias', { headers: { Authorization: `Bearer ${token}` } })).json()).total

  await page.goto('/incidencias/nueva')
  // Solo espacios: el título queda vacío al recortarlo
  await page.getByLabel('Título *').fill('   ')
  await page.getByLabel('Prioridad *').selectOption('media')
  await page.getByRole('button', { name: 'Registrar incidencia' }).click()

  const titulo = page.getByLabel('Título *')
  await expect(page.getByText('El título es obligatorio')).toBeVisible()
  await expect(titulo).toHaveAttribute('aria-invalid', 'true')
  await expect(page).toHaveURL(/\/incidencias\/nueva$/)
  await evidencia(page, testInfo, 'sin-titulo')

  // La API también lo rechaza (defensa en el servidor) y no se creó nada
  const directo = await request.post('/api/incidencias', {
    headers: { Authorization: `Bearer ${token}` },
    data: { titulo: '', descripcion: '', prioridad: 'media' },
  })
  expect(directo.status()).toBe(422)
  const despues = (await (await request.get('/api/incidencias', { headers: { Authorization: `Bearer ${token}` } })).json()).total
  expect(despues).toBe(antes)
})

test('CP-ST-10 los formularios validan y guían al usuario (ejemplo 5)', async ({ page, request }, testInfo) => {
  // Registro: campos vacíos, email inválido, contraseña corta y confirmación distinta
  await page.goto('/registro')
  await page.getByRole('button', { name: 'Crear cuenta' }).click()
  // Vacío: nombre, email y contraseña (la confirmación vacía coincide con la contraseña vacía)
  await expect(page.getByText('El nombre es obligatorio')).toBeVisible()
  await expect(page.getByText('Ingrese un email válido')).toBeVisible()
  await expect(page.getByText('al menos 8 caracteres')).toBeVisible()
  await expect(page.locator('.error-campo')).toHaveCount(3)

  await page.getByLabel('Nombre completo').fill('Ana Prueba')
  await page.getByLabel('Email').fill('correo-sin-arroba')
  await page.getByLabel('Contraseña', { exact: true }).fill('corta')
  await page.getByLabel('Repita la contraseña').fill('distinta')
  await page.getByRole('button', { name: 'Crear cuenta' }).click()
  await expect(page.getByLabel('Email')).toHaveAttribute('aria-invalid', 'true')
  await expect(page.getByText('al menos 8 caracteres')).toBeVisible()
  await expect(page.getByLabel('Repita la contraseña')).toHaveAttribute('aria-invalid', 'true')
  await expect(page.getByText('Las contraseñas no coinciden')).toBeVisible()
  await evidencia(page, testInfo, '1-registro-invalido')

  // Al corregir un campo su error desaparece
  await page.getByLabel('Email').fill('ana@example.com')
  await expect(page.getByLabel('Email')).toHaveAttribute('aria-invalid', 'false')

  // Registro con un email ya usado: el servidor responde y la interfaz muestra su mensaje
  const existente = nuevoUsuario('st10')
  await registrarPorApi(request, existente)
  await page.getByLabel('Nombre completo').fill('Otra persona')
  await page.getByLabel('Email').fill(existente.email)
  await page.getByLabel('Contraseña', { exact: true }).fill('ClaveValida123')
  await page.getByLabel('Repita la contraseña').fill('ClaveValida123')
  await page.getByRole('button', { name: 'Crear cuenta' }).click()
  await expect(page.getByRole('alert')).toBeVisible()
  await expect(page).toHaveURL(/\/registro$/)
  await evidencia(page, testInfo, '2-email-repetido')

  // Login: datos vacíos y credenciales incorrectas
  await page.goto('/login')
  await page.getByRole('button', { name: 'Iniciar sesión' }).click()
  await expect(page.getByRole('alert')).toHaveText('Ingrese su email y su contraseña')
  await page.getByLabel('Email').fill(existente.email)
  await page.getByLabel('Contraseña').fill('ClaveEquivocada1')
  await page.getByRole('button', { name: 'Iniciar sesión' }).click()
  await expect(page.getByRole('alert')).toBeVisible()
  await expect(page).toHaveURL(/\/login$/)
  await evidencia(page, testInfo, '3-login-incorrecto')

  // Incidencia: sin prioridad, y título que supera el máximo
  await usuarioConSesion(page, request, 'st10b')
  await page.goto('/incidencias/nueva')
  await page.getByLabel('Título *').fill('x'.repeat(151))
  await page.getByRole('button', { name: 'Registrar incidencia' }).click()
  await expect(page.getByText('no puede superar 150 caracteres')).toBeVisible()
  await expect(page.getByLabel('Prioridad *')).toHaveAttribute('aria-invalid', 'true')
  await expect(page).toHaveURL(/\/incidencias\/nueva$/)
  await evidencia(page, testInfo, '4-incidencia-invalida')
})
