// Configuración común de Vitest: matchers de DOM (toBeInTheDocument, etc.) y limpieza.
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'

afterEach(() => {
  cleanup()
  sessionStorage.clear()
  vi.restoreAllMocks()
})
