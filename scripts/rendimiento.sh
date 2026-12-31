#!/usr/bin/env bash
# Pruebas de rendimiento con JMeter 5.6.3 (CP-PR-01 carga y CP-PR-02 estrés).
#
# Uso:   scripts/rendimiento.sh carga              20 usuarios durante 3 minutos (RNF02)
#        scripts/rendimiento.sh estres             escalones de 20, 40 y 60 usuarios
#        scripts/rendimiento.sh niveles 100 150    escalones a elección (prueba extra)
#        scripts/rendimiento.sh resumen [--comparar EJEC_ANTES EJEC_DESPUES]   regenera el resumen
#        scripts/rendimiento.sh detener            apaga el ambiente (sin borrar su volumen)
# Variables opcionales: JMETER_HOME (por defecto C:\herramientas\apache-jmeter-5.6.3),
#   DURACION (180 s por nivel), RAMPA (20 s), PAUSA (60 s entre niveles),
#   SALIDA_BASE (carpeta de resultados, por defecto rendimiento/resultados).
# Salida: 0 bien, 2 falta Docker, Java o JMeter, 4 el ambiente no arranca, 5 salud fallida,
#         6 JMeter falló, 7 datos de prueba no se pudieron preparar.
#
# Qué hace:
#   1. Crea .env.rendimiento (ignorado por git) con secretos aleatorios, si no existe.
#   2. Levanta el ambiente aislado incidentflow-rendimiento (imágenes y límites de producción,
#      volumen propio, puerto 127.0.0.1:8090).
#   3. Registra 60 usuarios de carga por la API y carga 3000 incidencias sintéticas (una sola vez).
#   4. Por cada nivel ejecuta JMeter en modo consola y mide CPU y memoria con docker stats.
#   5. Escribe rendimiento/resultados/<fecha>/ (JTL, reportes HTML y recursos) y el resumen.
set -Eeuo pipefail
RAIZ="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
# shellcheck source=scripts/comun.sh
source "$RAIZ/scripts/comun.sh"
cd "$RAIZ"

AMB="rendimiento"
ENV_ARCHIVO=".env.$AMB"
URL="http://127.0.0.1:8090"
DURACION="${DURACION:-180}"
RAMPA="${RAMPA:-20}"
PAUSA="${PAUSA:-60}"
USUARIOS_CARGA=60
INCIDENCIAS_OBJETIVO=3000
JMETER_HOME="${JMETER_HOME:-C:\\herramientas\\apache-jmeter-5.6.3}"
SALIDA_BASE="${SALIDA_BASE:-rendimiento/resultados}"

uso() { sed -n '3,10p' "$0" | sed 's/^# \{0,1\}//'; exit 1; }
[ $# -ge 1 ] || uso
ACCION="$1"; shift

# --- Preparación --------------------------------------------------------------

secreto() { openssl rand -hex "$1" 2>/dev/null || head -c "$1" /dev/urandom | od -An -tx1 | tr -d ' \n'; }

crear_env() {
    [ -f "$ENV_ARCHIVO" ] && return
    umask 077
    cat > "$ENV_ARCHIVO" <<EOF
# Generado por scripts/rendimiento.sh el $(date '+%Y-%m-%d %H:%M'). No subir a GitHub.
ENTORNO=produccion
POSTGRES_USER=incidentflow
POSTGRES_PASSWORD=$(secreto 16)
POSTGRES_DB=incidentflow_rendimiento
JWT_SECRET=$(secreto 32)
JWT_EXPIRA_MINUTOS=60
BCRYPT_RONDAS=12
ADMIN_EMAIL=admin@example.com
ADMIN_CLAVE=$(secreto 8)
ADMIN_NOMBRE=Administrador
LOG_NIVEL=INFO
DOCS_HABILITADOS=false
CORS_ORIGENES=
FRONTEND_PUERTO=8090
# Clave común de los usuarios de carga (cargaN@example.com); solo vive en este archivo
CARGA_CLAVE=$(secreto 12)
EOF
    ok "$ENV_ARCHIVO creado con secretos aleatorios"
}

verificar_jmeter() {
    command -v java >/dev/null 2>&1 || fallar "Falta Java (JMeter lo necesita)" 2
    JMETER_JAR="$JMETER_HOME\\bin\\ApacheJMeter.jar"
    [ -f "$(cygpath -u "$JMETER_JAR" 2>/dev/null || echo "$JMETER_JAR")" ] \
        || fallar "No se encontró JMeter en $JMETER_HOME (defina JMETER_HOME)" 2
    ok "JMeter: $JMETER_HOME"
}

levantar() {
    titulo "Ambiente aislado incidentflow-$AMB"
    dc "$AMB" up -d --build --wait --wait-timeout 240 || { dc "$AMB" logs --tail 40; fallar "El ambiente no arrancó" 4; }
    esperar_salud "$URL/health" 60 >/dev/null || fallar "La salud de $URL/health no es correcta" 5
    ok "Ambiente sano en $URL"
}

preparar_datos() {
    titulo "Datos de prueba"
    local clave codigo creados=0 i
    clave="$(leer_var "$AMB" CARGA_CLAVE)"
    for i in $(seq 1 "$USUARIOS_CARGA"); do
        # Sin "-o /dev/null": con MSYS_NO_PATHCONV, curl no entiende esa ruta (DEF-005).
        # Se toma la última línea de la salida, que es el código HTTP.
        codigo="$(curl -s -w '\n%{http_code}' --max-time 15 -X POST "$URL/api/auth/registro" \
            -H 'Content-Type: application/json' \
            --data "{\"nombre\":\"Usuario de carga $i\",\"email\":\"carga$i@example.com\",\"clave\":\"$clave\"}" | tail -n 1)" || codigo=000
        case "$codigo" in
            201) creados=$((creados + 1)) ;;
            409) ;;   # ya existía de una ejecución anterior
            *) fallar "No se pudo registrar carga$i@example.com (HTTP $codigo)" 7 ;;
        esac
    done
    ok "Usuarios de carga: $USUARIOS_CARGA ($creados nuevos)"

    local existentes
    existentes="$(dc "$AMB" exec -T db sh -c 'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB" -tAc "SELECT count(*) FROM incidencias"' | tr -d '\r ')"
    if [ "${existentes:-0}" -ge "$INCIDENCIAS_OBJETIVO" ]; then
        ok "Incidencias ya cargadas: $existentes"
    else
        info "Cargando $INCIDENCIAS_OBJETIVO incidencias sintéticas..."
        dc "$AMB" exec -T db sh -c 'psql -q -U "$POSTGRES_USER" -d "$POSTGRES_DB"' < rendimiento/datos_sinteticos.sql \
            || fallar "No se pudieron cargar las incidencias" 7
    fi
}

# --- Medición -----------------------------------------------------------------

# muestrear_recursos ARCHIVO: docker stats cada ~2 s hasta que se cree ARCHIVO.fin
muestrear_recursos() {
    local archivo="$1"
    echo "marca,contenedor,cpu,memoria" > "$archivo"
    while [ ! -f "$archivo.fin" ]; do
        docker stats --no-stream --format '{{.Name}},{{.CPUPerc}},{{.MemUsage}}' \
            "incidentflow-$AMB-backend-1" "incidentflow-$AMB-db-1" "incidentflow-$AMB-frontend-1" 2>/dev/null \
            | sed "s/^/$(date +%s),/" >> "$archivo" || true
    done
    rm -f "$archivo.fin"
}

ejecutar_nivel() {
    local usuarios="$1" dir="$2/$1-usuarios" props
    mkdir -p "$dir"
    titulo "Nivel: $usuarios usuarios, $DURACION s (rampa $RAMPA s)"
    # La clave va en un archivo de propiedades temporal, no en la línea de comandos
    props="$dir/clave.properties"
    ( umask 077; printf 'clave=%s\n' "$(leer_var "$AMB" CARGA_CLAVE)" > "$props" )
    muestrear_recursos "$dir/recursos.csv" &
    local muestreo=$!
    local estado=0
    java -Xms512m -Xmx1g -jar "$JMETER_JAR" -n \
        -t rendimiento/plan_listado.jmx \
        -q "$props" \
        -l "$dir/resultados.jtl" -j "$dir/jmeter.log" \
        -Jusuarios="$usuarios" -Jduracion="$DURACION" -Jrampa="$RAMPA" -Jpuerto=8090 \
        -Jjmeter.save.saveservice.output_format=csv \
        -Jjmeter.reportgenerator.sample_filter="^Listado de incidencias$" \
        -Jjmeter.reportgenerator.overall_granularity=5000 \
        -Jjmeter.reportgenerator.report_title="IncidentFlow: listado con $usuarios usuarios" \
        -e -o "$dir/reporte" || estado=$?
    touch "$dir/recursos.csv.fin"; wait "$muestreo" || true
    rm -f "$props"
    [ "$estado" -eq 0 ] || fallar "JMeter terminó con código $estado (ver $dir/jmeter.log)" 6
    ok "Nivel de $usuarios usuarios terminado: $dir"
}

ejecutar_niveles() {
    local dir
    dir="$SALIDA_BASE/$(date '+%Y%m%d-%H%M')-$1"; shift
    local primero=1 n
    for n in "$@"; do
        if [ "$primero" -eq 0 ]; then info "Pausa de $PAUSA s entre niveles..."; sleep "$PAUSA"; fi
        primero=0
        ejecutar_nivel "$n" "$dir"
    done
    resumir
}

resumir() {
    titulo "Resumen"
    PYTHONIOENCODING=utf-8 python rendimiento/resumen.py "$SALIDA_BASE" "$SALIDA_BASE/resumen.md" "$@"
}

case "$ACCION" in
    carga|estres|niveles)
        verificar_docker; verificar_jmeter; crear_env; levantar; preparar_datos
        case "$ACCION" in
            carga)   ejecutar_niveles carga 20 ;;
            estres)  ejecutar_niveles estres 20 40 60 ;;
            niveles) [ $# -ge 1 ] || uso; ejecutar_niveles extra "$@" ;;
        esac ;;
    resumen) resumir "$@" ;;
    detener) verificar_docker; dc "$AMB" down; ok "Ambiente detenido (el volumen de datos se conserva)" ;;
    *) uso ;;
esac
