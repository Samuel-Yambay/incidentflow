#!/usr/bin/env bash
# Funciones compartidas por setup.sh, run.sh y test.sh. No se ejecuta solo: se carga con
#   source scripts/comun.sh
#
# Códigos de salida comunes a los tres scripts:
#   0  todo correcto
#   1  uso incorrecto (argumento desconocido)
#   2  falta una herramienta o Docker no está en ejecución
#   3  configuración inválida (falta el .env del ambiente o compose no es válido)
#   4  no se pudo construir o iniciar el ambiente
#   5  el ambiente arrancó pero la verificación de salud falló
#   6  una o más pruebas fallaron

# Detiene el script ante errores, variables sin definir y fallos dentro de tuberías
set -Eeuo pipefail

RAIZ="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$RAIZ"

# Git Bash convierte rutas como /app en C:/Program Files/Git/app al llamar a Docker: se evita
export MSYS_NO_PATHCONV=1

if [ -t 1 ]; then
    C_AZUL=$'\033[1;34m'; C_VERDE=$'\033[1;32m'; C_AMARILLO=$'\033[1;33m'
    C_ROJO=$'\033[1;31m'; C_NORMAL=$'\033[0m'
else
    C_AZUL=""; C_VERDE=""; C_AMARILLO=""; C_ROJO=""; C_NORMAL=""
fi

info()  { printf '%s[INFO]%s %s\n'  "$C_AZUL" "$C_NORMAL" "$*"; }
ok()    { printf '%s[OK]%s %s\n'    "$C_VERDE" "$C_NORMAL" "$*"; }
aviso() { printf '%s[AVISO]%s %s\n' "$C_AMARILLO" "$C_NORMAL" "$*"; }
error() { printf '%s[ERROR]%s %s\n' "$C_ROJO" "$C_NORMAL" "$*" >&2; }
titulo() { printf '\n%s== %s ==%s\n' "$C_AZUL" "$*" "$C_NORMAL"; }

# fallar "mensaje" codigo
fallar() {
    error "$1"
    exit "${2:-1}"
}

# Si algo falla sin control, se indica la línea para facilitar el diagnóstico
trap 'error "Fallo inesperado en ${BASH_SOURCE[0]}:${LINENO} (comando: ${BASH_COMMAND})"' ERR

# shellcheck disable=SC2034  # se usa en setup.sh y test.sh, que cargan este archivo
AMBIENTES="dev test prod"

validar_ambiente() {
    case "${1:-}" in
        dev|test|prod) ;;
        "") fallar "Indique el ambiente: dev, test o prod" 1 ;;
        *) fallar "Ambiente desconocido: '$1'. Use dev, test o prod" 1 ;;
    esac
}

archivo_env() { echo ".env.$1"; }

requerir_env() {
    local archivo
    archivo="$(archivo_env "$1")"
    [ -f "$archivo" ] || fallar "No existe $archivo. Ejecute primero ./setup.sh" 3
}

# Lee una variable del .env del ambiente sin ejecutar el archivo
leer_var() {
    local valor
    valor="$(grep -E "^$2=" "$(archivo_env "$1")" | tail -n 1 | cut -d= -f2- | tr -d '\r')" || true
    echo "${valor:-${3:-}}"
}

# Ejecuta docker compose con los archivos del ambiente: dc dev up -d
dc() {
    local ambiente="$1"; shift
    docker compose -f compose.yaml -f "compose.$ambiente.yaml" --env-file "$(archivo_env "$ambiente")" "$@"
}

verificar_docker() {
    command -v docker >/dev/null 2>&1 || fallar "Docker no está instalado o no está en el PATH" 2
    docker compose version >/dev/null 2>&1 || fallar "Falta Docker Compose v2 (docker compose)" 2
    docker info >/dev/null 2>&1 || fallar "Docker no está en ejecución. Abra Docker Desktop y espere a que inicie" 2
}

# esperar_salud URL SEGUNDOS: espera a que /health responda 200 con "bd":"ok"
esperar_salud() {
    local url="$1" limite="${2:-60}" inicio cuerpo
    inicio=$(date +%s)
    while true; do
        cuerpo="$(curl -fsS --max-time 5 "$url" 2>/dev/null || true)"
        # Sin tubería: con pipefail, "printf | grep -q" puede fallar aunque encuentre el texto (DEF-007)
        if grep -q '"bd":"ok"' <<<"$cuerpo"; then
            echo "$cuerpo"
            return 0
        fi
        if [ $(( $(date +%s) - inicio )) -ge "$limite" ]; then
            echo "${cuerpo:-sin respuesta}"
            return 1
        fi
        sleep 2
    done
}
