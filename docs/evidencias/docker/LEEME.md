# Evidencia de Docker (Actividad 5 DevOps)

Salidas reales de los comandos mínimos sobre el ambiente prod de IncidentFlow
(`incidentflow-prod`), tomadas el 2026-12-31 entre las 18:44 y las 18:46. Cada archivo empieza con
la fecha, el comando exacto y termina con su código de salida (todos 0).

| Archivo | Comando | Qué muestra |
|---|---|---|
| `01-docker-build-backend.txt` | `docker build --target prod -t incidentflow-prod-backend ./backend` | Construcción multietapa del backend (etapa `prod`); las capas sin cambios salen de la caché |
| `02-docker-build-frontend.txt` | `docker build --target prod -t incidentflow-prod-frontend ./frontend` | Construcción del frontend: compila React con Vite y lo copia a Nginx |
| `03-docker-images.txt` | `docker images` | Imágenes resultantes: backend 307 MB, frontend 102 MB, postgres:16-alpine |
| `04-compose-config.txt` | `docker compose ... config` | Configuración final combinada (`compose.yaml` + `compose.prod.yaml` + `.env.prod`) |
| `05-compose-down.txt` | `docker compose ... down` | Detiene y elimina contenedores y red. **Sin `-v`**: el volumen de datos se conserva |
| `06-compose-up.txt` | `docker compose ... up -d --wait` | Levanta los tres servicios en orden (BD, backend, frontend) y espera a que estén `healthy` |
| `07-compose-ps.txt` | `docker compose ... ps` | Los tres contenedores `healthy`; solo el frontend publica un puerto (8088) |
| `08-health.txt` | `curl http://localhost:8088/health` | 200 `{"estado":"ok","bd":"ok",...}` a través de Nginx |
| `09-compose-logs.txt` | `docker compose ... logs --tail 15` | Arranque de PostgreSQL, migraciones del backend y logs JSON por petición |
| `10-docker-stats.txt` | `docker stats --no-stream` | CPU, memoria frente al límite (512 MiB, 512 MiB y 128 MiB), red, disco y procesos |
| `11-volumen.txt` | `docker volume inspect incidentflow-prod_datos-prod` | El volumen existe desde el 2026-12-28: sobrevivió al `down` |
| `12-persistencia.txt` | `psql ... SELECT count(*) FROM incidencias` | 21 incidencias después de `down` y `up -d`: los datos se conservaron |

El orden fue build, images, config, down, up, ps, logs y stats: el `down` se hizo con prod
encendido y después se volvió a levantar, para demostrar que los datos persisten y dejar prod
funcionando.

**Secretos.** `docker compose config` muestra las variables ya resueltas. Los valores de
`POSTGRES_PASSWORD`, `JWT_SECRET` y `ADMIN_CLAVE` (también dentro de `DATABASE_URL`) se
reemplazaron por `***OCULTO (VARIABLE)***` (4 reemplazos) antes de guardar los archivos. Se verificó
que ninguna de esas claves aparece en esta carpeta. El resto de la salida no se modificó, salvo los
finales de línea.
