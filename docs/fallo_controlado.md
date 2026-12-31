# Monitoreo y fallo controlado (etapa 6, parte 3)

Caso de prueba: **CP-DV-02** (RNF01 disponibilidad, RNF08 monitoreo). Todo lo que sigue sale de
ejecuciones reales del 2026-12-31 sobre el ambiente prod (`incidentflow-prod`, http://localhost:8088)
con `scripts/fallo_controlado.sh`. La evidencia está en `docs/evidencias/fallo_controlado/`.

## 1. Entorno y monitoreo disponible

| Elemento | Qué hace | Dónde se ve |
|---|---|---|
| `/health` | Ejecuta `SELECT 1` en PostgreSQL: 200 `{"estado":"ok","bd":"ok"}` o 503 `{"estado":"degradado","bd":"error"}` | `curl http://localhost:8088/health` (pasa por Nginx) |
| Healthcheck del backend | Docker pide `/health` cada 10 s (5 s de espera, 5 reintentos) | `./run.sh prod estado` (`healthy` o `unhealthy`) |
| Healthcheck de la BD | `pg_isready` cada 5 s | igual |
| Healthcheck del frontend | Solo pide `/` a Nginx: no comprueba el backend | igual |
| Logs | Backend: una línea JSON por petición con `request_id`, ruta, código y duración, más eventos como `bd_no_disponible`. Nginx: líneas `[error]` del proxy. Rotación de 3 archivos de 10 MB | `./run.sh prod logs backend` |
| Métricas | `/api/metricas` (solo administrador): tiempo activo, peticiones, errores 4xx y 5xx, latencia media y p95 por ruta. Viven en memoria | `metricas-*.json` en la evidencia |
| Reinicio | `restart: unless-stopped` en los tres servicios | `docker inspect -f '{{.RestartCount}}'` |

**Estado sano registrado** (ejecución de las 18:32, `despues-completo/`):

```text
/health -> 200 {"estado":"ok","bd":"ok","version":"1.0.0","entorno":"produccion","tiempo_activo_s":299.3}
SERVICE    STATE     STATUS
backend    running   Up 5 minutes (healthy)
db         running   Up 5 minutes (healthy)
frontend   running   Up 9 minutes (healthy)
Métricas (200): tiempo activo 300.5 s, 39 peticiones, 0 errores 4xx, 0 errores 5xx
```

Un registro normal del backend (`docker logs`, 18:35):
`{"nivel": "INFO", "logger": "incidentflow.app", "mensaje": "Petición atendida", "request_id": "1e77f7e3...", "evento": "peticion", "metodo": "GET", "ruta": "/health", "codigo": 200, "duracion_ms": 2.23}`.

## 2. Cómo se mide

El script crea un usuario de control (clave aleatoria, solo en memoria), inicia sesión y crea una
incidencia de control. Luego, por escenario:

1. **Fallo:** `docker stop` del contenedor y consulta de `/health` cada 0.5 s.
   **Tiempo de detección** = desde la orden `docker stop` hasta la primera respuesta distinta de 200.
2. Consulta lo que recibe el usuario (listado con sesión, inicio de sesión, página principal) y,
   con `--capturas`, el navegador real (Chromium de la imagen de Playwright, en la red del ambiente).
3. Guarda los logs desde el momento del fallo y comprueba que Docker no reinició el contenedor.
4. **Restauración:** `docker compose start` del servicio.
   **Tiempo de recuperación** = desde la orden hasta el primer `/health` 200. Aparte se mide cuándo
   Docker vuelve a marcar el backend `healthy`.
5. Verifica que la sesión iniciada antes del fallo sigue válida, que la incidencia de control
   conserva su título y que el total de incidencias no cambió.

## 3. Resultados

Ejecución completa de las 18:32 (`--completo --capturas`) y demostración en vivo de las 18:34
(sin opciones). Las dos con las correcciones de DEF-013 y DEF-014.

| Escenario | Detección por `/health` | Qué recibe el usuario | Recuperación `/health` 200 | Backend `healthy` | ¿Datos intactos? | Recuperación |
|---|---|---|---|---|---|---|
| A. BD detenida (completa) | 4.8 s (503) | API 503 "El servicio no está disponible temporalmente. Intente de nuevo en unos minutos." | 2.5 s | 6.3 s | Sí: 18 y 18 incidencias, control intacto, sesión válida | Necesita intervención para encender la BD; el backend reconecta solo |
| A. BD detenida (en vivo) | 4.6 s | igual | 1.9 s | 2.7 s | Sí | igual |
| B. Backend detenido (completa) | 5.5 s (502 de Nginx) | Interfaz: el mismo mensaje; Nginx sigue sirviendo la aplicación (200 en `/`) | 5.4 s | 7.7 s | Sí: 19 y 19, control intacto, sesión válida | Necesita intervención para encender el backend; Nginx lo encuentra solo |
| B. Backend detenido (en vivo) | 4.7 s | igual | 5.6 s | 8.1 s | Sí | igual |
| C. Backend vuelve con otra IP | No aplica | Antes de DEF-014: 502 indefinido | 8.9 s (antes: seguía en 502 a los 46.2 s) | 7 s | No aplica | Sola, desde la corrección de DEF-014 |
| D. El proceso del backend termina sin `docker stop` | 502 en 1 s | 502 durante unos 5 s | 6 s | 7 s | No aplica | **Sola**: Docker lo reinició (`RestartCount` 0 a 1) |

Detección por Docker en el escenario A: el backend siguió `healthy` **69.6 s** después de detener la
base de datos (ejecución completa; 63.7 y 68.4 s en ejecuciones anteriores), mientras `/health` ya
respondía 503 a los 4.8 s. La demostración en vivo completa (A y B) duró **64.7 s** (73 s de reloj
contando la preparación). Con capturas del navegador (ejecución de las 18:12) duró 97 s (104 s de reloj).

### Escenario A: base de datos detenida

- **Detección.** A las 18:32:26 `docker stop incidentflow-prod-db-1`; a las 18:32:31 `/health` ->
  `503 {"estado":"degradado","bd":"error"}`. Cada `/health` fallido tarda unos 3.3 s
  (`"duracion_ms": 3358.41` en el log), que es lo que tarda en fallar la conexión a `db`.
- **Usuario.** Listado e inicio de sesión: `503 {"error":"servicio_no_disponible","detalle":"El servicio no está disponible temporalmente. Intente de nuevo en unos minutos."}`.
  La página sigue cargando (Nginx responde 200 en `/`) y el listado muestra ese aviso
  (`despues-completo/escenario-A/escenario-A-2-caida.png`).
- **Logs.** Backend: `"nivel": "ERROR", "logger": "incidentflow.errores", "mensaje": "La base de datos no responde", "evento": "bd_no_disponible", "metodo": "GET", "ruta": "/api/incidencias"`.
  PostgreSQL: `LOG:  database system is shut down`.
- **Docker.** `db` queda `exited` con 0 reinicios; el backend sigue `running` y pasa a `unhealthy` a
  los 69.6 s, pero Docker **no lo reinicia** (no hace falta: el problema no es suyo).
- **Restauración.** 18:33:40 `docker compose start db`; 18:33:43 `/health` 200. El backend
  **no se reinició**: su tiempo activo siguió contando (386.8 s) y el pool de conexiones abrió
  conexiones nuevas solo. Las métricas registran el episodio: 11 errores 5xx.

### Escenario B: backend detenido

- **Detección.** 18:34:02 `docker stop incidentflow-prod-backend-1`; 18:34:08 `/health` -> 502 de Nginx.
- **Usuario.** La aplicación React sigue cargando desde Nginx; las llamadas a la API reciben la
  página HTML de 502 y la interfaz muestra "El servicio no está disponible temporalmente. Intente de
  nuevo en unos minutos." (`despues-completo/escenario-B/escenario-B-2-caida.png`).
- **Logs.** El backend no registra nada (está apagado). Nginx:
  `[error] ... backend could not be resolved (110: Operation timed out) ... request: "GET /api/incidencias?pagina=1&tamano=10"`.
- **Docker.** `backend` queda `exited` con 0 reinicios. El frontend sigue `healthy`: su healthcheck
  solo comprueba que Nginx sirve archivos.
- **Restauración.** 18:34:29 `docker compose start backend`; 18:34:34 `/health` 200 con
  `tiempo_activo_s` 0.2 (proceso nuevo). Las métricas empiezan de cero (4 peticiones a los 5.3 s),
  porque viven en memoria. La sesión iniciada antes del fallo sigue válida: el JWT no depende del
  proceso y la lista de tokens revocados está en PostgreSQL.

## 4. Qué se recupera solo y qué necesita intervención

| Situación | ¿Se recupera solo? | Evidencia |
|---|---|---|
| La BD vuelve a estar disponible | **Sí**: el backend reconecta sin reiniciarse | A: `/health` 200 a los 1.9 a 2.5 s de encender la BD, tiempo activo continuo |
| El backend vuelve, aunque sea con otra IP | **Sí**, desde la corrección de DEF-014 | C: 200 a los 8.9 s con la IP nueva |
| El proceso del backend termina (caída real) | **Sí**: `restart: unless-stopped` lo reinicia | D: `RestartCount` 1 y `/health` 200 a los 6 s (`reinicio-automatico.txt`) |
| Un contenedor detenido a mano (`docker stop`) | **No**: Docker respeta la orden y no lo reinicia | A y B: `exited`, 0 reinicios, comprobado por el script |
| Un contenedor `unhealthy` | **No**: Docker solo lo marca; no reinicia por un healthcheck fallido | A: backend `unhealthy` y `running`, 0 reinicios |
| Las métricas tras reiniciar el backend | **No**: se pierden, viven en memoria | B: métricas desde cero |

La intervención es la misma en los dos casos: `docker compose start <servicio>`, o simplemente
`./run.sh prod`, que enciende todo lo que esté detenido (comprobado con la BD detenida).

## 5. Defectos encontrados

- **DEF-013 (Media).** Con la BD caída la API respondía 500 "Error interno del servidor" y el log lo
  trataba como error del código; con el backend caído la interfaz decía "Error inesperado del
  servidor (504)". Ahora: 503 con mensaje de indisponibilidad temporal y evento `bd_no_disponible`;
  el frontend convierte un 502, 503 o 504 de Nginx en el mismo mensaje. Regresiones: CP-DV-07 y
  CP-FE-11. Evidencia del antes: `antes-DEF-013/`.
- **DEF-014 (Alta).** Nginx resolvía `backend` una sola vez al arrancar: si el backend volvía con otra
  IP, respondía 502 indefinidamente aunque el backend estuviera sano. Ahora usa el DNS interno de
  Docker con `valid=10s`. Regresión: `scripts/fallo_controlado.sh ip` (CP-DV-08). Evidencia:
  `regresion-DEF-014/antes.txt` y `despues.txt`.

Detalle completo en `docs/defectos.md`.

## 6. Guion de la demostración en vivo (menos de 2 minutos)

Antes de la defensa: `./run.sh prod`, abrir http://localhost:8088 con una sesión iniciada y tener
una terminal de Git Bash en la raíz del proyecto.

| Momento | Qué se hace | Qué se dice |
|---|---|---|
| 0:00 | `scripts/fallo_controlado.sh` | "El script registra el estado sano: `/health`, los contenedores y las métricas, y crea una incidencia de control." |
| 0:10 | Escenario A: detiene la BD | "`/health` lo detecta en unos 5 segundos con 503. Docker todavía dice `healthy`: el healthcheck de la aplicación es más rápido." |
| 0:15 | Recargar el navegador | "El usuario ve que el servicio no está disponible temporalmente, no un error técnico. La página sigue cargando porque Nginx está vivo." |
| 0:20 | Logs en pantalla | "El backend registra `bd_no_disponible` con su `request_id`; PostgreSQL, que se apagó." |
| 0:25 | El script comprueba los reinicios | "Docker no lo reinicia porque lo detuvimos a mano: `unless-stopped` respeta esa orden. Esto necesita intervención." |
| 0:30 | `docker compose start db` | "En unos 2 segundos `/health` vuelve a 200. El backend no se reinició: reconecta solo. La incidencia de control y la sesión siguen." |
| 0:40 | Escenario B: detiene el backend | "Ahora Nginx responde 502 y registra que no encuentra el backend. El usuario ve el mismo aviso claro." |
| 1:00 | Restauración del backend | "En unos 5 segundos vuelve. Las métricas empiezan de cero porque son en memoria; los datos están en PostgreSQL y no se pierden." |
| 1:10 | Resumen del script | "Tabla con detección y recuperación. Si algo falla o pulsamos Ctrl+C, el script siempre enciende lo que detuvo." |

Para mostrar el navegador sin cambiar de ventana: `scripts/fallo_controlado.sh --capturas`
(unos 105 s). Para explicar la diferencia con Docker: `scripts/fallo_controlado.sh bd --completo`.

## 7. Garantía de restauración

- La trampa `EXIT` del script enciende los servicios detenidos **antes** de escribir cualquier
  mensaje, ignora Ctrl+C y SIGPIPE mientras restaura y, si `/health` no vuelve a 200, reinicia el
  frontend.
- Probado: Ctrl+C (SIGINT al grupo de procesos) durante el escenario A y SIGTERM durante el
  escenario B; en los dos casos el servicio detenido volvió y `/health` respondió 200. Una primera
  versión **no** restauraba con Ctrl+C: la señal también terminaba el `tee` que guarda la salida y el
  primer mensaje de la restauración cortaba el script. Se corrigió antes de entregar el script, por
  eso no figura como defecto del sistema.
- Si la ventana se cierra a la fuerza (el proceso muere sin poder ejecutar la trampa), `./run.sh prod`
  enciende lo que haya quedado detenido.

## 8. Limitaciones

- Todo corre en un solo equipo con Docker Desktop: "otro servidor" no existe; un fallo de red real o
  de disco no se simuló.
- Los tiempos son de una ejecución por modo y dependen del equipo; varían unos segundos entre
  ejecuciones (por ejemplo, el `unhealthy` de Docker llegó a los 63.7, 68.4 y 69.6 s).
- El escenario C fuerza el cambio de IP con contenedores temporales; en la práctica ocurre cuando
  otro contenedor toma la dirección libre mientras el backend está detenido.
- El healthcheck del frontend no detecta que el backend cayó; el monitoreo debe mirar `/health`
  a través de Nginx, como hace el script y el pipeline.
- Las métricas se pierden al reiniciar el backend y son por proceso (ver `docs/rendimiento.md`,
  "Crecer con más contenedores del backend").
