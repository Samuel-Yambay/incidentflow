import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// En desarrollo Vite reenvía /api y /health al backend: el navegador ve un solo origen,
// igual que en producción con Nginx. En Docker se cambia con VITE_BACKEND_URL.
const backend = process.env.VITE_BACKEND_URL || 'http://127.0.0.1:8000'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    // Dentro de Docker en Windows los cambios del volumen montado solo se detectan por sondeo
    watch: process.env.VITE_SONDEO === '1' ? { usePolling: true, interval: 300 } : undefined,
    proxy: {
      '/api': backend,
      '/health': backend,
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/pruebas/configuracion.js',
    reporters: ['default', 'junit'],
    outputFile: { junit: 'reportes/junit.xml' },
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'json-summary'],
      reportsDirectory: 'reportes/cobertura',
      include: ['src/**/*.{js,jsx}'],
      exclude: ['src/main.jsx', 'src/**/*.test.{js,jsx}', 'src/pruebas/**'],
      // Umbral mínimo: si la cobertura de líneas baja de 80 %, Vitest falla (CI)
      thresholds: { lines: 80 },
    },
  },
})
