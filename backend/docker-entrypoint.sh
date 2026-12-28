#!/bin/sh
# Punto de entrada del contenedor del backend.
# 1. Aplica las migraciones pendientes (Alembic) antes de atender peticiones.
# 2. Ejecuta el comando recibido (Uvicorn) reemplazando a este proceso (exec), así las
#    señales de Docker (detener, reiniciar) llegan directamente a Uvicorn.
set -eu

echo "[entrypoint] Aplicando migraciones de base de datos..."
intentos=0
until alembic upgrade head; do
    intentos=$((intentos + 1))
    if [ "$intentos" -ge 10 ]; then
        echo "[entrypoint] ERROR: no se pudieron aplicar las migraciones tras $intentos intentos" >&2
        exit 1
    fi
    echo "[entrypoint] Base de datos no disponible, reintento $intentos de 10 en 3 s..."
    sleep 3
done
echo "[entrypoint] Migraciones al día. Iniciando: $*"
exec "$@"
