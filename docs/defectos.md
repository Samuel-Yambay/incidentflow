# Registro de defectos de IncidentFlow

Solo se registran defectos reales detectados en ejecuciones. Severidad: Crítica, Alta, Media, Baja.
Estado: Abierto, En corrección, Corregido, Verificado, Cerrado.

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
