// Configuración de las pruebas de sistema web (etapa 6, Actividad 5 V&V).
//
// Las pruebas se ejecutan contra el ambiente "test" en contenedores (Nginx + backend +
// PostgreSQL), igual que lo vería un usuario. La URL se toma de E2E_URL; por defecto es el
// puerto del ambiente test (8089). Antes de ejecutar: ./run.sh test
//
// Compatibilidad (CP-ST-07): la misma suite corre en cuatro proyectos: Chromium, Firefox,
// WebKit (motor de Safari) y una vista de celular (Pixel 7).
import { defineConfig, devices } from '@playwright/test'

const URL_BASE = process.env.E2E_URL ?? 'http://localhost:8089'

export default defineConfig({
  testDir: './pruebas',
  outputDir: './reportes/resultados',
  // Un solo proceso: el panel de indicadores (CP-ST-06) compara cifras globales y otras
  // pruebas en paralelo las cambiarían a mitad de la comparación.
  workers: 1,
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  timeout: 30_000,
  expect: { timeout: 7_000 },
  reporter: [
    ['list'],
    ['html', { outputFolder: './reportes/html', open: 'never' }],
    ['junit', { outputFile: './reportes/junit.xml' }],
    ['json', { outputFile: './reportes/resultados.json' }],
  ],
  use: {
    baseURL: URL_BASE,
    locale: 'es-EC',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'celular', use: { ...devices['Pixel 7'] } },
  ],
})
