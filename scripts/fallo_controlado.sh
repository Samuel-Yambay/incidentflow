#!/usr/bin/env bash
# Demostración de monitoreo y fallo controlado sobre el ambiente prod (CP-DV-02).
#
# Uso:   scripts/fallo_controlado.sh [bd|backend|ambos|ip] [--completo] [--capturas]
#   bd         escenario A: se detiene la base de datos
#   backend    escenario B: se detiene el backend
#   ambos      los dos escenarios, uno tras otro (por defecto)
#   ip         escenario C (regresión de DEF-014): el backend vuelve con otra dirección IP
#   --completo además espera a que Docker marque el backend "unhealthy" (unos 50 s más)
#   --capturas guarda capturas del navegador (imagen de Playwright) en cada fase
# Requisito: el ambiente prod encendido (./run.sh prod).
# Salida: 0 bien, 1 uso incorrecto, 2 falta Docker, 3 prod no está listo,
#         5 el sistema no se recuperó, 6 una comprobación de la demostración falló.
#
# Qué hace en cada escenario:
#   1. Estado sano: /health, docker compose ps, métricas y una incidencia nueva de control.
#   2. Provoca el fallo con "docker stop" y mide cuánto tarda /health en detectarlo.
#   3. Muestra lo que recibe el usuario (API y, con --capturas, el navegador) y los logs.
#   4. Comprueba que Docker NO reinicia solo un contenedor detenido a mano.
#   5. Restaura con "docker compose start", mide la recuperación y verifica que la
#      incidencia de control sigue igual.
# Pase lo que pase (error, Ctrl+C), al salir vuelve a encender los servicios detenidos.
# Todo se guarda en reportes/fallo_controlado/<fecha>/ (ignorado por git). No muestra ni
# guarda contraseñas ni tokens: el usuario de control tiene una clave aleatoria en memoria.
set -Eeuo pipefail
RAIZ="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
# shellcheck source=scripts/comun.sh
source "$RAIZ/scripts/comun.sh"
cd "$RAIZ"

AMB="prod"
URL="http://localhost:$(leer_var prod FRONTEND_PUERTO 8088)"
PROYECTO="incidentflow-prod"
IMAGEN_PLAYWRIGHT="mcr.microsoft.com/playwright:v1.66.1-noble"

ESCENARIOS="ambos"; COMPLETO=0; CAPTURAS=0
for arg in "$@"; do
    case "$arg" in
        bd|backend|ambos|ip) ESCENARIOS="$arg" ;;
        --completo) COMPLETO=1 ;;
        --capturas) CAPTURAS=1 ;;
        -h|--ayuda) sed -n '3,13p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
        *) error "Argumento desconocido: $arg"; sed -n '3,13p' "$0" | sed 's/^# \{0,1\}//'; exit 1 ;;
    esac
done
# Se traduce a nombres de servicio de Compose: la base de datos es "db"
case "$ESCENARIOS" in ambos) ESCENARIOS="db backend" ;; bd) ESCENARIOS="db" ;; esac

SALIDA="reportes/fallo_controlado/$(date +%Y%m%d-%H%M%S)"
mkdir -p "$SALIDA"
# Todo lo que se muestra queda también en salida.txt (evidencia)
exec > >(tee "$SALIDA/salida.txt") 2>&1
PID_TEE=$!

# --- Utilidades ---------------------------------------------------------------------

ahora_ms() { date +%s%3N; }
hora() { date '+%H:%M:%S'; }
seg() { awk -v ms="$1" 'BEGIN { printf "%.1f", ms / 1000 }'; }   # milisegundos a segundos

# pedir METODO RUTA [TOKEN] [JSON]: deja el código HTTP en CODIGO y el cuerpo en CUERPO.
# curl no escribe en /dev/null con MSYS_NO_PATHCONV (DEF-005): el código va en la última línea.
pedir() {
    local args=(-s -m "${LIMITE_HTTP:-10}" -X "$1" -w '\n%{http_code}')
    [ -n "${3:-}" ] && args+=(-H "Authorization: Bearer $3")
    [ -n "${4:-}" ] && args+=(-H 'Content-Type: application/json' --data "$4")
    local resp
    resp="$(curl "${args[@]}" "$URL$2" 2>/dev/null)" || true
    CODIGO="$(tail -n 1 <<<"$resp")"
    CUERPO="$(sed '$d' <<<"$resp" | tr -d '\r' | tr '\n' ' ')"
    [ -n "$CODIGO" ] || CODIGO="000"
}

corto() { cut -c1-220 <<<"$CUERPO"; }   # cuerpo recortado para mostrar

json() { python -c "import json,sys; d=json.load(sys.stdin); print($1)" 2>/dev/null || true; }

# si CONDICIÓN...: imprime 0 si se cumple y 1 si no (sin disparar la trampa de errores)
si() { if "$@"; then echo 0; else echo 1; fi; }

contenedor() { echo "$PROYECTO-$1-1"; }
estado_docker() { docker inspect -f '{{.State.Status}}{{if .State.Health}} ({{.State.Health.Status}}){{end}}' "$(contenedor "$1")" 2>/dev/null || echo "no existe"; }

mostrar_ps() {
    dc "$AMB" ps --format 'table {{.Service}}\t{{.State}}\t{{.Status}}' 2>/dev/null | tee "$SALIDA/ps-$1.txt"
}

# --- Restauración garantizada -------------------------------------------------------

CAPTURA_ACTIVA=""; OCUPA_IP=""
restaurar() {
    local codigo=$?
    # Primero se encienden los servicios y después se escribe: si la salida ya no existe
    # (terminal cerrada, tee terminado), un mensaje no debe impedir la restauración.
    trap - EXIT ERR
    trap '' INT TERM PIPE
    set +e
    local detenidos
    detenidos="$(dc "$AMB" ps -a --status exited --format '{{.Service}}' 2>/dev/null | tr '\n' ' ')"
    [ -n "${detenidos// /}" ] && dc "$AMB" start >/dev/null 2>&1
    [ -n "$CAPTURA_ACTIVA" ] && docker stop "$CAPTURA_ACTIVA" >/dev/null 2>&1
    # shellcheck disable=SC2086  # lista de nombres separada por espacios
    [ -n "$OCUPA_IP" ] && docker stop $OCUPA_IP >/dev/null 2>&1
    # Con Ctrl+C la señal llega también a tee y la salida queda cortada: en ese caso los
    # mensajes se escriben directamente en salida.txt y, si hay terminal, en ella.
    local cortada=0
    if ! kill -0 "$PID_TEE" 2>/dev/null; then
        cortada=1
        exec >>"$SALIDA/salida.txt" 2>&1
        echo "[AVISO] Demostración interrumpida (código $codigo)"
    fi
    [ -n "${detenidos// /}" ] && aviso "Se encendieron los servicios detenidos: $detenidos"
    local sano=0
    esperar_salud "$URL/health" 60 >/dev/null && sano=1
    if [ "$sano" -eq 0 ]; then
        # Última medida: reiniciar Nginx (antes de corregir DEF-014 era la única forma de que
        # volviera a encontrar al backend)
        aviso "/health sigue fallando: se reinicia el frontend (Nginx)"
        dc "$AMB" restart frontend >/dev/null 2>&1
        esperar_salud "$URL/health" 60 >/dev/null && sano=1
    fi
    if [ "$sano" -eq 1 ]; then
        ok "Sistema restaurado: /health 200"
    else
        error "El sistema no respondió 200 en /health. Revise: ./run.sh prod logs"
        [ "$codigo" -eq 0 ] && codigo=5
    fi
    echo "Evidencia en: $SALIDA"
    [ "$cortada" -eq 1 ] && { tail -n 3 "$SALIDA/salida.txt" >/dev/tty; } 2>/dev/null
    exit "$codigo"
}
trap restaurar EXIT
trap 'exit 130' INT TERM

# --- Preparación --------------------------------------------------------------------

verificar_docker
requerir_env "$AMB"
titulo "Fallo controlado en el ambiente $AMB ($URL)"
pedir GET /health
[ "$CODIGO" = 200 ] || fallar "El ambiente prod no está sano (/health $CODIGO). Ejecute ./run.sh prod" 3

# Usuario de control con clave aleatoria (solo en memoria) y su token
CLAVE_CONTROL="$(python -c 'import secrets; print(secrets.token_urlsafe(18))')"
EMAIL_CONTROL="fallo.$(date +%s)@example.com"
pedir POST /api/auth/registro "" "{\"nombre\":\"Usuario fallo controlado\",\"email\":\"$EMAIL_CONTROL\",\"clave\":\"$CLAVE_CONTROL\"}"
[ "$CODIGO" = 201 ] || fallar "No se pudo registrar el usuario de control ($CODIGO)" 6
pedir POST /api/auth/login "" "{\"email\":\"$EMAIL_CONTROL\",\"clave\":\"$CLAVE_CONTROL\"}"
TOKEN="$(json 'd["token_acceso"]' <<<"$CUERPO")"
[ -n "$TOKEN" ] || fallar "No se pudo iniciar sesión con el usuario de control ($CODIGO)" 6

TOKEN_ADMIN=""
ADMIN_EMAIL="$(leer_var prod ADMIN_EMAIL)"; ADMIN_CLAVE="$(leer_var prod ADMIN_CLAVE)"
if [ -n "$ADMIN_CLAVE" ]; then
    pedir POST /api/auth/login "" "{\"email\":\"$ADMIN_EMAIL\",\"clave\":\"$ADMIN_CLAVE\"}"
    TOKEN_ADMIN="$(json 'd["token_acceso"]' <<<"$CUERPO")"
fi
unset ADMIN_CLAVE

metricas() {   # metricas NOMBRE: muestra el resumen y guarda el JSON completo
    [ -n "$TOKEN_ADMIN" ] || { aviso "Sin métricas: no se pudo iniciar sesión como administrador"; return; }
    pedir GET /api/metricas "$TOKEN_ADMIN"
    printf '%s\n' "$CUERPO" > "$SALIDA/metricas-$1.json"
    echo "Métricas ($CODIGO): $(json '"tiempo activo %s s, %s peticiones, %s errores 4xx, %s errores 5xx" % (d["tiempo_activo_s"], d["peticiones_totales"], d["errores_4xx"], d["errores_5xx"])' <<<"$CUERPO") (completas en metricas-$1.json)"
}

# --- Un escenario -------------------------------------------------------------------

FALLOS=0
comprobar() {   # comprobar "descripción" condición_verdadera(0/1)
    if [ "$2" -eq 0 ]; then ok "$1"; else error "$1"; FALLOS=$((FALLOS + 1)); fi
}

escenario() {
    local servicio="$1" letra nombre
    if [ "$servicio" = db ]; then letra="A"; nombre="base de datos detenida"
    else letra="B"; nombre="backend detenido"; fi
    local dir="$SALIDA/escenario-$letra" dir_cap=""; mkdir -p "$dir"

    titulo "Escenario $letra: $nombre"
    echo "--- 1. Estado sano ($(hora))"
    pedir GET /health; echo "/health -> $CODIGO $(corto)"
    mostrar_ps "$letra-1-sano"
    metricas "$letra-1-sano"
    local titulo_control
    titulo_control="Control escenario $letra $(date '+%H:%M:%S')"
    pedir POST /api/incidencias "$TOKEN" "{\"titulo\":\"$titulo_control\",\"descripcion\":\"Creada antes del fallo\",\"prioridad\":\"alta\"}"
    local id_control
    id_control="$(json 'd["id"]' <<<"$CUERPO")"
    comprobar "Incidencia de control creada antes del fallo (id $id_control, HTTP $CODIGO)" "$(si [ "$CODIGO" = 201 ])"
    pedir GET "/api/incidencias?tamano=1" "$TOKEN"
    local total_antes; total_antes="$(json 'd["total"]' <<<"$CUERPO")"
    echo "Total de incidencias antes del fallo: $total_antes"

    if [ "$CAPTURAS" -eq 1 ]; then
        dir_cap="reportes/fallo/$letra-$(date +%H%M%S)"
        mkdir -p "e2e/$dir_cap"
        CAPTURA_ACTIVA="incidentflow-capturas-fallo"
        docker run -d --rm --name "$CAPTURA_ACTIVA" --network "${PROYECTO}_default" \
            -v "$RAIZ/e2e:/e2e" -w /e2e "$IMAGEN_PLAYWRIGHT" \
            node capturas_fallo.mjs "escenario-$letra" "/e2e/$dir_cap" >/dev/null
        esperar_captura "e2e/$dir_cap" 1-sano
    fi

    echo "--- 2. Provocar el fallo"
    local desde t_fallo t_detectado
    desde="$(date -u +%Y-%m-%dT%H:%M:%SZ)"
    t_fallo=$(ahora_ms)
    echo "$(hora) docker stop $(contenedor "$servicio")"
    docker stop "$(contenedor "$servicio")" >/dev/null
    while :; do
        LIMITE_HTTP=12 pedir GET /health
        [ "$CODIGO" != 200 ] && break
        sleep 0.5
    done
    t_detectado=$(ahora_ms)
    DETECCION[$letra]="$(seg $((t_detectado - t_fallo)))"
    echo "$(hora) /health -> $CODIGO $(corto)"
    ok "Fallo detectado por /health en ${DETECCION[$letra]} s"

    echo "--- 3. Qué recibe el usuario"
    pedir GET /api/incidencias "$TOKEN"; echo "Listado con sesión:   $CODIGO $(corto)"
    pedir POST /api/auth/login "" "{\"email\":\"$EMAIL_CONTROL\",\"clave\":\"$CLAVE_CONTROL\"}"
    # Con el sistema caído no debería llegar un token; si llegara, no se muestra
    [[ "$CUERPO" == *token_acceso* ]] && CUERPO="(respuesta con token, oculta)"
    echo "Inicio de sesión:     $CODIGO $(corto)"
    pedir GET /; echo "Página principal (/): $CODIGO (Nginx sigue sirviendo la aplicación)"
    if [ "$CAPTURAS" -eq 1 ]; then
        touch "e2e/$dir_cap/seguir-caida"; esperar_captura "e2e/$dir_cap" 2-caida
        echo "Navegador: $(cat "e2e/$dir_cap/escenario-$letra-2-caida.txt")"
    fi

    echo "--- 4. Qué dicen Docker y los logs"
    mostrar_ps "$letra-2-caida"
    dc "$AMB" logs --no-color --since "$desde" backend > "$dir/logs-backend.txt" 2>&1 || true
    dc "$AMB" logs --no-color --since "$desde" frontend > "$dir/logs-frontend.txt" 2>&1 || true
    dc "$AMB" logs --no-color --since "$desde" db > "$dir/logs-db.txt" 2>&1 || true
    echo "Backend (eventos de error):"
    grep -E '"nivel": "(ERROR|CRITICAL)"' "$dir/logs-backend.txt" | grep -v '"traza"' | tail -n 3 | cut -c1-260 || echo "  (sin líneas de error)"
    echo "Nginx (errores):"
    grep -F '[error]' "$dir/logs-frontend.txt" | tail -n 2 | cut -c1-260 || echo "  (sin líneas de error)"
    echo "Base de datos (últimas líneas):"
    tail -n 2 "$dir/logs-db.txt" | cut -c1-200

    if [ "$COMPLETO" -eq 1 ] && [ "$servicio" = db ]; then
        info "Esperando a que el healthcheck de Docker marque el backend unhealthy..."
        while [ "$(docker inspect -f '{{.State.Health.Status}}' "$(contenedor backend)")" != unhealthy ]; do sleep 1; done
        DOCKER_UNHEALTHY[$letra]="$(seg $(( $(ahora_ms) - t_fallo )))"
        ok "Docker marcó el backend unhealthy a los ${DOCKER_UNHEALTHY[$letra]} s del fallo"
        mostrar_ps "$letra-3-unhealthy"
    fi
    local reinicios
    sleep 2
    reinicios="$(docker inspect -f '{{.RestartCount}}' "$(contenedor "$servicio")")"
    echo "Estado de $servicio a los $(seg $(( $(ahora_ms) - t_fallo ))) s: $(estado_docker "$servicio"), reinicios automáticos: $reinicios"
    comprobar "Docker no reinició solo el contenedor detenido a mano (restart: unless-stopped)" "$(si [ "$(docker inspect -f '{{.State.Status}}' "$(contenedor "$servicio")")" = exited ])"

    echo "--- 5. Restaurar"
    local t_rest t_api t_sano
    t_rest=$(ahora_ms)
    echo "$(hora) docker compose start $servicio"
    dc "$AMB" start "$servicio" >/dev/null 2>&1
    while :; do
        pedir GET /health
        [ "$CODIGO" = 200 ] && break
        [ $(( $(ahora_ms) - t_rest )) -gt 90000 ] && fallar "/health no volvió a 200 en 90 s" 5
        sleep 0.5
    done
    t_api=$(ahora_ms)
    RECUPERACION[$letra]="$(seg $((t_api - t_rest)))"
    echo "$(hora) /health -> $CODIGO $(corto)"
    ok "Servicio recuperado (/health 200) a los ${RECUPERACION[$letra]} s de iniciar la restauración"
    while [ "$(docker inspect -f '{{.State.Health.Status}}' "$(contenedor backend)")" != healthy ]; do
        [ $(( $(ahora_ms) - t_rest )) -gt 120000 ] && fallar "El backend no volvió a healthy en 120 s" 5
        sleep 1
    done
    t_sano=$(ahora_ms)
    DOCKER_HEALTHY[$letra]="$(seg $((t_sano - t_rest)))"
    ok "Docker marca el backend healthy a los ${DOCKER_HEALTHY[$letra]} s"
    TOTAL_CAIDA[$letra]="$(seg $((t_api - t_fallo)))"

    echo "--- 6. Verificar la recuperación"
    mostrar_ps "$letra-4-restaurado"
    pedir GET "/api/incidencias/$id_control" "$TOKEN"
    local titulo_leido; titulo_leido="$(json 'd["titulo"]' <<<"$CUERPO")"
    comprobar "La sesión iniciada antes del fallo sigue válida y la incidencia de control existe (HTTP $CODIGO)" "$(si [ "$CODIGO" = 200 ])"
    comprobar "La incidencia de control conserva su título: '$titulo_leido'" "$(si [ "$titulo_leido" = "$titulo_control" ])"
    pedir GET "/api/incidencias?tamano=1" "$TOKEN"
    local total_despues; total_despues="$(json 'd["total"]' <<<"$CUERPO")"
    comprobar "Total de incidencias igual antes y después: $total_antes y $total_despues" "$(si [ "$total_antes" = "$total_despues" ])"
    metricas "$letra-4-restaurado"
    if [ "$CAPTURAS" -eq 1 ]; then
        touch "e2e/$dir_cap/seguir-restaurado"; esperar_captura "e2e/$dir_cap" 3-restaurado
        echo "Navegador: $(cut -c1-160 "e2e/$dir_cap/escenario-$letra-3-restaurado.txt")"
        cp "e2e/$dir_cap"/*.png "e2e/$dir_cap"/*.txt "$dir/" 2>/dev/null || true
        CAPTURA_ACTIVA=""
    fi
}

ip_de() { docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' "$(contenedor "$1")"; }

# Escenario C (DEF-014): Nginx resolvía el nombre "backend" una sola vez, al arrancar. Si el
# backend volvía con otra IP, Nginx seguía enviando a la vieja y respondía 502 aunque el backend
# estuviera sano. Para forzar otra IP se crean contenedores temporales (sleep) en la red hasta
# que uno recibe la IP que dejó libre el backend; Docker asigna las direcciones libres en orden.
escenario_ip() {
    titulo "Escenario C: el backend vuelve con otra dirección IP (regresión de DEF-014)"
    local ip_antes ip_despues t_inicio
    ip_antes="$(ip_de backend)"
    echo "$(hora) IP del backend: $ip_antes. docker stop $(contenedor backend)"
    docker stop "$(contenedor backend)" >/dev/null
    local n nombre ip
    for n in 1 2 3 4 5 6; do
        nombre="$PROYECTO-ocupa-ip-$n"
        docker run -d --rm --name "$nombre" --network "${PROYECTO}_default" \
            --entrypoint sleep postgres:16-alpine 300 >/dev/null
        OCUPA_IP="$OCUPA_IP $nombre"
        ip="$(docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' "$nombre")"
        echo "Contenedor temporal $nombre con IP $ip"
        [ "$ip" = "$ip_antes" ] && break
    done
    t_inicio=$(ahora_ms)
    dc "$AMB" start backend >/dev/null 2>&1
    ip_despues="$(ip_de backend)"
    echo "$(hora) docker compose start backend: nueva IP $ip_despues"
    [ "$ip_antes" != "$ip_despues" ] || fallar "No se logró cambiar la IP del backend: la prueba no es concluyente" 6
    while [ "$(docker inspect -f '{{.State.Health.Status}}' "$(contenedor backend)")" != healthy ]; do
        [ $(( $(ahora_ms) - t_inicio )) -gt 90000 ] && fallar "El backend no volvió a healthy en 90 s" 5
        sleep 1
    done
    echo "$(hora) Docker marca el backend healthy"
    # El backend está sano: Nginx debe llegar a él en poco tiempo (resolver valid=10s)
    while :; do
        pedir GET /health
        [ "$CODIGO" = 200 ] && break
        [ $(( $(ahora_ms) - t_inicio )) -gt 45000 ] && break
        sleep 1
    done
    echo "$(hora) /health a través de Nginx -> $CODIGO $(corto)"
    comprobar "Nginx llega al backend con su nueva IP (/health $CODIGO a los $(seg $(( $(ahora_ms) - t_inicio ))) s)" "$(si [ "$CODIGO" = 200 ])"
    # shellcheck disable=SC2086
    docker stop $OCUPA_IP >/dev/null 2>&1; OCUPA_IP=""
}

esperar_captura() {   # esperar_captura CARPETA FASE
    local inicio; inicio=$(date +%s)
    until [ -f "$1/listo-$2" ]; do
        if [ $(( $(date +%s) - inicio )) -gt 120 ] || [ -z "$(docker ps -q --filter "name=$CAPTURA_ACTIVA")" ]; then
            [ -f "$1/listo-$2" ] && break
            fallar "La captura '$2' no terminó (revise: docker logs $CAPTURA_ACTIVA)" 6
        fi
        sleep 0.3
    done
}

declare -A DETECCION RECUPERACION DOCKER_HEALTHY DOCKER_UNHEALTHY TOTAL_CAIDA
INICIO=$(ahora_ms)
if [ "$ESCENARIOS" = ip ]; then
    escenario_ip
    [ "$FALLOS" -eq 0 ] || fallar "$FALLOS comprobación(es) fallaron" 6
    ok "Todas las comprobaciones pasaron"
    exit 0
fi
for s in $ESCENARIOS; do escenario "$s"; done

titulo "Resumen"
printf '%-11s | %-22s | %-23s | %-24s | %-22s\n' "Escenario" "Detección /health (s)" "Recuperación /health (s)" "Backend healthy tras (s)" "Duración de la caída (s)"
for s in $ESCENARIOS; do
    l=$([ "$s" = db ] && echo A || echo B)
    printf '%-11s | %-22s | %-23s | %-24s | %-22s\n' "$l ($s)" "${DETECCION[$l]}" "${RECUPERACION[$l]}" "${DOCKER_HEALTHY[$l]}" "${TOTAL_CAIDA[$l]}"
    [ -n "${DOCKER_UNHEALTHY[$l]:-}" ] && echo "            Docker marcó el backend unhealthy a los ${DOCKER_UNHEALTHY[$l]} s"
done
echo "Duración total de la demostración: $(seg $(( $(ahora_ms) - INICIO ))) s"
[ "$FALLOS" -eq 0 ] || fallar "$FALLOS comprobación(es) fallaron" 6
ok "Todas las comprobaciones pasaron"
