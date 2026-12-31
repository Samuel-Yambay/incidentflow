# Evidencia de monitoreo y fallo controlado (CP-DV-02)

Análisis completo: [docs/fallo_controlado.md](../../fallo_controlado.md). Todas las carpetas salen de
`scripts/fallo_controlado.sh` sobre el ambiente prod el 2026-12-31.

| Contenido | Qué es |
|---|---|
| `antes-DEF-013/` | Ejecución de las 18:01 (`ambos --completo --capturas`) con el código anterior: la API responde 500 "Error interno del servidor" con la BD caída y la interfaz muestra "Error inesperado del servidor (504)" con el backend caído |
| `despues-completo/` | Ejecución de las 18:32 (`ambos --completo --capturas`) con DEF-013 y DEF-014 corregidos. Es la evidencia principal |
| `demostracion-en-vivo/` | Ejecución de las 18:34 sin opciones, como en la defensa: 64.7 s |
| `demostracion-con-capturas-1812.txt` | Salida de la ejecución de las 18:12 con `--capturas`: 97 s |
| `regresion-DEF-014/antes.txt` y `despues.txt` | Escenario C (`scripts/fallo_controlado.sh ip`) antes y después de corregir Nginx |
| `reinicio-automatico.txt` | Escenario D: el proceso del backend termina sin `docker stop` y Docker lo reinicia solo |

Dentro de cada ejecución:

| Archivo | Contenido |
|---|---|
| `salida.txt` | Todo lo que mostró el script, con horas, códigos HTTP, tiempos y comprobaciones |
| `ps-<escenario>-<fase>.txt` | `docker compose ps` en cada fase: sano, caída, `unhealthy` y restaurado |
| `metricas-<escenario>-<fase>.json` | `/api/metricas` completo antes del fallo y después de restaurar (solo en las ejecuciones finales) |
| `escenario-X/logs-*.txt` | Logs del backend, de Nginx y de PostgreSQL desde el momento del fallo |
| `escenario-X/escenario-X-<fase>.png` | Capturas del navegador: sano, durante la caída y restaurado |
| `escenario-X/escenario-X-<fase>.txt` | Texto visible en la pantalla en esa captura |

No contienen contraseñas ni tokens: el usuario de control usa una clave aleatoria que nunca se
escribe, el script oculta cualquier respuesta con token y se buscaron en todos los archivos las
claves de `.env.prod` y el prefijo de los JWT, sin coincidencias.
