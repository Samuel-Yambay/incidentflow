#!/usr/bin/env bash
# setup.sh: prepara el equipo para ejecutar IncidentFlow.
#   1. Verifica las herramientas necesarias (Docker, Compose, curl).
#   2. Crea .env.dev, .env.test y .env.prod con secretos aleatorios (si no existen).
#   3. Valida la configuración de Compose de los tres ambientes.
#   4. Construye las imágenes de los tres ambientes.
#
# Uso:   ./setup.sh [--sin-build] [--ayuda]
# Salida: 0 correcto, 1 uso, 2 falta una herramienta, 3 configuración inválida, 4 build fallido

source "$(dirname "$0")/scripts/comun.sh"

ayuda() {
    sed -n '2,10p' "$0" | sed 's/^# \{0,1\}//'
}

CONSTRUIR=1
for argumento in "$@"; do
    case "$argumento" in
        --sin-build) CONSTRUIR=0 ;;
        -h|--ayuda) ayuda; exit 0 ;;
        *) error "Opción desconocida: $argumento"; ayuda; exit 1 ;;
    esac
done

titulo "1. Herramientas"
verificar_docker
ok "Docker $(docker version --format '{{.Server.Version}}') en ejecución"
ok "Compose $(docker compose version --short)"
command -v curl >/dev/null 2>&1 || fallar "Falta curl (viene incluido en Git Bash)" 2
ok "curl disponible"
if command -v git >/dev/null 2>&1; then ok "$(git --version)"; else aviso "Git no está instalado (solo necesario para el control de versiones)"; fi

titulo "2. Archivos de variables de entorno"

# Secreto aleatorio en hexadecimal (seguro dentro de URLs): openssl o, si no hay, /dev/urandom
secreto() {
    local bytes="$1"
    if command -v openssl >/dev/null 2>&1; then
        openssl rand -hex "$bytes"
    else
        head -c "$bytes" /dev/urandom | od -An -tx1 | tr -d ' \n'
    fi
}

# crear_env AMBIENTE ENTORNO BD NIVEL_LOG DOCS RONDAS PUERTO
crear_env() {
    local archivo=".env.$1"
    if [ -f "$archivo" ]; then
        ok "$archivo ya existe: se conserva (sus claves deben coincidir con los datos ya guardados)"
        return
    fi
    umask 077   # el archivo solo lo puede leer el usuario actual
    cat > "$archivo" <<EOF
# Generado por setup.sh el $(date '+%Y-%m-%d %H:%M'). No subir a GitHub.
ENTORNO=$2
POSTGRES_USER=incidentflow
POSTGRES_PASSWORD=$(secreto 16)
POSTGRES_DB=$3
JWT_SECRET=$(secreto 32)
JWT_EXPIRA_MINUTOS=60
BCRYPT_RONDAS=$6
ADMIN_EMAIL=admin@example.com
ADMIN_CLAVE=$(secreto 8)
ADMIN_NOMBRE=Administrador
LOG_NIVEL=$4
DOCS_HABILITADOS=$5
CORS_ORIGENES=
FRONTEND_PUERTO=$7
BACKEND_PUERTO=8000
BD_PUERTO=5435
EOF
    ok "$archivo creado con secretos aleatorios"
}

#          ambiente entorno      base de datos          log   docs  bcrypt puerto
crear_env  dev      desarrollo   incidentflow_dev       DEBUG true  10     5173
crear_env  test     pruebas      incidentflow_pruebas   INFO  true  4      8089
crear_env  prod     produccion   incidentflow           INFO  false 12     8088

titulo "3. Validación de Compose"
for ambiente in $AMBIENTES; do
    if salida="$(dc "$ambiente" --profile pruebas config --quiet 2>&1)"; then
        ok "compose.yaml + compose.$ambiente.yaml válido"
    else
        error "$salida"
        fallar "La configuración de Compose del ambiente $ambiente no es válida" 3
    fi
done

if [ "$CONSTRUIR" -eq 1 ]; then
    titulo "4. Construcción de imágenes (la primera vez tarda varios minutos)"
    for ambiente in $AMBIENTES; do
        info "Construyendo imágenes de $ambiente..."
        dc "$ambiente" --profile pruebas build || fallar "Falló la construcción de las imágenes de $ambiente" 4
        ok "Imágenes de $ambiente listas"
    done
else
    aviso "Se omitió la construcción de imágenes (--sin-build)"
fi

titulo "Listo"
cat <<EOF
Siguientes pasos:
  ./run.sh dev      Desarrollo con recarga automática  -> http://localhost:$(leer_var dev FRONTEND_PUERTO 5173)
  ./run.sh prod     Producción o demostración          -> http://localhost:$(leer_var prod FRONTEND_PUERTO 8088)
  ./test.sh         Análisis estático y todas las pruebas en el ambiente de pruebas

El administrador inicial de cada ambiente es ADMIN_EMAIL y su clave está en ADMIN_CLAVE
del archivo .env correspondiente.
EOF
