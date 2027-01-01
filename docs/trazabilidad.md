# Matriz de trazabilidad de IncidentFlow (RNF07)

Relaciona cada requisito y regla de negocio con sus casos de prueba previstos.
Las columnas "Resultado obtenido" y "Estado" se llenan solo con ejecuciones reales;
hasta entonces dicen "Pendiente de ejecución". El detalle completo de cada caso
(precondiciones, datos de entrada, procedimiento paso a paso) está en `docs/casos_prueba_sistema.md`
para los casos de sistema; los demás casos documentan su procedimiento en el código de cada prueba.

## 1. Convención de identificadores

| Prefijo | Tipo | Mínimo PDF | Previstos |
|---|---|---|---|
| CP-UT | Unitarias | 8 | 14 |
| CP-IT | Integración | 5 | 10 |
| CP-ST | Sistema y funcionales | 5 | 12 |
| CP-NL | Negativas y valores límite | 4 | 8 |
| CP-OO | Software orientado a objetos | 3 | 5 |
| CP-PR | Rendimiento (carga y estrés) | Actividad 6 | 2 |
| CP-DV | Despliegue, monitoreo y automatización | Actividad 7 DevOps | 8 |
| CP-FE | Frontend: componentes y páginas (Vitest) | Complemento | 12 |
| **Total** | | **25** | **71** |

## 2. Matriz requisito a casos

| Requisito | Descripción breve | Casos de prueba |
|---|---|---|
| RF01 | Registro de usuarios | CP-IT-03, CP-NL-08, CP-ST-01, CP-ST-10, CP-FE-02, CP-FE-10 |
| RF02 | Iniciar y cerrar sesión | CP-UT-13, CP-IT-03, CP-IT-04, CP-ST-05, CP-ST-10, CP-OO-05, CP-FE-04, CP-FE-06 |
| RF03 | Crear incidencias | CP-UT-01, CP-UT-02, CP-IT-02, CP-NL-02, CP-ST-01, CP-FE-05, CP-FE-10 |
| RF04 | Consultar incidencias | CP-IT-01, CP-ST-01, CP-ST-03, CP-FE-07, CP-FE-09 |
| RF05 | Modificar incidencias | CP-IT-07, CP-ST-04, CP-OO-02, CP-FE-07, CP-FE-12 |
| RF06 | Asignar responsable | CP-UT-10, CP-IT-07, CP-OO-02, CP-FE-12 |
| RF07 | Gestión de estados | CP-UT-04, CP-UT-05, CP-UT-11, CP-OO-01, CP-FE-03 |
| RF08 | Búsqueda y filtrado | CP-IT-06, CP-FE-09 |
| RF09 | Historial de cambios | CP-UT-09, CP-IT-02, CP-IT-07, CP-OO-03 |
| RF10 | Panel de indicadores | CP-UT-08, CP-UT-12, CP-IT-08, CP-ST-06, CP-FE-08 |
| RN1 | Título obligatorio | CP-NL-01, CP-NL-02, CP-ST-02, CP-FE-01, CP-FE-05 |
| RN2 | Prioridad válida | CP-UT-03, CP-NL-03, CP-FE-01, CP-FE-05 |
| RN3 | Cerrada no se modifica sin reabrir | CP-UT-11, CP-NL-04, CP-OO-01, CP-FE-03, CP-FE-07, CP-FE-12 |
| RN4 | Asignar solo a usuario registrado | CP-UT-10, CP-NL-05, CP-OO-02 |
| RN5 | Fecha de resolución no anterior al registro | CP-NL-06, CP-OO-04, CP-FE-07 |
| RN6 | Solo admin elimina | CP-UT-07, CP-IT-05, CP-NL-07, CP-FE-07 |
| RNF01 | Disponibilidad | CP-DV-01, CP-DV-02, CP-DV-07, CP-DV-08, CP-PR-01, CP-PR-02, CP-IT-10, CP-FE-11 |
| RNF02 | Rendimiento p95 < 2 s | CP-PR-01, CP-PR-02 |
| RNF03 | Hash de contraseñas | CP-UT-06, CP-ST-09 |
| RNF04 | Portabilidad con Docker | CP-IT-09, CP-DV-05 |
| RNF05 | Mantenibilidad modular | CP-DV-06, CP-OO-01 a CP-OO-05 |
| RNF06 | Pruebas automáticas en CI | CP-DV-04 |
| RNF07 | Trazabilidad | Este documento, verificado en cada revisión de sprint |
| RNF08 | Monitoreo con registros | CP-UT-14, CP-DV-01, CP-DV-02, CP-DV-03, CP-DV-07 |
| Compatibilidad web | Actividad 5 V&V | CP-ST-07 y toda la suite CP-ST en Chromium, Firefox, WebKit y celular |
| Usabilidad | Actividad 5 V&V | CP-ST-08, CP-ST-10, CP-FE-05 |
| Seguridad básica | Actividad 5 V&V | CP-ST-04, CP-ST-05, CP-ST-09, CP-ST-11 |
| Manejo de errores | Actividad 5 V&V | CP-ST-03, CP-ST-12, CP-DV-07, CP-FE-11 |
| Ejemplos 1 a 5 de la Actividad 5 | Actividad 5 V&V | Ejemplo 1: CP-ST-01; 2: CP-ST-02; 3: CP-ST-03; 4: CP-ST-04; 5: CP-ST-10 |

## 3. Casos de prueba previstos

### 3.1 Unitarias (dominio y servicios aislados, pytest)

| ID | Req. | Objetivo | Datos de entrada | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|---|---|---|
| CP-UT-01 | RF03 | Crear una incidencia válida | título "Falla impresora", prioridad "media" | Estado `pendiente`, fecha de registro asignada | 1 de 1 pruebas automatizadas aprobadas | Aprobado |
| CP-UT-02 | RF03 | Normalizar el título | título "  Error VPN  " | Título guardado "Error VPN" | 2 de 2 pruebas automatizadas aprobadas | Aprobado |
| CP-UT-03 | RN2 | Aceptar cada prioridad válida | baja, media, alta, critica | Las cuatro se aceptan | 6 de 6 pruebas automatizadas aprobadas | Aprobado |
| CP-UT-04 | RF07 | Recorrer transiciones válidas | pendiente, en_proceso, resuelta, cerrada | Cada cambio se aplica | 3 de 3 pruebas automatizadas aprobadas | Aprobado |
| CP-UT-05 | RF07 | Rechazar transición inválida | pendiente a cerrada | `TransicionInvalidaError` | 5 de 5 pruebas automatizadas aprobadas | Aprobado |
| CP-UT-06 | RNF03 | Hash de contraseña seguro | clave "ClaveSegura123" | Hash distinto del texto, empieza con `$2b$`, verifica bien y falla con otra clave | 2 de 2 pruebas automatizadas aprobadas | Aprobado |
| CP-UT-07 | RN6 | Verificar permiso de eliminación por rol | usuario admin y usuario normal | admin True, normal False | 6 de 6 pruebas automatizadas aprobadas | Aprobado |
| CP-UT-08 | RF10 | Calcular indicadores con datos conocidos | 2 pendientes, 1 resuelta, 1 cerrada | Totales por estado correctos, 50 % resueltas o cerradas | 1 de 1 pruebas automatizadas aprobadas | Aprobado |
| CP-UT-09 | RF09 | Detectar cambios para historial | prioridad media a alta | Un cambio con campo, anterior y nuevo | 3 de 3 pruebas automatizadas aprobadas | Aprobado |
| CP-UT-10 | RF06, RN4 | Asignar a usuario existente | responsable con id válido (repositorio simulado) | Responsable actualizado | 1 de 1 pruebas automatizadas aprobadas | Aprobado |
| CP-UT-11 | RN3 | Reabrir incidencia cerrada | incidencia cerrada, reabrir | Estado `en_proceso`, se permite modificar | 4 de 4 pruebas automatizadas aprobadas | Aprobado |
| CP-UT-12 | RF10 | Indicadores sin datos | lista vacía | Ceros, sin división por cero | 1 de 1 pruebas automatizadas aprobadas | Aprobado |
| CP-UT-13 | RF02 | Emitir y validar JWT | token válido, expirado, de otro secreto y sin jti | Válido se acepta; los demás lanzan `TokenInvalidoError` | 4 de 4 pruebas automatizadas aprobadas | Aprobado |
| CP-UT-14 | RNF08 | Calcular métricas básicas | peticiones con códigos 200, 422 y 503 | Totales, errores 4xx y 5xx, latencia media y p95 correctos | 2 de 2 pruebas automatizadas aprobadas | Aprobado |

### 3.2 Negativas y valores límite (pytest, partición de equivalencia y análisis de valores límite)

| ID | Req. | Objetivo | Datos de entrada | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|---|---|---|
| CP-NL-01 | RN1 | Rechazar título vacío | "", "   ", ausente | Error de validación (422 en API) | 9 de 9 pruebas automatizadas aprobadas | Aprobado |
| CP-NL-02 | RN1, RF03 | Límites de longitud del título | 1, 150 y 151 caracteres | 1 y 150 aceptados, 151 rechazado | 8 de 8 pruebas automatizadas aprobadas | Aprobado |
| CP-NL-03 | RN2 | Rechazar prioridad fuera del dominio | "urgente", "", null | 422 | 10 de 10 pruebas automatizadas aprobadas | Aprobado |
| CP-NL-04 | RN3 | Modificar incidencia cerrada | PATCH sobre incidencia cerrada | 409, datos sin cambios | 6 de 6 pruebas automatizadas aprobadas | Aprobado |
| CP-NL-05 | RN4 | Asignar a usuario inexistente | responsable_id 999999 | 404, responsable sin cambios | 1 de 1 pruebas automatizadas aprobadas | Aprobado |
| CP-NL-06 | RN5 | Límite de fecha de resolución | registro menos 1 s, igual al registro, registro más 1 s | Anterior rechazada; igual y posterior aceptadas | 8 de 8 pruebas automatizadas aprobadas | Aprobado |
| CP-NL-07 | RN6 | Usuario normal intenta eliminar | DELETE con token de usuario | 403 y la incidencia sigue existiendo | 1 de 1 pruebas automatizadas aprobadas | Aprobado |
| CP-NL-08 | RF01 | Registro de usuario inválido | email repetido; clave de 7 y de 8 caracteres | Repetido 409; 7 rechazada; 8 aceptada | 9 de 9 pruebas automatizadas aprobadas | Aprobado |

### 3.3 Integración (estrategia ascendente, PostgreSQL real)

| ID | Req. | Interacción | Objetivo | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|---|---|---|
| CP-IT-01 | RF04 | Backend y BD | El repositorio guarda y recupera una incidencia | Datos idénticos tras leer | 8 de 8 pruebas automatizadas aprobadas | Aprobado |
| CP-IT-02 | RF03, RF09 | API, lógica y BD | POST crea la incidencia y su entrada de historial en una transacción | 201, fila en `incidencias` e `historial_cambios` | 3 de 3 pruebas automatizadas aprobadas | Aprobado |
| CP-IT-03 | RF01, RF02 | Autenticación | Registro, login y acceso a ruta protegida | Sin token 401; con token 200 | 7 de 7 pruebas automatizadas aprobadas | Aprobado |
| CP-IT-04 | RF02 | Autenticación y BD | Logout revoca el token | Mismo token tras logout responde 401 | 2 de 2 pruebas automatizadas aprobadas | Aprobado |
| CP-IT-05 | RN6 | Autorización | DELETE con usuario y con admin | Usuario 403; admin 204 | 2 de 2 pruebas automatizadas aprobadas | Aprobado |
| CP-IT-06 | RF08 | API, lógica y BD | Filtros combinados | Solo las incidencias que cumplen todos los filtros | 6 de 6 pruebas automatizadas aprobadas | Aprobado |
| CP-IT-07 | RF05, RF06, RF09 | API, lógica y BD | Modificar y asignar genera historial | Historial con un registro por campo cambiado | 4 de 4 pruebas automatizadas aprobadas | Aprobado |
| CP-IT-08 | RF10 | API, lógica y BD | Indicadores sobre datos sembrados | Totales iguales a los datos insertados | 2 de 2 pruebas automatizadas aprobadas | Aprobado |
| CP-IT-09 | RNF04 | Servicios contenerizados | Frontend Nginx, backend y BD se comunican | `/health` vía Nginx responde 200 con `bd: ok` | `./test.sh sistema`: 200 con `"bd":"ok"` a través de Nginx; además la app React, una ruta de React, 401 sin token, 404 en formato JSON y cabeceras de seguridad (6 de 6 comprobaciones) | Aprobado |
| CP-IT-10 | RNF01, RNF02 | API, lógica y BD | Más peticiones simultáneas que conexiones del pool (1 conexión, 2 hilos, 12 peticiones) | Todas responden 200, sin bloqueo entre hilos y conexiones | 1 de 1 prueba automatizada aprobada; sin la corrección de DEF-012 falla 3 de 3 veces con respuestas 500 | Aprobado |

### 3.4 Sistema y aplicaciones web (Playwright sobre el ambiente test en contenedores)

Ejecución: `./test.sh web` (Playwright 1.66.1 en la imagen oficial, ambiente test), en cuatro proyectos: Chromium, Firefox, WebKit y celular (Pixel 7).
Resultado por navegador y capturas en `docs/evidencias/pruebas_sistema/`; detalle de cada caso en `docs/casos_prueba_sistema.md`.

| ID | Req. | Aspecto | Objetivo | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|---|---|---|
| CP-ST-01 | RF01 a RF04 | Funcionalidad | Registrar usuario, iniciar sesión, crear incidencia y verla en el listado | La incidencia aparece en el listado con sus datos | Aprobada en Chromium, Firefox, WebKit y celular (4 de 4). Registro, login, alta con prioridad Alta, mensaje de confirmación, detalle y fila en el listado | Aprobado |
| CP-ST-02 | RN1 | Formularios | Enviar formulario sin título | Mensaje de error visible y no se crea la incidencia | Aprobada en Chromium, Firefox, WebKit y celular (4 de 4). Mensaje "El título es obligatorio" con `aria-invalid`; la API responde 422 y el total no cambia | Aprobado |
| CP-ST-03 | RF04 | Manejo de errores | Abrir una incidencia inexistente | Mensaje "Incidencia no encontrada", API 404 | Aprobada en Chromium, Firefox, WebKit y celular (4 de 4). API 404 con `error`; la interfaz muestra "Incidencia no encontrada" y un enlace al listado; una ruta inexistente muestra "Página no encontrada" | Aprobado |
| CP-ST-04 | RF05 | Seguridad básica | Modificar incidencia ajena sin permiso | 403 y mensaje de permiso denegado | Aprobada en Chromium, Firefox, WebKit y celular (4 de 4). La interfaz muestra el aviso y oculta Editar y Eliminar; la API responde 403 a PATCH y a DELETE y el título no cambia | Aprobado |
| CP-ST-05 | RF02 | Seguridad básica | Cerrar sesión e intentar volver a una ruta protegida | Redirección a login, API 401 | Aprobada en Chromium, Firefox, WebKit y celular (4 de 4); 40 de 40 en 10 repeticiones por proyecto. Tras cerrar sesión redirige al login, el token anterior recibe 401 y al volver a entrar llega a la página pedida (encontró DEF-010) | Aprobado |
| CP-ST-06 | RF10 | Funcionalidad | Panel de indicadores coherente con los datos | Valores iguales a los de la API | Aprobada en Chromium, Firefox, WebKit y celular (4 de 4). Total, porcentaje de resueltas, sin responsable y tiempo medio iguales a `/api/indicadores` | Aprobado |
| CP-ST-07 | Compatibilidad | Compatibilidad | Ejecutar toda la suite en Chromium, Firefox, WebKit y celular; sin desplazamiento horizontal y con la navegación visible | Pasa en los cuatro | 44 de 44 ejecuciones aprobadas (11 casos por 4 proyectos); sin desborde horizontal en listado, nueva incidencia e indicadores | Aprobado |
| CP-ST-08 | Usabilidad | Usabilidad | Formularios con etiquetas, navegación con teclado y mensajes claros | Lista de verificación cumplida | Aprobada en Chromium, Firefox, WebKit y celular (4 de 4). Etiquetas asociadas, orden de Tab, enlace "Saltar al contenido", alta solo con teclado y axe-core (WCAG 2.1 A y AA) sin infracciones graves en 6 pantallas (encontró DEF-011) | Aprobado |
| CP-ST-09 | RNF03 | Seguridad básica | Revisar que respuestas y logs no expongan contraseñas | Ninguna respuesta ni log contiene la clave o el hash | 1 de 1 pruebas automatizadas aprobadas | Aprobado |
| CP-ST-10 | RF01, RF02, RN1 | Formularios (ejemplo 5) | Validación de registro, login e incidencia | Errores junto al campo, sin envío al servidor cuando los datos no son válidos, mensajes del servidor visibles | Aprobada en Chromium, Firefox, WebKit y celular (4 de 4). Registro vacío (3 errores), email inválido, contraseña corta, confirmación distinta, email repetido, login vacío e incorrecto, título de 151 caracteres y prioridad vacía | Aprobado |
| CP-ST-11 | Seguridad básica | Seguridad básica | Texto con HTML o script en título y descripción | Se muestra como texto y no se ejecuta; cabecera `nosniff` | Aprobada en Chromium, Firefox, WebKit y celular (4 de 4) | Aprobado |
| CP-ST-12 | Manejo de errores | Manejo de errores | La API no responde (red cortada en el navegador, sin detener contenedores) | Mensaje "No se pudo conectar con el servidor" y recuperación al volver la red | Aprobada en Chromium, Firefox, WebKit y celular (4 de 4) | Aprobado |

### 3.5 Software orientado a objetos (pytest con `unittest.mock`)

| ID | Req. | Clases | Técnica | Objetivo | Resultado obtenido | Estado |
|---|---|---|---|---|---|---|
| CP-OO-01 | RF07, RN3 | `Incidencia`, `EstadoIncidencia` | Prueba basada en estados | Cada estado acepta solo sus transiciones válidas y el objeto queda consistente | 21 de 21 pruebas automatizadas aprobadas | Aprobado |
| CP-OO-02 | RF05, RF06, RN4 | `GestorIncidencias` con repositorios simulados | Interacción entre clases y mocks | El gestor consulta al repositorio de usuarios antes de asignar y guarda una sola vez | 8 de 8 pruebas automatizadas aprobadas | Aprobado |
| CP-OO-03 | RF09 | `GestorIncidencias`, `RegistroHistorial` | Interacción con mock | Al actualizar se llama a `registrar` con los cambios exactos; sin cambios no se llama | 4 de 4 pruebas automatizadas aprobadas | Aprobado |
| CP-OO-04 | RN5, RN1, RN2 | Jerarquía `ErrorDominio` | Manejo de excepciones | Cada violación lanza su subclase y el manejador la traduce al código HTTP correcto; los 404 y 405 del framework usan el mismo formato | 24 de 24 pruebas automatizadas aprobadas (incluye la regresión de DEF-006) | Aprobado |
| CP-OO-05 | RF02 | `ServicioAutenticacion` con hasher y repositorio simulados | Métodos y mocks | Login válido emite token; clave errónea no emite token y no revela el motivo | 7 de 7 pruebas automatizadas aprobadas | Aprobado |

### 3.6 Rendimiento (JMeter 5.6.3)

| ID | Req. | Escenario | Métrica de aceptación | Resultado obtenido | Estado |
|---|---|---|---|---|---|
| CP-PR-01 | RNF02, RNF01 | Carga: 20 usuarios concurrentes, 3 min, GET `/api/incidencias` autenticado | p95 < 2 s, errores 0 % | p95 49 ms, mediana 18 ms, p99 75 ms, 12.55 consultas/s, 0 % de errores (2229 consultas; el inicio de sesión no se mide). Antes de DEF-012: p95 41 ms. Ver `docs/rendimiento.md` | Aprobado |
| CP-PR-02 | RNF02 | Estrés: escalones de 20, 40 y 60 usuarios | Registrar tiempo medio, p95, throughput, % errores e identificar el punto de degradación | 20, 40 y 60 usuarios: p95 45, 56 y 83 ms; 12.6, 25.0 y 37.5 consultas/s; 0 % de errores; sin degradación hasta 60. Extra 100, 150 y 200: p95 424, 718 y 1250 ms, 0 % de errores; la degradación empieza entre 60 y 100 y la saturación (unas 80 consultas/s) entre 150 y 200. La primera prueba extra encontró DEF-012 | Aprobado |

### 3.7 Despliegue, monitoreo y automatización

| ID | Req. | Objetivo | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|---|---|
| CP-DV-01 | RNF01, RNF08 | `/health` refleja el estado real | 200 con BD activa; 503 con BD detenida | 2 de 2 pruebas automatizadas aprobadas | Aprobado |
| CP-DV-02 | RNF01, RNF08 | Fallo controlado: detener servicio, detectar, restaurar y verificar | Fallo visible en `/health` y logs; recuperación verificada | `scripts/fallo_controlado.sh ambos --completo --capturas` en prod: BD detenida detectada en 4.8 s (503), recuperada en 2.5 s; backend detenido detectado en 5.5 s (502), recuperado en 5.4 s; logs con `bd_no_disponible` y errores de Nginx; Docker no reinicia lo detenido a mano; sesión, incidencia de control y total de incidencias intactos. Demostración en vivo: 64.7 s. Ver `docs/fallo_controlado.md` | Aprobado |
| CP-DV-03 | RNF08 | Los errores quedan registrados con `request_id` | Log JSON con nivel ERROR, ruta y traza | 4 de 4 pruebas automatizadas aprobadas | Aprobado |
| CP-DV-04 | RNF06 | El pipeline ejecuta las pruebas en cada push | Ejecución en GitHub Actions con reporte | Ejecución https://github.com/Samuel-Yambay/incidentflow/actions/runs/52295737689 (push a `main`, merge `796ef3f`): 5 de 5 trabajos en `success`; pytest 198 aprobadas, Vitest 57 aprobadas, despliegue demo verificado (6 de 6) y entrega a GHCR con aprobación manual. Demostración de bloqueo (https://github.com/Samuel-Yambay/incidentflow/pull/5, ejecución https://github.com/Samuel-Yambay/incidentflow/actions/runs/52298379223): con una prueba que fallaba a propósito, el trabajo 2 falló, los trabajos 3 y 5 se omitieron, el 4 terminó en rojo y la regla "proteger-main" bloqueó la fusión. La prueba se corrigió en la misma rama (commit `4e7eeab`) y la ejecución https://github.com/Samuel-Yambay/incidentflow/actions/runs/53024270541 dejó los trabajos 1 a 4 en `success` (el 5 se omite en pull requests) y la fusión desbloqueada. El #5 no se fusiona porque es solo una demostración; se cerró sin fusionar el 2026-12-31 a las 19:25:34 UTC (comprobado en la API pública: `state: closed`, `merged: false`); la rama `demo/pipeline-bloquea-prueba-fallida` se conserva como evidencia | Aprobado |
| CP-DV-05 | RNF04 | Despliegue limpio con `docker compose up -d` | Tres servicios `healthy` | `./run.sh prod` y `./run.sh dev`: db, backend y frontend `healthy`, `/health` 200; los datos persisten tras `detener` e `iniciar` | Aprobado |
| CP-DV-06 | RNF05 | Análisis estático y estructura modular | `ruff`, ESLint, ShellCheck y actionlint sin errores | Trabajo 1 de la ejecución https://github.com/Samuel-Yambay/incidentflow/actions/runs/52295737689: ruff, ESLint, ShellCheck y validación de Compose en `success`. actionlint se ejecuta en local (sin errores). ShellCheck encontró DEF-007, ya corregido | Aprobado |
| CP-DV-07 | RNF01, RNF08 | Con la BD caída la API informa indisponibilidad temporal | 503 `servicio_no_disponible` con `Retry-After`, log `bd_no_disponible` y sin `error_interno` | 1 de 1 prueba automatizada aprobada; sin la corrección de DEF-013 falla | Aprobado |
| CP-DV-08 | RNF01 | Nginx encuentra al backend si este vuelve con otra IP | `/health` 200 a través de Nginx en cuanto el backend está `healthy` | `scripts/fallo_controlado.sh ip`: backend de `172.21.0.6` a `172.21.0.7`, `/health` 200 a los 8.9 s; sin la corrección de DEF-014 seguía en 502 a los 46.2 s | Aprobado |

### 3.8 Frontend (Vitest, Testing Library y jsdom)

Pruebas de componentes y páginas de React con la API simulada (`vi.spyOn`). Verifican lo que
ve y hace el usuario: validaciones, mensajes, permisos en la interfaz y navegación. No reemplazan
las pruebas de sistema (CP-ST), que se ejecutan con Playwright contra el ambiente test (sección 3.4).

| ID | Req. | Objetivo | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|---|---|
| CP-FE-01 | RN1, RN2 | Validar la incidencia en el navegador con valores límite | Título vacío o de 151 caracteres rechazado, 1 y 150 aceptados; prioridad fuera de la lista rechazada | 11 de 11 pruebas automatizadas aprobadas | Aprobado |
| CP-FE-02 | RF01 | Validar el registro en el navegador | Clave de 7 caracteres, de más de 72 bytes, sin confirmar, email mal formado o nombre vacío se rechazan | 7 de 7 pruebas automatizadas aprobadas | Aprobado |
| CP-FE-03 | RF07, RN3 | Reglas de interfaz iguales a las del backend | Mismas transiciones de estado; permisos de creador, responsable y admin | 8 de 8 pruebas automatizadas aprobadas | Aprobado |
| CP-FE-04 | RF02 | Cliente HTTP | Envía el token; traduce errores; un 401 con sesión la expira; sin red da mensaje claro | 6 de 6 pruebas automatizadas aprobadas | Aprobado |
| CP-FE-05 | RN1, RN2 | Formulario de incidencia | Sin título no envía, marca el campo y le da el foco; envía datos limpios | 5 de 5 pruebas automatizadas aprobadas | Aprobado |
| CP-FE-06 | RF02 | Acceso y cierre de sesión | Ruta protegida redirige al login; login fallido muestra el motivo; logout borra la sesión | 8 de 8 pruebas automatizadas aprobadas (incluye las regresiones de DEF-004 y DEF-010) | Aprobado |
| CP-FE-07 | RF04, RF05, RN3, RN5, RN6 | Detalle de incidencia | "Incidencia no encontrada"; usuario ajeno sin controles; cerrada solo permite reabrir; error de RN5 visible; solo admin ve Eliminar | 6 de 6 pruebas automatizadas aprobadas (incluye la regresión de DEF-011) | Aprobado |
| CP-FE-08 | RF10 | Panel de indicadores | Cifras y porcentajes iguales a los datos | 1 de 1 pruebas automatizadas aprobadas | Aprobado |
| CP-FE-09 | RF04, RF08 | Listado y filtros | Filtro enviado a la API y guardado en la URL; vuelve a página 1; mensajes de vacío y sin conexión | 5 de 5 pruebas automatizadas aprobadas (incluye la regresión de DEF-011) | Aprobado |
| CP-FE-10 | RF01, RF03 | Registro y nueva incidencia | Registro inválido no llama al servidor; email duplicado informado; creación lleva al detalle | 4 de 4 pruebas automatizadas aprobadas | Aprobado |
| CP-FE-11 | RNF01 | Servicio no disponible | Un 502, 503 o 504 sin JSON (página de Nginx) muestra "El servicio no está disponible temporalmente..."; un 503 con detalle del backend conserva ese detalle | 4 de 4 pruebas automatizadas aprobadas; sin la corrección de DEF-013 fallan 3 | Aprobado |
| CP-FE-12 | RF05, RF06, RN3 | Edición sin guardar | Con "Editar datos" abierto, asignar responsable o cambiar el estado conserva lo escrito; cerrar la incidencia pide confirmación (cancelar conserva el texto, aceptar cierra y termina la edición); guardar termina la edición | 5 de 5 pruebas automatizadas aprobadas; sin la corrección de DEF-015 fallan 3 | Aprobado |

## 4. Cobertura de requisitos

Todos los RF (10), RN (6) y RNF (8) tienen al menos un caso asociado. Ningún caso queda sin requisito.

## 5. Ejecuciones registradas

Cada prueba automatizada lleva la marca `@pytest.mark.caso("CP-XX-NN")`. Al terminar,
pytest genera `backend/reportes/casos_prueba.md` y `.json` con el estado de cada caso;
de ahí salen las columnas "Resultado obtenido" y "Estado" de este documento.

| Fecha | Etapa | Comando | Resultado | Cobertura |
|---|---|---|---|---|
| 2026-12-28 | 2, backend | `pytest --requiere-bd --cov=app --cov-branch` con PostgreSQL 16 real | 196 aprobadas, 0 fallidas, 0 omitidas; 38 casos aprobados | 98.3 % de líneas y ramas en `app/` |
| 2026-12-28 | 3, frontend | `npm run test:cobertura` (Vitest 5.1.2, jsdom) | 57 aprobadas, 0 fallidas; 10 casos CP-FE aprobados | 84.5 % de líneas en `src/`; 98.1 % en `src/utilidades` |
| 2026-12-28 | 4, contenedores | `./test.sh` (todo dentro de Docker: ruff, ESLint, pytest con PostgreSQL 16, Vitest, sistema vía Nginx) | 4 de 4 etapas aprobadas; backend 198 aprobadas; frontend 57 aprobadas; CP-IT-09 y CP-DV-05 aprobados | Backend 98.3 %; frontend 84.5 % |
| 2026-12-28 | 5, pipeline | GitHub Actions, https://github.com/Samuel-Yambay/incidentflow/actions/runs/52295737689 (merge `796ef3f`) | 5 de 5 trabajos aprobados; CP-DV-04 y CP-DV-06 aprobados; imágenes `796ef3f` publicadas en GHCR | Backend 98.3 %; frontend 84.5 % |
| 2026-12-31 | 5, demostración de bloqueo (no es un defecto) | Pull request #5, rama `demo/pipeline-bloquea-prueba-fallida`, commit `af0e3c6` con una prueba que espera `EN_PROCESO` en una incidencia nueva; ejecución https://github.com/Samuel-Yambay/incidentflow/actions/runs/52298379223 | Trabajo 1 aprobado; trabajo 2 en rojo en el paso de pruebas del backend; trabajos 3 y 5 omitidos; trabajo 4 en rojo ("El pipeline tiene trabajos fallidos u omitidos"); fusión bloqueada por la regla "proteger-main" | No aplica |
| 2026-12-31 | 5, corrección de la demostración | Mismo pull request #5, commit `4e7eeab`: la prueba espera `PENDIENTE` | Ejecución https://github.com/Samuel-Yambay/incidentflow/actions/runs/53024270541: trabajos 1 a 4 en `success`, trabajo 5 omitido; la regla "proteger-main" desbloqueó la fusión. No se fusiona; se cerró sin fusionar el 2026-12-31 a las 19:25:34 UTC (comprobado en la API pública: `state: closed`, `merged: false`); la rama `demo/pipeline-bloquea-prueba-fallida` se conserva como evidencia | No aplica |
| 2026-12-28 | 5, guía del equipo | Clon limpio de `main` (`796ef3f`) en una carpeta temporal siguiendo `docs/guia_equipo.md` | `setup.sh` 0; `run.sh prod`, `run.sh dev` y `run.sh test` `healthy`; login del administrador con `ADMIN_CLAVE` 200; `./test.sh` 4 de 4 etapas aprobadas (198 y 57 pruebas) | Backend 98.3 %; frontend 84.45 % |
| 2026-12-31 | 6, pruebas de sistema web | `./test.sh` completo con la etapa nueva `web` (Playwright 1.66.1 en `mcr.microsoft.com/playwright:v1.66.1-noble`, red interna del ambiente test) | 5 de 5 etapas aprobadas; backend 198 aprobadas; frontend 61 aprobadas; Playwright 44 de 44 (11 casos CP-ST por Chromium, Firefox, WebKit y celular); CP-ST-05 40 de 40 en 10 repeticiones por proyecto. Se encontraron y cerraron DEF-010 y DEF-011. Evidencia en `docs/evidencias/pruebas_sistema/` | Backend 98.3 %; frontend 84.5 % |
| 2026-12-31 | 6, rendimiento antes de DEF-012 | `scripts/rendimiento.sh carga`, `estres` y `niveles 100 150 200` (JMeter 5.6.3, ambiente `incidentflow-rendimiento`, commit `75f1a15`) | Carga 20: p95 41 ms, 0 % de errores. Estrés 20/40/60: p95 38/72/88 ms, 0 %. Extra 100: p95 216 ms, 0 %; 150: 10.97 % de errores; 200: 100 % de errores (DEF-012) | No aplica |
| 2026-12-31 | 6, rendimiento después de DEF-012 | Mismos comandos con el control de admisión; backend 199 pruebas (CP-IT-10 nueva) | Carga 20: p95 49 ms, 0 %. Estrés 20/40/60: p95 45/56/83 ms, 0 %. Extra 100/150/200: p95 424/718/1250 ms, 0 %. Evidencia en `docs/evidencias/rendimiento/` | Backend 98.3 % |
| 2026-12-31 | 6, fallo controlado antes de DEF-013 | `scripts/fallo_controlado.sh ambos --completo --capturas` en prod | Detección 5.2 s (BD) y 5.5 s (backend); recuperación 3.0 y 6.1 s; datos intactos; con la BD caída la API respondió 500 "Error interno del servidor" y la interfaz "Error inesperado del servidor (504)" con el backend caído (DEF-013) | No aplica |
| 2026-12-31 | 6, fallo controlado: escenario C | `scripts/fallo_controlado.sh ip` antes y después de corregir Nginx | Antes: 502 a los 46.2 s con el backend sano (DEF-014). Después: 200 a los 8.9 s; CP-DV-08 aprobado | No aplica |
| 2026-12-31 | 6, fallo controlado final | Backend 200 pruebas (CP-DV-07 nueva), frontend 65 (CP-FE-11 nuevo), `./test.sh` 5 de 5 etapas con Playwright 44 de 44; `scripts/fallo_controlado.sh ambos --completo --capturas` y demostración en vivo sin opciones | Detección 4.8 y 5.5 s, recuperación 2.5 y 5.4 s, datos intactos, mensaje claro al usuario; demostración en vivo 64.7 s; reinicio automático tras la caída del proceso en 6 s; CP-DV-02 aprobado | Backend 98.3 %; frontend 84.7 % |
| 2026-12-31 | Validación con usuarios y DEF-015 | Sesión de validación (usuario común); CP-FE-12 sin y con la corrección; `./test.sh` completo | Sesión: U1, U3, U5, U6 y U7 cumplen, U2 y U4 con variante, de ella salió DEF-015. CP-FE-12: sin la corrección fallan 3 de 5, con ella 5 de 5. `./test.sh`: 5 de 5 etapas (backend 200, frontend 70, sistema 6 de 6, Playwright 44 de 44) | Backend 98.3 %; frontend 86.0 % de líneas |

**Cifra de cobertura del backend.** Todos los documentos usan **98.3 %**: es el total de coverage.py
con `branch = true`, que combina líneas y ramas ((972 + 127) / (980 + 138) en la ejecución de la
etapa 5), y es la cifra que compara el umbral `fail_under = 80`. Hasta el merge `796ef3f`, el
resumen de GitHub Actions mostraba **99.2 %**, que es solo la tasa de líneas (`line-rate` del XML,
972 de 980). Desde la rama `docs/cierre-etapa5`, el resumen muestra el 98.3 % y aparte el desglose
(líneas 99.2 %, ramas 92.0 %). En el frontend la cifra es de líneas (84.45 %, redondeada a 84.5 %).

**Demostración de bloqueo del pipeline (CP-DV-04).** Es una demostración planificada, no un
defecto: la prueba `backend/tests/unitarias/test_demo_bloqueo_pipeline.py` se escribió fallando a
propósito para comprobar que el pipeline detiene un cambio con pruebas rotas. Además, la regla de
rama "proteger-main" de GitHub exige los trabajos 1 a 4 para fusionar a `main`, impide borrar la
rama e impide el force push (comprobado con la API pública de reglas del repositorio). Por eso no
figura en `docs/defectos.md`.

Casos aún pendientes: ninguno de los 71 previstos. Validación con usuarios
(`docs/validacion_usuarios.md`): una sesión registrada (2026-12-31, usuario común: U1, U3, U5, U6 y U7
cumplen; U2 y U4 con variante; de ella salió DEF-015). Pendientes de ejecución: U8, los escenarios
de administrador A1 a A5, el de disponibilidad E1 y las sesiones de otros evaluadores.

En la etapa 3 también se hizo una revisión exploratoria manual en el navegador, con el backend real
y PostgreSQL. Se recorrieron el registro, el login correcto y el fallido, la creación, el filtrado,
todos los estados, RN5 con una fecha anterior, el cierre, la reapertura, la eliminación por el
administrador, el cierre de sesión y la vista móvil de 375 px. De esa revisión salió DEF-004.
No sustituye a los casos CP-ST, que desde la etapa 6 están automatizados con Playwright.

CP-DV-01 se verificó a nivel de aplicación (200 con BD activa y 503 con BD caída) y en la etapa 6
también con los contenedores de prod, dentro de CP-DV-02. Los defectos encontrados están en `docs/defectos.md`.
