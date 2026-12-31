// Genera un resumen en Markdown (caso por navegador) a partir de reportes/resultados.json.
// Uso: node resumen.js [archivo de salida]   (por defecto reportes/resumen.md)
import { readFileSync, writeFileSync } from 'node:fs'

const datos = JSON.parse(readFileSync('reportes/resultados.json', 'utf-8'))
const proyectos = ['chromium', 'firefox', 'webkit', 'celular']
const casos = new Map()

function recorrer(suite) {
  for (const spec of suite.specs ?? []) {
    const caso = spec.title.match(/CP-ST-\d+/)?.[0] ?? spec.title
    const fila = casos.get(caso) ?? { titulo: spec.title, archivo: spec.file, resultados: {} }
    for (const prueba of spec.tests) {
      const ultimo = prueba.results.at(-1)
      fila.resultados[prueba.projectName] = { estado: ultimo?.status ?? 'sin ejecutar', ms: ultimo?.duration ?? 0 }
    }
    casos.set(caso, fila)
  }
  for (const hija of suite.suites ?? []) recorrer(hija)
}
datos.suites.forEach(recorrer)

const s = datos.stats
const lineas = [
  `# Resultado de las pruebas de sistema web (${s.startTime.slice(0, 16).replace('T', ' ')} UTC)`,
  '',
  `Aprobadas: ${s.expected}, fallidas: ${s.unexpected}, inestables: ${s.flaky}, omitidas: ${s.skipped}. ` +
    `Duración: ${(s.duration / 1000).toFixed(0)} s.`,
  '',
  '| Caso | Prueba | ' + proyectos.join(' | ') + ' |',
  '|---|---|' + proyectos.map(() => '---').join('|') + '|',
]
for (const [caso, fila] of [...casos.entries()].sort()) {
  const celdas = proyectos.map((p) => {
    const r = fila.resultados[p]
    if (!r) return 'sin ejecutar'
    return `${r.estado === 'passed' ? 'Aprobada' : r.estado} (${(r.ms / 1000).toFixed(1)} s)`
  })
  const titulo = fila.titulo.replace(/^CP-ST-\d+\s*/, '')
  lineas.push(`| ${caso} | ${titulo} | ${celdas.join(' | ')} |`)
}
const salida = process.argv[2] ?? 'reportes/resumen.md'
writeFileSync(salida, lineas.join('\n') + '\n', 'utf-8')
console.log(`Resumen escrito en ${salida}`)
