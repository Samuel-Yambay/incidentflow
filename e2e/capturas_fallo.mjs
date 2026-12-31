// Capturas de lo que ve el usuario durante el fallo controlado (CP-DV-02).
//
// Lo lanza scripts/fallo_controlado.sh --capturas dentro de la imagen de Playwright, en la red
// del ambiente prod. El navegador no puede detener contenedores, así que este proceso y el script
// se coordinan con archivos en la carpeta de salida:
//   este proceso escribe "listo-<fase>" cuando terminó una captura;
//   el script escribe "seguir-<fase>" cuando ya provocó o reparó el fallo.
// El usuario es nuevo, con clave aleatoria que no se guarda; las capturas tapan los campos de
// contraseña y la sesión solo vive en este navegador.
import { randomBytes } from 'node:crypto'
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'

import { chromium } from '@playwright/test'

const [escenario, salida] = process.argv.slice(2)
const URL_BASE = process.env.URL_BASE ?? 'http://frontend'
mkdirSync(salida, { recursive: true })

const esperarArchivo = async (nombre, limiteMs = 180_000) => {
  const inicio = Date.now()
  while (!existsSync(path.join(salida, nombre))) {
    if (Date.now() - inicio > limiteMs) throw new Error(`No llegó ${nombre}`)
    await new Promise((r) => setTimeout(r, 200))
  }
}

const sufijo = randomBytes(4).toString('hex')
const usuario = {
  nombre: `Demo fallo ${sufijo}`,
  email: `fallo.${sufijo}@example.com`,
  clave: `Clave-${randomBytes(9).toString('base64url')}`,
}

const navegador = await chromium.launch()
const pagina = await navegador.newPage({ viewport: { width: 1280, height: 720 } })

const capturar = async (fase) => {
  // Se espera a que la pantalla termine de cargar o muestre su error
  await pagina.waitForLoadState('networkidle').catch(() => {})
  await pagina.waitForTimeout(1500)
  await pagina.screenshot({
    path: path.join(salida, `${escenario}-${fase}.png`),
    mask: [pagina.locator('input[type="password"]')],
  })
  const texto = (await pagina.locator('body').innerText()).replace(/\s+/g, ' ').slice(0, 400)
  writeFileSync(path.join(salida, `${escenario}-${fase}.txt`), `${texto}\n`)
  writeFileSync(path.join(salida, `listo-${fase}`), '')
}

try {
  const registro = await pagina.request.post(`${URL_BASE}/api/auth/registro`, { data: usuario })
  if (registro.status() !== 201) throw new Error(`Registro: ${registro.status()}`)
  await pagina.goto(`${URL_BASE}/login`)
  await pagina.getByLabel('Email').fill(usuario.email)
  await pagina.getByLabel('Contraseña').fill(usuario.clave)
  await pagina.getByRole('button', { name: 'Iniciar sesión' }).click()
  await pagina.waitForURL(/\/incidencias$/)
  await capturar('1-sano')

  await esperarArchivo('seguir-caida')
  await pagina.goto(`${URL_BASE}/incidencias`)
  await capturar('2-caida')

  await esperarArchivo('seguir-restaurado')
  await pagina.goto(`${URL_BASE}/incidencias`)
  await capturar('3-restaurado')
} finally {
  await navegador.close()
}
