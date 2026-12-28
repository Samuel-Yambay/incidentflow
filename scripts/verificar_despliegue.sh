#!/usr/bin/env bash
# verificar_despliegue.sh: comprueba por HTTP que un ambiente desplegado funciona de punta a
# punta (navegador -> Nginx -> API -> PostgreSQL). Lo usan test.sh (etapa "sistema") y el
# pipeline después del despliegue de demostración.
#
# Uso:   scripts/verificar_despliegue.sh URL_BASE      (ejemplo: http://localhost:8088)
# Salida: 0 todas las comprobaciones pasan, 1 uso, 5 alguna comprobación falló

source "$(dirname "$0")/comun.sh"

[ $# -eq 1 ] || fallar "Uso: scripts/verificar_despliegue.sh URL_BASE" 1
URL="${1%/}"

# comprobar "descripción" código_esperado ruta [texto_esperado]
comprobar() {
    local descripcion="$1" esperado="$2" url="$URL$3" texto="${4:-}" respuesta cuerpo codigo
    # Cuerpo y código en una sola salida (el código va en la última línea). No se usa un
    # archivo temporal: con MSYS_NO_PATHCONV, curl de Windows no entiende rutas /tmp (DEF-005)
    respuesta="$(curl -s -w '\n%{http_code}' --max-time 10 "$url")" || respuesta=$'\n000'
    codigo="${respuesta##*$'\n'}"
    cuerpo="${respuesta%$'\n'*}"
    if [ "$codigo" = "$esperado" ] && { [ -z "$texto" ] || grep -q "$texto" <<<"$cuerpo"; }; then
        ok "$descripcion (HTTP $codigo)"
        return 0
    fi
    error "$descripcion: se esperaba HTTP $esperado${texto:+ con '$texto'}, se obtuvo $codigo: ${cuerpo:0:300}"
    return 1
}

info "Verificando el despliegue en $URL"
fallos=0
# CP-IT-09: los tres contenedores se comunican (Nginx -> API -> PostgreSQL)
comprobar "CP-IT-09 /health a través de Nginx con BD disponible" 200 /health '"bd":"ok"' || fallos=$((fallos + 1))
comprobar "La aplicación React se sirve desde Nginx" 200 / 'id="raiz"' || fallos=$((fallos + 1))
comprobar "Una ruta de React (/incidencias) devuelve la aplicación" 200 /incidencias 'id="raiz"' || fallos=$((fallos + 1))
comprobar "La API protege los datos sin token" 401 /api/incidencias 'token' || fallos=$((fallos + 1))
comprobar "Ruta de API inexistente responde 404 en JSON" 404 /api/no-existe '"error"' || fallos=$((fallos + 1))
cabeceras="$(curl -sI --max-time 10 "$URL/" || true)"
if grep -qi '^x-content-type-options: nosniff' <<<"$cabeceras"; then
    ok "Cabeceras de seguridad presentes en Nginx"
else
    error "Falta la cabecera X-Content-Type-Options"
    fallos=$((fallos + 1))
fi

if [ "$fallos" -gt 0 ]; then
    fallar "$fallos comprobación(es) fallaron en $URL" 5
fi
ok "Despliegue verificado: 6 de 6 comprobaciones correctas"
