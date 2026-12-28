#!/usr/bin/env bash
# run.sh: inicia, detiene o consulta un ambiente de IncidentFlow.
#
# Uso:   ./run.sh AMBIENTE [ACCIÓN] [SERVICIO]
#   AMBIENTE  dev | test | prod
#   ACCIÓN    iniciar (por defecto) | detener | reiniciar | estado | logs
#   SERVICIO  solo para logs: db | backend | frontend (por defecto todos)
#
# Ejemplos: ./run.sh prod      ./run.sh dev logs backend      ./run.sh prod detener
# "detener" conserva los datos: nunca borra volúmenes.
# Salida: 0 correcto, 1 uso, 2 Docker no disponible, 3 falta .env, 4 no inició, 5 salud fallida

source "$(dirname "$0")/scripts/comun.sh"

ayuda() {
    sed -n '2,12p' "$0" | sed 's/^# \{0,1\}//'
}

case "${1:-}" in -h|--ayuda) ayuda; exit 0 ;; esac
[ $# -ge 1 ] || { ayuda; exit 1; }

AMBIENTE="$1"
ACCION="${2:-iniciar}"
validar_ambiente "$AMBIENTE"
verificar_docker
requerir_env "$AMBIENTE"

PUERTO="$(leer_var "$AMBIENTE" FRONTEND_PUERTO)"
URL="http://localhost:$PUERTO"

verificar() {
    info "Verificando $URL/health (a través del frontend)..."
    local respuesta
    if respuesta="$(esperar_salud "$URL/health" 60)"; then
        ok "Salud correcta: $respuesta"
    else
        error "La verificación de salud falló. Última respuesta: $respuesta"
        dc "$AMBIENTE" ps
        info "Últimos registros del backend:"
        dc "$AMBIENTE" logs --tail 30 backend || true
        exit 5
    fi
}

iniciar() {
    titulo "Iniciando el ambiente $AMBIENTE"
    # --wait espera a que todos los servicios estén "healthy" (o falla si alguno no lo logra)
    if ! dc "$AMBIENTE" up -d --build --wait --wait-timeout 240; then
        error "El ambiente $AMBIENTE no logró iniciar"
        dc "$AMBIENTE" ps -a
        dc "$AMBIENTE" logs --tail 40 || true
        exit 4
    fi
    dc "$AMBIENTE" ps
    verificar
    titulo "Ambiente $AMBIENTE listo"
    echo "Aplicación:  $URL"
    if [ "$AMBIENTE" = "dev" ]; then
        echo "API (docs):  http://localhost:$(leer_var dev BACKEND_PUERTO 8000)/docs"
        echo "PostgreSQL:  127.0.0.1:$(leer_var dev BD_PUERTO 5435)"
    fi
    echo "Admin:       $(leer_var "$AMBIENTE" ADMIN_EMAIL) (clave en ADMIN_CLAVE de .env.$AMBIENTE)"
    echo "Registros:   ./run.sh $AMBIENTE logs [servicio]"
}

case "$ACCION" in
    iniciar)   iniciar ;;
    detener)
        titulo "Deteniendo el ambiente $AMBIENTE (los datos se conservan)"
        dc "$AMBIENTE" down
        ok "Ambiente $AMBIENTE detenido" ;;
    reiniciar)
        dc "$AMBIENTE" down
        iniciar ;;
    estado)
        dc "$AMBIENTE" ps
        verificar ;;
    logs)
        dc "$AMBIENTE" logs --tail 100 ${3:-} ;;
    *) error "Acción desconocida: $ACCION"; ayuda; exit 1 ;;
esac
