#!/usr/bin/env bash
# test.sh: ejecuta el análisis estático y las pruebas automáticas en el ambiente de pruebas.
#
# Uso:   ./test.sh [ETAPA...] [--mantener]
#   ETAPA       estatico | backend | frontend | sistema | web   (por defecto: todas, en ese orden)
#               web: pruebas de sistema con Playwright (Chromium, Firefox, WebKit y celular)
#   --mantener  deja el ambiente de pruebas encendido al terminar (para revisarlo a mano)
#
# Reportes: backend/reportes/ (pytest, cobertura, casos), frontend/reportes/ (Vitest),
#           e2e/reportes/ (Playwright: HTML, JUnit y capturas)
#           y reportes/resumen_pruebas.md con el resultado de cada etapa.
# Salida: 0 todo aprobado, 1 uso, 2 Docker no disponible, 3 falta .env.test,
#         4 no se pudo construir o iniciar, 6 alguna etapa falló

source "$(dirname "$0")/scripts/comun.sh"

ayuda() {
    sed -n '2,12p' "$0" | sed 's/^# \{0,1\}//'
}

ETAPAS=()
MANTENER=0
for argumento in "$@"; do
    case "$argumento" in
        estatico|backend|frontend|sistema|web) ETAPAS+=("$argumento") ;;
        --mantener) MANTENER=1 ;;
        -h|--ayuda) ayuda; exit 0 ;;
        *) error "Argumento desconocido: $argumento"; ayuda; exit 1 ;;
    esac
done
[ ${#ETAPAS[@]} -gt 0 ] || ETAPAS=(estatico backend frontend sistema web)

verificar_docker
requerir_env test
mkdir -p reportes backend/reportes frontend/reportes

PUERTO="$(leer_var test FRONTEND_PUERTO 8089)"
URL="http://localhost:$PUERTO"
declare -A RESULTADO DURACION

# --- Etapas ------------------------------------------------------------------

etapa_estatico() {
    info "Validando la configuración de Compose de los tres ambientes..."
    local ambiente
    for ambiente in $AMBIENTES; do
        if [ -f ".env.$ambiente" ]; then
            dc "$ambiente" --profile pruebas config --quiet || return 1
            ok "compose.$ambiente.yaml válido"
        else
            aviso "Sin .env.$ambiente: se valida con .env.example"
            docker compose -f compose.yaml -f "compose.$ambiente.yaml" --env-file .env.example config --quiet || return 1
        fi
    done
    info "ruff (backend): reglas de estilo, errores y formato..."
    dc test run --rm --no-deps pruebas-backend sh -c "ruff check . && ruff format --check ." || return 1
    info "ESLint (frontend)..."
    dc test run --rm --no-deps pruebas-frontend npm run lint || return 1
}

etapa_backend() {
    info "Pruebas unitarias, de integración y OO del backend contra PostgreSQL 16..."
    dc test up -d --wait db || return 1
    dc test run --rm pruebas-backend || return 1
    info "Reporte por caso: backend/reportes/casos_prueba.md"
}

etapa_frontend() {
    info "Pruebas de componentes del frontend (Vitest) con cobertura..."
    dc test run --rm --no-deps pruebas-frontend npm run test:cobertura || return 1
}

etapa_sistema() {
    info "Levantando Nginx, backend y PostgreSQL con las imágenes de producción..."
    dc test up -d --build --wait --wait-timeout 240 db backend frontend || { dc test logs --tail 40; return 4; }
    dc test ps
    # Las comprobaciones HTTP (CP-IT-09 y otras) son las mismas que usa el pipeline
    bash "$RAIZ/scripts/verificar_despliegue.sh" "$URL"
}

etapa_web() {
    info "Pruebas de sistema web (Playwright) contra el ambiente test..."
    dc test up -d --build --wait --wait-timeout 240 db backend frontend || { dc test logs --tail 40; return 4; }
    bash "$RAIZ/scripts/pruebas_sistema.sh"
}

# --- Ejecución ---------------------------------------------------------------

titulo "Construyendo las imágenes del ambiente de pruebas"
dc test --profile pruebas build || fallar "No se pudieron construir las imágenes de pruebas" 4

for etapa in "${ETAPAS[@]}"; do
    titulo "Etapa: $etapa"
    inicio=$(date +%s)
    if "etapa_$etapa"; then
        RESULTADO[$etapa]="Aprobada"
    else
        RESULTADO[$etapa]="Fallida"
        error "La etapa $etapa falló"
    fi
    DURACION[$etapa]=$(( $(date +%s) - inicio ))
done

if [ "$MANTENER" -eq 1 ]; then
    aviso "Ambiente de pruebas encendido en $URL. Detener con: ./run.sh test detener"
else
    titulo "Limpieza"
    # Sin -v: la BD de pruebas vive en tmpfs y desaparece sola al detener el contenedor
    dc test --profile pruebas down
fi

# --- Resumen -----------------------------------------------------------------

titulo "Resumen"
FALLIDAS=0
{
    echo "# Resumen de pruebas ($(date '+%Y-%m-%d %H:%M'))"
    echo
    echo "| Etapa | Resultado | Duración (s) |"
    echo "|---|---|---|"
    for etapa in "${ETAPAS[@]}"; do
        echo "| $etapa | ${RESULTADO[$etapa]} | ${DURACION[$etapa]} |"
    done
} > reportes/resumen_pruebas.md
cat reportes/resumen_pruebas.md
for etapa in "${ETAPAS[@]}"; do
    [ "${RESULTADO[$etapa]}" = "Aprobada" ] || FALLIDAS=$((FALLIDAS + 1))
done

if [ "$FALLIDAS" -gt 0 ]; then
    fallar "$FALLIDAS etapa(s) fallaron. Revise los mensajes anteriores y los reportes" 6
fi
ok "Todas las etapas aprobadas. Reportes en backend/reportes, frontend/reportes y reportes/"
