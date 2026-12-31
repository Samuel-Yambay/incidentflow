#!/usr/bin/env bash
# Pruebas de sistema web (Playwright) contra el ambiente test en contenedores.
#
# Uso:   scripts/pruebas_sistema.sh [argumentos de playwright test]
#        Ejemplo: scripts/pruebas_sistema.sh --project=firefox
# Requisito: el ambiente test levantado (./run.sh test).
# Salida: 0 todas aprobadas, 2 Docker no disponible, 5 ambiente test no disponible, 6 pruebas fallidas.
#
# Se ejecuta dentro de la imagen oficial de Playwright (Linux con Chromium, Firefox y WebKit),
# conectada a la red interna del ambiente test: la URL es http://frontend, sin publicar puertos.
# Es la misma forma de ejecución en el equipo y en el pipeline.
set -Eeuo pipefail
RAIZ="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
# shellcheck source=scripts/comun.sh
source "$RAIZ/scripts/comun.sh"
cd "$RAIZ"

IMAGEN_PLAYWRIGHT="mcr.microsoft.com/playwright:v1.66.1-noble"
RED="incidentflow-test_default"

verificar_docker
docker network inspect "$RED" >/dev/null 2>&1 \
    || fallar "No existe la red $RED. Levante el ambiente test con: ./run.sh test" 5

titulo "Pruebas de sistema web (Playwright)"
info "Imagen: $IMAGEN_PLAYWRIGHT"
mkdir -p e2e/reportes
# node_modules en tmpfs: las dependencias de Linux no se mezclan con las del equipo
if docker run --rm --network "$RED" --ipc=host \
    -v "$RAIZ/e2e:/e2e" -w /e2e \
    --tmpfs /e2e/node_modules:exec \
    -e E2E_URL=http://frontend -e CI="${CI:-}" \
    "$IMAGEN_PLAYWRIGHT" \
    bash -c 'npm ci --no-audit --no-fund --no-update-notifier --loglevel=error && npx playwright test "$@"' _ "$@"; then
    ok "Pruebas de sistema aprobadas. Reporte: e2e/reportes/html/index.html"
else
    fallar "Hay pruebas de sistema fallidas. Reporte: e2e/reportes/html/index.html" 6
fi
