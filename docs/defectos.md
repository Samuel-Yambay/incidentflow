# Registro de defectos de IncidentFlow

Solo se registran defectos reales detectados en ejecuciones. Severidad: Crítica, Alta, Media, Baja.
Estado: Abierto, En corrección, Corregido, Verificado, Cerrado. "Cerrado (mitigado)" indica que se
agregó una defensa y se verificó, pero la causa no se demostró.

## Resumen

| ID | Descripción breve | Severidad | Componente | Estado | Detectado |
|---|---|---|---|---|---|
| DEF-001 | Los datos de prueba usaban correos con dominio reservado `.test` | Media | Pruebas de integración | Cerrado | 2026-12-28 |
| DEF-002 | El `request_id` se perdía en los logs formateados después de la petición | Media | Backend, logs (RNF08) | Cerrado | 2026-12-28 |
| DEF-003 | Los logs perdían las tildes en Windows al redirigir la salida | Baja | Backend, logs (RNF08) | Cerrado | 2026-12-28 |
| DEF-004 | Tras registrarse, un login fallido mostraba a la vez "Cuenta creada" y el error | Baja | Frontend, pantalla de login (RF02) | Cerrado | 2026-12-28 |
| DEF-005 | test.sh no podía leer las respuestas HTTP en Git Bash (falso negativo) | Media | Scripts de pruebas | Cerrado | 2026-12-28 |
| DEF-006 | Las rutas inexistentes respondían `{"detail"}` en lugar del formato de error del proyecto | Baja | Backend, manejo de errores | Cerrado | 2026-12-28 |
| DEF-007 | Carrera de `grep -q` en tuberías con `pipefail` (falsos fallos intermitentes) | Media | Scripts (salud y verificación) | Cerrado | 2026-12-28 |
| DEF-008 | Rechazo intermitente de GHCR (`denied`) al publicar; causa no demostrada | Media | Pipeline, entrega controlada | Cerrado (mitigado) | 2026-12-28 |
| DEF-009 | El resumen decía "Imágenes publicadas" aunque la publicación fallara | Media | Pipeline, reporte | Cerrado | 2026-12-28 |
| DEF-010 | Tras iniciar sesión, a veces no se volvía a la página protegida que se había pedido | Media | Frontend, pantalla de login (RF02) | Cerrado | 2026-12-31 |
| DEF-011 | Las tablas con desplazamiento horizontal no se podían enfocar ni desplazar con el teclado | Media | Frontend, accesibilidad (usabilidad) | Cerrado | 2026-12-31 |
| DEF-012 | Con 150 usuarios o más la API se bloqueaba (pool de hilos contra pool de conexiones) y fallaban las consultas | Alta | Backend, concurrencia (RNF01, RNF02) | Cerrado | 2026-12-31 |
| DEF-013 | Con un servicio caído el usuario veía "Error interno del servidor" o "Error inesperado del servidor (504)" en lugar de un aviso de indisponibilidad temporal | Media | Backend y frontend, manejo de errores (RNF01, RNF08) | Cerrado | 2026-12-31 |
| DEF-014 | Si el backend volvía con otra IP, Nginx seguía enviando a la vieja y respondía 502 aunque el backend estuviera sano | Alta | Frontend, Nginx (RNF01) | Cerrado | 2026-12-31 |
| DEF-015 | Al asignar un responsable o cambiar el estado con la edición abierta, el formulario se cerraba y lo escrito se perdía sin aviso | Media | Frontend, detalle de incidencia (RF05, RF06) | Cerrado | 2026-12-31 |

## Detalle

### DEF-001: correos de prueba con dominio reservado

| Campo | Valor |
|---|---|
| Descripción | Las pruebas de integración registraban usuarios con correos `@incidentflow.test`. La librería `email-validator` (usada por Pydantic `EmailStr`) rechaza `.test` porque es un dominio reservado de uso especial. |
| Severidad | Media: bloqueaba la mayoría de las pruebas de integración, aunque el producto se comportaba correctamente. |
| Pasos para reproducir | 1. Levantar PostgreSQL de pruebas. 2. Ejecutar `pytest --requiere-bd`. 3. Revisar `test_registro_con_email_repetido_responde_409`. |
| Resultado esperado | `POST /api/auth/registro` con datos válidos responde 201. |
| Resultado obtenido | 422 con el mensaje "The part after the @-sign is a special-use or reserved name that cannot be used with email". En la primera ejecución completa fallaron 41 de 194 pruebas; las trazas mostraron dos causas: este defecto y DEF-002. |
| Estado | Cerrado |
| Acción correctiva | Se cambiaron los correos de prueba a `@example.com`, dominio reservado para documentación (RFC 2606) que el validador acepta. Al corregirlo quedó un correo en mayúsculas sin cambiar (`Ana@Test.local`) y falló 1 prueba OO. Se corrigió también. |
| Verificación | Ejecución completa: 194 aprobadas, 0 fallidas. |
| Lección | Los datos de prueba también deben respetar las reglas de validación del sistema. |

### DEF-002: request_id perdido en logs

| Campo | Valor |
|---|---|
| Descripción | El formateador JSON leía el `request_id` desde una variable de contexto en el momento de *formatear* el log, no en el de *crearlo*. Si un manejador formatea después de terminada la petición (manejador asíncrono, captura de pruebas), el identificador aparece como `"-"` y se pierde la correlación de eventos (RNF08). |
| Severidad | Media: afecta el diagnóstico de errores en producción. |
| Pasos para reproducir | 1. Enviar `GET /api/incidencias/1` con la cabecera `X-Request-ID: prueba-123` y sin token. 2. Capturar el registro del log y formatearlo después de la petición. |
| Resultado esperado | El JSON del log contiene `"request_id": "prueba-123"`. |
| Resultado obtenido | `"request_id": "-"` (prueba `test_cada_peticion_se_registra_con_request_id`). |
| Estado | Cerrado |
| Acción correctiva | En `app/nucleo/registro.py` se instaló una fábrica de registros (`logging.setLogRecordFactory`) que guarda el `request_id` en cada registro al crearlo. Se agregó la prueba de regresión `test_request_id_se_conserva_aunque_se_formatee_despues`. |
| Verificación | Ambas pruebas aprobadas en la ejecución completa (196 aprobadas). |

### DEF-003: tildes ilegibles en logs en Windows

| Campo | Valor |
|---|---|
| Descripción | Al ejecutar Uvicorn en Windows redirigiendo la salida a un archivo, Python usa la codificación cp1252 y los mensajes con tilde quedan ilegibles al leerlos como UTF-8. |
| Severidad | Baja: no ocurre en los contenedores Linux, pero sí en el ambiente de desarrollo local. |
| Pasos para reproducir | 1. `uvicorn app.main:crear_app --factory > log.txt`. 2. Llamar a `/health`. 3. Abrir el archivo como UTF-8. |
| Resultado esperado | `"mensaje": "Aplicación iniciada"` |
| Resultado obtenido | `"mensaje": "Aplicaci�n iniciada"`; el carácter `ó` se escribió como el byte `F3` (cp1252). |
| Estado | Cerrado |
| Acción correctiva | La función `_forzar_utf8` en `app/nucleo/registro.py` reconfigura la salida a UTF-8 al iniciar. Se agregó la prueba de regresión `test_salida_de_logs_se_fuerza_a_utf8`. |
| Verificación | Se reinició Uvicorn y el archivo muestra "Aplicación iniciada" y "Petición atendida" correctamente. |

### DEF-004: avisos contradictorios en el login después del registro

| Campo | Valor |
|---|---|
| Descripción | Después de crear la cuenta, la aplicación lleva al login con el aviso "Cuenta creada. Ya puede iniciar sesión.". Si el usuario escribe mal la contraseña, el aviso verde sigue visible junto al mensaje de error rojo. El usuario recibe dos mensajes contradictorios. |
| Severidad | Baja: no afecta datos ni seguridad, pero confunde al usuario (usabilidad). |
| Pasos para reproducir | 1. Abrir `/registro` y crear una cuenta válida. 2. En el login, escribir el email y una contraseña incorrecta. 3. Pulsar "Iniciar sesión". |
| Resultado esperado | Solo se muestra "Email o contraseña incorrectos". |
| Resultado obtenido | Se muestran "Cuenta creada. Ya puede iniciar sesión." y "Email o contraseña incorrectos" al mismo tiempo. Detectado en la revisión exploratoria en el navegador, con el backend real. |
| Estado | Cerrado |
| Acción correctiva | En `frontend/src/paginas/Acceso.jsx` el aviso de cuenta creada solo se muestra si no hay error. Se agregó la prueba de regresión "regresión DEF-004" (caso CP-FE-06). |
| Verificación | Sin la corrección la prueba de regresión falla; con la corrección pasa. Suite completa del frontend: 57 aprobadas. |

### DEF-005: test.sh no podía leer las respuestas HTTP en Git Bash

| Campo | Valor |
|---|---|
| Descripción | La etapa "sistema" de `test.sh` guardaba cada respuesta HTTP en un archivo temporal creado con `mktemp` (`/tmp/...`). `scripts/comun.sh` define `MSYS_NO_PATHCONV=1` para que Git Bash no altere las rutas que se pasan a Docker. Por eso `curl`, que en Git Bash es un programa de Windows, recibía la ruta `/tmp/...` sin traducir, no podía escribir el archivo y terminaba con error. |
| Severidad | Media: la verificación de los contenedores fallaba aunque el sistema funcionaba (falso negativo). |
| Pasos para reproducir | 1. `./setup.sh`. 2. `./test.sh sistema` en Git Bash sobre Windows. |
| Resultado esperado | Las comprobaciones HTTP pasan: `/health` 200, la app React 200, la API sin token 401. |
| Resultado obtenido | 5 de 6 comprobaciones fallaron con códigos como `200000` y cuerpo vacío. El código HTTP era el correcto, pero `curl` falló al escribir y el `|| echo 000` se pegó al código. |
| Estado | Cerrado |
| Acción correctiva | `comprobar()` en `test.sh` ya no usa archivos temporales: pide a `curl` el cuerpo y el código en una sola salida y los separa con expansiones de Bash. |
| Verificación | `./test.sh sistema` ejecutado de nuevo: las comprobaciones HTTP pasan, y aparece el defecto real DEF-006. |
| Lección | Un script de pruebas también puede fallar; ante un resultado raro hay que revisar primero la herramienta. |

### DEF-006: las rutas inexistentes de la API no usaban el formato de error del proyecto

| Campo | Valor |
|---|---|
| Descripción | Una ruta que no existe (por ejemplo `/api/no-existe`) o un método no permitido respondían con el formato por defecto de FastAPI, `{"detail": "Not Found"}`. No cumplían el formato documentado en la arquitectura, `{"error": "<codigo>", "detalle": "<mensaje>"}`, que el frontend usa para mostrar mensajes. |
| Severidad | Baja: el código HTTP era correcto, pero el contrato de la API no era uniforme. |
| Pasos para reproducir | 1. `./run.sh test`. 2. `curl http://localhost:8089/api/no-existe`. |
| Resultado esperado | HTTP 404 con `{"error": "ruta_no_encontrada", "detalle": "La ruta solicitada no existe"}`. |
| Resultado obtenido | HTTP 404 con `{"detail":"Not Found"}`. Detectado por la etapa "sistema" de `test.sh`. |
| Estado | Cerrado |
| Acción correctiva | `app/nucleo/manejadores.py` registra un manejador para `HTTPException` de Starlette: traduce el 404 y el 405 al formato del proyecto y conserva las cabeceras (por ejemplo `Allow` en el 405). Se agregó la prueba de regresión `test_errores_http_del_framework_usan_el_formato_uniforme` (CP-OO-04). |
| Verificación | Sin la corrección, la prueba de regresión falla (2 de 2). Con la corrección pasa, y `./test.sh` completo aprueba sus 4 etapas: backend con 198 pruebas, frontend con 57 y sistema con 6 de 6 comprobaciones. |

### DEF-007: carrera en las comprobaciones con `grep -q` dentro de tuberías

| Campo | Valor |
|---|---|
| Descripción | `esperar_salud` (en `scripts/comun.sh`) y la comprobación de cabeceras (en `scripts/verificar_despliegue.sh`) usaban `printf ... \| grep -q` y `curl ... \| grep -qi` con `set -o pipefail` activo. `grep -q` termina en cuanto encuentra el texto; si el primer comando sigue escribiendo, recibe SIGPIPE, y con `pipefail` la tubería completa se informa como fallida aunque el texto sí estaba. |
| Severidad | Media: podía producir fallos intermitentes del tipo "salud fallida" o "falta la cabecera" con el sistema sano, sobre todo en el pipeline con respuestas grandes. |
| Pasos para reproducir | 1. Ejecutar ShellCheck: `shellcheck -x -S warning setup.sh run.sh test.sh scripts/*.sh`. 2. Revisar la advertencia SC2337 en `scripts/comun.sh`. |
| Resultado esperado | ShellCheck sin advertencias. |
| Resultado obtenido | SC2337: "In pipefail mode, the exit code of grep -q is subject to a race". También SC2034 por la variable `AMBIENTES`, que se usa desde otros scripts (no era un defecto: se documentó con una directiva). Detectado al preparar el análisis estático del pipeline. No se llegó a observar el fallo intermitente; la herramienta lo detectó antes. |
| Estado | Cerrado |
| Acción correctiva | Las dos comprobaciones leen el texto con `<<<` en lugar de una tubería. |
| Verificación | ShellCheck termina con código 0. `scripts/verificar_despliegue.sh` pasa contra un ambiente encendido (6 de 6, código 0) y falla contra uno apagado (código 5). `./test.sh` completo aprueba sus 4 etapas. |

### DEF-008: rechazo intermitente de GHCR al publicar en el trabajo 5

| Campo | Valor |
|---|---|
| Descripción | En el intento 1 de la primera ejecución del pipeline, el trabajo 5 (entrega controlada) falló al publicar la imagen del backend en GHCR: las capas se subieron y el registro rechazó el paso final con `error from registry: denied`. El intento 2 del mismo trabajo, sobre el mismo commit y sin ningún cambio, terminó bien. |
| Severidad | Media: detiene la entrega final, pero se recupera al reintentar. |
| Ejecución | https://github.com/Samuel-Yambay/incidentflow/actions/runs/52290933416 (commit `22f372a`, el que se ejecutó; tras quitar la línea de atribución de su mensaje, el mismo contenido quedó en `main` como `d930d73`). Intento 1: trabajo 5 en `failure` (12:07:43 a 12:08:08 UTC). Intento 2: trabajo 5 en `success` (12:19:24 a 12:20:04 UTC). |
| Pasos para reproducir | No se puede reproducir a voluntad: el mismo trabajo, con el mismo código, falló una vez y pasó la siguiente. |
| Resultado esperado | Imágenes `incidentflow-backend` e `incidentflow-frontend` publicadas en GHCR con las etiquetas del commit y `latest`. |
| Resultado obtenido | Intento 1: `be125f03e30b: Pushed`, `95e67d9a68c4: Pushed`, `error from registry: denied`, código de salida 1. Tras el intento 2, una consulta anónima a GHCR muestra las dos imágenes con las etiquetas `22f372a` y `latest`. |
| Estado | Cerrado (mitigado). Fallo intermitente con causa no demostrada; la defensa (reintentos) está en `main` y el trabajo 5 terminó bien. |

**Causa: no demostrada.** El registro solo dice `denied`, sin motivo. Entre los dos intentos no
cambió el código, el workflow, los permisos ni la configuración del paquete, así que el rechazo
fue intermitente y del lado del registro o del token. Las hipótesis que se plantearon primero
(acceso del repositorio al paquete y formato de la imagen con atestaciones) quedan descartadas:
el intento 2 publicó con la misma configuración, y GHCR guarda las imágenes como índice OCI con
atestación (plataformas `linux/amd64` y `unknown/unknown`), es decir, aceptó ese formato.

**Acción correctiva:** cada `docker push` se intenta hasta 3 veces, con esperas de 10 y 20
segundos. Cada fallo queda en el registro como aviso (`::warning`) y, si fallan los 3 intentos,
el paso termina en rojo con un error (`::error`). Probado en local con `docker` simulado: dos
fallos y éxito (código 0, dos avisos) y tres fallos (código 1, error). No se quitó la aprobación
manual ni se cambió el `GITHUB_TOKEN`.

**Verificación:** el cambio llegó a `main` con el pull request #4 (merge `796ef3f`). En la ejecución
https://github.com/Samuel-Yambay/incidentflow/actions/runs/52295737689 los 5 trabajos terminaron en `success` y el trabajo 5 publicó las dos imágenes
(GHCR muestra la etiqueta `796ef3f` en `incidentflow-backend` e `incidentflow-frontend`).
**En esa ejecución no se usó ningún reintento:** cada reintento deja una anotación `::warning` y la
API pública de GitHub no muestra ninguna anotación en sus 5 trabajos (la misma consulta sí muestra
la anotación de error del intento fallido anterior, así que la consulta funciona). Por eso los
reintentos están probados solo en local; en GitHub no se han necesitado todavía.

### DEF-009: el resumen del trabajo 5 decía "Imágenes publicadas" aunque la publicación fallara

| Campo | Valor |
|---|---|
| Descripción | En la ejecución con DEF-008, el resumen del trabajo 5 mostraba el título "Imágenes publicadas" aunque ninguna imagen se había publicado. |
| Severidad | Media: el reporte del pipeline daba información falsa sobre la entrega. |
| Ejecución | https://github.com/Samuel-Yambay/incidentflow/actions/runs/52290933416 (intento 1, trabajo 5). |
| Pasos para reproducir | 1. Hacer que falle `docker push` en el trabajo 5. 2. Abrir el resumen de la ejecución. |
| Resultado esperado | El resumen indica que la publicación falló. |
| Resultado obtenido | El resumen mostraba "## Imágenes publicadas". |
| Estado | Cerrado. Verificado en `main` (ejecución https://github.com/Samuel-Yambay/incidentflow/actions/runs/52295737689). |

**Causa (demostrada en el código):** el script escribía el título en `$GITHUB_STEP_SUMMARY` antes
del primer `docker push`; cuando el push fallaba, el título ya estaba escrito.

**Acción correctiva:** la publicación guarda en un archivo cada imagen que termina bien, y un paso
aparte con `if: always()` escribe el resumen según el resultado del paso de publicación. Solo dice
"Imágenes publicadas" si ese paso terminó en `success`; si no, dice "Publicación en GHCR fallida"
y lista lo que alcanzó a publicarse. Probado en local con los tres resultados posibles (éxito,
fallo y paso no ejecutado).

**Verificación:** en la ejecución https://github.com/Samuel-Yambay/incidentflow/actions/runs/52295737689 (merge `796ef3f`), el paso de publicación terminó en
`success` y el paso aparte "Resumen de la entrega" escribió "Imágenes publicadas" después de él.
El caso de fallo se verificó en local; en GitHub no ha vuelto a fallar la publicación.

### DEF-010: tras iniciar sesión, a veces no se volvía a la página protegida pedida

| Campo | Valor |
|---|---|
| Descripción | Un usuario sin sesión que abre una ruta protegida (por ejemplo `/indicadores`) es enviado al login. Después de iniciar sesión debería volver a esa página, pero a veces terminaba en `/incidencias`. El resultado variaba entre ejecuciones. |
| Severidad | Media: no bloquea el uso, pero el comportamiento es inconsistente y obliga a navegar de nuevo. |
| Pasos para reproducir | 1. `./run.sh test`. 2. Sin sesión, abrir `http://localhost:8089/indicadores`: redirige al login. 3. Iniciar sesión con un usuario válido. |
| Resultado esperado | El usuario llega a `/indicadores`. |
| Resultado obtenido | En CP-ST-05 (Playwright) llegó a `/incidencias` en 3 de 4 proyectos en una corrida y pasó en otra. Repetida 5 veces en Chromium y 5 en WebKit: 4 fallos de 10. |
| Estado | Cerrado |
| Causa | Condición de carrera en `Login` (`frontend/src/paginas/Acceso.jsx`). Al guardar la sesión, el componente se vuelve a dibujar ya autenticado y ejecuta `<Navigate to="/incidencias">`, que compite con `navegar(desde)` del envío del formulario. Según qué ocurría primero, el usuario terminaba en un sitio u otro. |
| Acción correctiva | Un solo destino para los dos caminos: `const destino = ubicacion.state?.desde ?? '/incidencias'`, usado por `<Navigate>` y por `navegar`. Pruebas de regresión en Vitest (CP-FE-06): "tras el login vuelve a la página protegida que se pidió" y "con sesión ya iniciada, el login respeta la página pedida". |
| Verificación | Sin la corrección, las 2 pruebas de regresión fallan. Con la corrección pasan, junto con las 61 de Vitest, y CP-ST-05 aprueba 40 de 40 repeticiones (10 por proyecto) y la suite completa de Playwright 44 de 44. |

### DEF-011: las tablas con desplazamiento horizontal no se podían usar con el teclado

| Campo | Valor |
|---|---|
| Descripción | En pantallas angostas, el listado de incidencias y el historial de cambios quedan dentro de un contenedor con desplazamiento horizontal (`.tabla-contenedor`). Ese contenedor no podía recibir el foco, así que quien usa teclado no podía desplazarlo para ver las columnas ocultas (WCAG 2.1.1, teclado). |
| Severidad | Media: barrera de accesibilidad para usuarios de teclado en celulares y ventanas angostas. |
| Pasos para reproducir | 1. `./run.sh test`. 2. Abrir el detalle de una incidencia en un ancho de celular (412 px). 3. Recorrer la página con Tab: el foco nunca llega a la tabla del historial y no se puede desplazar. |
| Resultado esperado | El contenedor de la tabla recibe el foco y se desplaza con las flechas, con un nombre para el lector de pantalla. |
| Resultado obtenido | CP-ST-08 (Playwright con axe-core, proyecto "celular") informó la regla `scrollable-region-focusable`, impacto "serious", en `.tabla-contenedor`. |
| Estado | Cerrado |
| Acción correctiva | Componente común `ContenedorTabla` (`frontend/src/componentes/comunes.jsx`) con `tabIndex={0}`, `role="region"` y `aria-label`, usado en el listado ("Listado de incidencias") y en el historial ("Historial de cambios"), y contorno visible al enfocarlo. Pruebas de regresión en Vitest: CP-FE-07 (historial) y CP-FE-09 (listado). |
| Verificación | Sin la corrección, las 2 pruebas de regresión fallan. Con la corrección pasan, y CP-ST-08 aprueba en los cuatro proyectos (Chromium, Firefox, WebKit y celular). |

### DEF-012: bajo sobrecarga la API se bloqueaba por el pool de hilos contra el pool de conexiones

| Campo | Valor |
|---|---|
| Descripción | Con 150 usuarios concurrentes o más consultando el listado, la API dejaba de responder: las peticiones esperaban 30 s y terminaban en error, y el rendimiento caía en lugar de estabilizarse. Al terminar la carga, `/health` siguió sin responder unos 4 minutos y Docker marcó el backend como `unhealthy`. RNF02 (20 usuarios) sí se cumplía. |
| Severidad | Alta: una carga mayor a la prevista deja el servicio sin respuesta (RNF01), aunque se recupera solo al bajar la carga. |
| Pasos para reproducir | 1. `scripts/rendimiento.sh niveles 100 150 200` con el código del commit `75f1a15`. 2. Revisar el nivel de 150 usuarios. 3. Durante la carga, en PostgreSQL: `SELECT state, count(*) FROM pg_stat_activity GROUP BY state`. |
| Resultado esperado | Con más carga, el tiempo de respuesta crece y el throughput se estabiliza, sin errores masivos ni bloqueo. |
| Resultado obtenido | 150 usuarios: 10.97 % de errores (385 timeouts de 30 s en JMeter y 215 respuestas 504 de Nginx), p95 de 30 002 ms y throughput de 27.8 consultas/s (con 100 usuarios eran 60.1). 200 usuarios: 100 % de errores, los 200 inicios de sesión fallidos y CPU del backend casi en reposo (7.6 %), señal de bloqueo y no de falta de CPU. El backend registró 584 veces `QueuePool limit of size 10 overflow 20 reached, connection timed out` y PostgreSQL mostraba 30 conexiones `idle in transaction`. Evidencia: `docs/evidencias/rendimiento/informes_html/antes-DEF-012-extra-150-usuarios/`. |
| Estado | Cerrado |
| Causa | FastAPI ejecuta cada dependencia síncrona en un hilo del threadpool (40 hilos). Una petición autenticada lee el usuario (toma una conexión del pool, que tiene 30) y luego espera un hilo libre para el paso siguiente, sin soltar la conexión. Con suficiente concurrencia, los 40 hilos quedan bloqueados esperando una conexión, y las 30 conexiones quedan en manos de peticiones que esperan un hilo: bloqueo mutuo que solo se deshace cuando vence la espera de 30 s del pool, mientras siguen llegando peticiones nuevas. |
| Acción correctiva | Control de admisión en `app/main.py`: un semáforo asíncrono deja entrar a la vez como mucho tantas peticiones como conexiones tiene el pool (`bd_pool_tamano + bd_pool_extra` = 30); las demás esperan en el bucle de eventos sin ocupar hilo ni conexión. El tamaño del pool pasó a la configuración (`app/nucleo/config.py`, `app/nucleo/bd.py`). Prueba de regresión CP-IT-10 (`tests/integracion/test_concurrencia.py`): 1 conexión, 2 hilos y 12 peticiones simultáneas. |
| Verificación | CP-IT-10 falla 3 de 3 veces sin la corrección (respuestas 500 por `TimeoutError` del pool) y pasa 3 de 3 con ella; el backend completo, 199 de 199 con 98.3 % de cobertura. Repetición con JMeter: 150 usuarios, 0 % de errores, p95 de 718 ms y 77.5 consultas/s; 200 usuarios, 0 % de errores, p95 de 1250 ms y 82.2 consultas/s; el backend siguió `healthy`. Costo: con 100 usuarios el p95 pasó de 216 a 424 ms, porque ahora las peticiones esperan turno en vez de entrar todas a la vez. Detalle en `docs/rendimiento.md`. |

### DEF-013: con un servicio caído el usuario no sabía que el fallo era temporal

| Campo | Valor |
|---|---|
| Descripción | Durante el fallo controlado (CP-DV-02), con la base de datos detenida la API respondía 500 "Error interno del servidor" a toda petición que la necesitaba (incluido el inicio de sesión) y el log la registraba como "Error no controlado" con la traza completa, igual que un error de programación. Con el backend detenido, Nginx devolvía su página HTML de 504 y la interfaz mostraba "Error inesperado del servidor (504)". |
| Severidad | Media: el sistema no pierde datos y `/health` sí detecta el fallo, pero el usuario no sabe que debe reintentar más tarde y el log mezcla una caída de la base de datos con errores del código (RNF08). |
| Pasos para reproducir | 1. `./run.sh prod`. 2. Iniciar sesión en http://localhost:8088. 3. `docker stop incidentflow-prod-db-1` y recargar el listado; probar también `POST /api/auth/login`. 4. `docker compose start db`; luego `docker stop incidentflow-prod-backend-1` y recargar el listado. Automatizado con `scripts/fallo_controlado.sh ambos --capturas`. |
| Resultado esperado | Una caída de una dependencia se responde con 503 (servicio no disponible) y un mensaje que diga que es temporal; el log la registra como indisponibilidad de la base de datos, no como error interno. |
| Resultado obtenido | Base de datos detenida: `GET /api/incidencias` y `POST /api/auth/login` respondieron `500 {"error":"interno","detalle":"Error interno del servidor"}` en 3.4 s; el log registró `"mensaje": "Error no controlado"`, `evento error_interno`, con la traza que termina en `OperationalError ... failed to resolve host 'db'`. La interfaz mostró "Error interno del servidor". Backend detenido: la interfaz mostró "Error inesperado del servidor (504)". Evidencia: `docs/evidencias/fallo_controlado/antes-DEF-013/` (ejecución del 2026-12-31 a las 18:01). |
| Estado | Cerrado |
| Causa | El backend no tenía manejador para `sqlalchemy.exc.OperationalError`: la excepción llegaba al middleware de registro, que trata toda excepción desconocida como error 500. En el frontend, `cliente.js` solo usaba el `detalle` del JSON del backend; la página HTML de Nginx no tiene JSON y se mostraba el texto genérico con el código. |
| Acción correctiva | `app/nucleo/manejadores.py`: manejador de `OperationalError` que responde 503 con `{"error":"servicio_no_disponible","detalle":"El servicio no está disponible temporalmente. Intente de nuevo en unos minutos."}`, cabecera `Retry-After: 30` y log `bd_no_disponible` (el mismo evento que usa `/health`) sin traza. `frontend/src/api/cliente.js`: un 502, 503 o 504 sin `detalle` se convierte en ese mismo mensaje. |
| Verificación | CP-DV-07 (pytest) y CP-FE-11 (Vitest, 3 casos) fallan sin la corrección y pasan con ella. Backend 200 de 200 con 98.3 % de cobertura; frontend 65 de 65. Repetición de `scripts/fallo_controlado.sh ambos --completo --capturas`: con la base de datos detenida la API responde 503 con el mensaje nuevo y, en los dos escenarios, la interfaz muestra "El servicio no está disponible temporalmente. Intente de nuevo en unos minutos." Evidencia: `docs/evidencias/fallo_controlado/despues-completo/`. |

### DEF-014: Nginx no encontraba al backend si este volvía con otra IP

| Campo | Valor |
|---|---|
| Descripción | Nginx resolvía el nombre `backend` una sola vez, al arrancar (bloque `upstream`). Si el contenedor del backend se detenía y otro contenedor ocupaba su dirección IP, el backend volvía con una IP nueva, Docker lo marcaba `healthy`, pero Nginx seguía enviando las peticiones a la IP vieja y respondía 502 a toda la API. El frontend seguía `healthy` porque su healthcheck solo pide `/`. |
| Severidad | Alta: el sistema queda inaccesible para los usuarios aunque todos los contenedores se ven sanos, y solo vuelve reiniciando Nginx (RNF01). |
| Pasos para reproducir | 1. `./run.sh prod`. 2. `scripts/fallo_controlado.sh ip`: detiene el backend, crea contenedores temporales en la red hasta que uno toma la IP que dejó libre, vuelve a encender el backend y espera hasta 45 s a que `/health` responda 200 a través de Nginx. |
| Resultado esperado | En cuanto el backend vuelve a estar sano, Nginx lo encuentra en su nueva dirección y `/health` responde 200. |
| Resultado obtenido | Primera observación (manual, 2026-12-31 18:18): backend `172.21.0.3` detenido, IP ocupada por un contenedor temporal, backend de vuelta en `172.21.0.5` y `healthy` a los 6 s; `/health` siguió en 502 durante los 24 s observados y Nginx registró `connect() failed (111: Connection refused) ... upstream: "http://172.21.0.3:8000/health"`. Con el script (18:19): backend de `172.21.0.5` a `172.21.0.6`, `healthy` a los 6 s y `/health` todavía 502 a los 46.2 s. Solo se recuperó reiniciando el frontend. Evidencia: `docs/evidencias/fallo_controlado/regresion-DEF-014/antes.txt`. |
| Estado | Cerrado |
| Causa | Con `upstream api_backend { server backend:8000; }`, Nginx traduce el nombre a IP al cargar la configuración y no vuelve a consultar el DNS. Docker no garantiza que un contenedor recupere la misma IP al volver a encenderse. |
| Acción correctiva | `frontend/nginx.conf`: se quita el bloque `upstream`; `proxy_pass` usa una variable (`set $api_backend http://backend:8000;`) y `resolver 127.0.0.11 valid=10s ipv6=off;` (DNS interno de Docker). Así Nginx vuelve a resolver el nombre como mucho cada 10 s. `scripts/fallo_controlado.sh` además reinicia el frontend si, al restaurar, `/health` no vuelve a 200. |
| Verificación | `scripts/fallo_controlado.sh ip` (CP-DV-08) falla sin la corrección y pasa con ella: backend de `172.21.0.6` a `172.21.0.7` y `/health` 200 a los 8.9 s, en cuanto el backend estuvo `healthy`. Con el backend detenido, Nginx ahora registra `backend could not be resolved` y responde 502. `./test.sh` completo y las pruebas de sistema (Playwright) pasan con la configuración nueva. Evidencia: `docs/evidencias/fallo_controlado/regresion-DEF-014/despues.txt`. |

### DEF-015: La edición sin guardar se perdía al usar otra acción del detalle

| Campo | Valor |
|---|---|
| Descripción | En el detalle de una incidencia, con "Editar datos" abierto, cualquier otra acción que terminara bien (asignar responsable, cambiar el estado) cerraba el formulario de edición. Lo escrito y no guardado se perdía sin ningún aviso. |
| Severidad | Media: se pierde trabajo del usuario en silencio, aunque no se corrompen datos guardados y basta con volver a escribir (RF05, RF06). |
| Pasos para reproducir | 1. Abrir una incidencia que el usuario puede modificar. 2. Pulsar "Editar datos" y cambiar el título. 3. Sin guardar, elegir un responsable en "Asignar a". |
| Resultado esperado | Se asigna el responsable y la edición sigue abierta con el texto escrito. |
| Resultado obtenido | Se asigna el responsable, pero la edición se cierra y el texto se pierde sin aviso. Encontrado por el evaluador Samuel Yambay durante la validación con usuarios del 2026-12-31 (`docs/validacion_usuarios.md`, sección 5.1). |
| Estado | Cerrado |
| Causa | Comprobada en el código: `ejecutar()` en `frontend/src/paginas/DetalleIncidencia.jsx` es la función común de todas las acciones del detalle y llamaba a `setEditando(false)` siempre que la acción terminaba bien, no solo al guardar. Al dejar de mostrarse, el formulario se desmontaba y React descartaba su estado interno (lo escrito). Lo mismo ocurría con "Iniciar atención", "Marcar como resuelta", "Rechazar solución" y "Cerrar incidencia". |
| Acción correctiva | `ejecutar()` recibe la opción `terminaEdicion` (por defecto `false`); solo "Guardar cambios" la activa. Asignar o cambiar el estado ya no cierran la edición. Caso especial, cerrar la incidencia con la edición abierta: una incidencia cerrada no se puede modificar (RN3), así que el formulario no puede seguir abierto. Ahora se pide confirmación ("Tiene cambios sin guardar en los datos. Si cierra la incidencia se descartarán."); si el usuario cancela, no se cierra y el texto se conserva; si acepta, se cierra y termina la edición. |
| Verificación | CP-FE-12 (5 pruebas Vitest en `frontend/src/paginas/paginas.test.jsx`). Sin la corrección fallan las 3 que describen el defecto (asignar, cambiar estado y cancelar el cierre: el formulario desaparece y no se pide confirmación); las 2 que protegen lo que ya funcionaba (cerrar confirmando y guardar terminan la edición) pasan en ambos casos. Con la corrección pasan las 5. |
