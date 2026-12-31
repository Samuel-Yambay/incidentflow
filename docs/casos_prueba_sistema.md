# Casos de prueba de sistema (CP-ST) de IncidentFlow

Actividad 5 de V&V: pruebas de sistema y aplicaciones web. Cada caso está automatizado con
Playwright en `e2e/pruebas/` y se ejecuta contra el ambiente **test** en contenedores
(Nginx con el frontend de producción, backend FastAPI y PostgreSQL 16).

## Cómo se ejecutan

```bash
./run.sh test                    # levanta el ambiente test (puerto 8089)
scripts/pruebas_sistema.sh       # solo Playwright
./test.sh web                    # lo mismo como etapa de test.sh
```

- Se usa la imagen oficial `mcr.microsoft.com/playwright:v1.66.1-noble` (Linux con Chromium,
  Firefox y WebKit), conectada a la red interna del ambiente test (`http://frontend`). Así se
  ejecuta igual en cualquier equipo y en el pipeline, sin instalar navegadores en Windows.
- Proyectos (compatibilidad): **chromium** (Desktop Chrome), **firefox** (Desktop Firefox),
  **webkit** (Desktop Safari) y **celular** (Pixel 7, pantalla táctil de 412 px).
- Un solo hilo (`workers: 1`): CP-ST-06 compara totales globales y no debe competir con otras pruebas.
- Reportes: `e2e/reportes/html/index.html`, `e2e/reportes/junit.xml`, `e2e/reportes/resultados.json`
  y capturas en `e2e/reportes/capturas/<proyecto>/`. Están en `.gitignore`; la evidencia elegida se
  copia a `docs/evidencias/pruebas_sistema/` (resumen generado con `node e2e/resumen.js`).

## Precondiciones comunes

- Ambiente test levantado y sano (`/health` responde `"bd":"ok"`).
- Cada prueba crea sus propios usuarios con un correo único `@example.com` y una contraseña
  aleatoria generada en la ejecución (`e2e/pruebas/apoyo.js`). No se usa la cuenta de administrador
  ni ninguna contraseña guardada en el repositorio.
- Las capturas tapan los campos de contraseña (`mask`), por eso aparecen en color magenta.

## Relación con la Actividad 5 del PDF

| Aspecto a evaluar | Casos |
|---|---|
| Funcionalidad | CP-ST-01, CP-ST-06 |
| Seguridad básica | CP-ST-04, CP-ST-05, CP-ST-09, CP-ST-11 |
| Usabilidad | CP-ST-08, CP-ST-10 |
| Compatibilidad | CP-ST-07 y toda la suite en los cuatro proyectos |
| Manejo de errores | CP-ST-03, CP-ST-12 |

| Ejemplo del PDF | Caso |
|---|---|
| 1. Registrar una incidencia correctamente | CP-ST-01 |
| 2. Intentar registrar una incidencia sin título | CP-ST-02 |
| 3. Consultar una incidencia inexistente | CP-ST-03 |
| 4. Intentar modificar una incidencia sin autorización | CP-ST-04 |
| 5. Validar el comportamiento de formularios | CP-ST-10 |

## Resultado de la última ejecución

2026-12-31, `./test.sh` completo (5 de 5 etapas aprobadas): **44 de 44 ejecuciones aprobadas**
(11 casos por 4 proyectos), 0 fallidas, 0 inestables. El detalle por navegador y su duración está
en [evidencias/pruebas_sistema/resultado.md](evidencias/pruebas_sistema/resultado.md).

En "Resultado obtenido", "4 de 4" significa aprobado en Chromium, Firefox, WebKit y celular.

## Casos

### CP-ST-01: registrar una incidencia correctamente (ejemplo 1)

| Campo | Valor |
|---|---|
| Requisito | RF01, RF02, RF03, RF04 |
| Objetivo | Comprobar el flujo completo de un usuario nuevo: registro, inicio de sesión, alta de una incidencia y consulta. |
| Precondiciones | Comunes. |
| Datos de entrada | Usuario nuevo; incidencia "Impresora del piso 2 sin conexión <marca de tiempo>", descripción "No responde desde la mañana.", prioridad Alta. |
| Procedimiento | 1. Abrir `/registro`, llenar nombre, email, contraseña y confirmación, y pulsar "Crear cuenta". 2. Iniciar sesión. 3. Ir a "Nueva incidencia", llenar el formulario y pulsar "Registrar incidencia". 4. Revisar el detalle. 5. Volver a "Incidencias" y buscar la fila. |
| Resultado esperado | Mensaje "Cuenta creada"; tras el alta, mensaje "registrada correctamente" y detalle con el título, estado Pendiente y prioridad Alta; la fila aparece en el listado con Alta y Pendiente. |
| Resultado obtenido | Aprobado 4 de 4. Capturas `CP-ST-01-1-registro` a `CP-ST-01-4-listado`. |
| Estado | Aprobado |

### CP-ST-02: intentar registrar una incidencia sin título (ejemplo 2)

| Campo | Valor |
|---|---|
| Requisito | RN1 |
| Objetivo | Comprobar que una incidencia sin título no se registra, ni desde la interfaz ni llamando a la API directamente. |
| Precondiciones | Comunes, con sesión iniciada. |
| Datos de entrada | Título con solo espacios (`"   "`), prioridad Media. Petición directa a la API con título vacío. |
| Procedimiento | 1. Leer el total de incidencias en la API. 2. En `/incidencias/nueva`, escribir el título con espacios y pulsar "Registrar incidencia". 3. Enviar `POST /api/incidencias` con título vacío. 4. Volver a leer el total. |
| Resultado esperado | Mensaje "El título es obligatorio" junto al campo, con `aria-invalid="true"`, y la página no cambia; la API responde 422; el total no cambia. |
| Resultado obtenido | Aprobado 4 de 4. Captura `CP-ST-02-sin-titulo`. |
| Estado | Aprobado |

### CP-ST-03: consultar una incidencia inexistente (ejemplo 3)

| Campo | Valor |
|---|---|
| Requisito | RF04, manejo de errores |
| Objetivo | Comprobar que pedir algo que no existe da un mensaje claro y no una pantalla en blanco. |
| Precondiciones | Comunes, con sesión iniciada. |
| Datos de entrada | Incidencia N.º 999999; ruta de interfaz `/ruta-que-no-existe`. |
| Procedimiento | 1. `GET /api/incidencias/999999`. 2. Abrir `/incidencias/999999`. 3. Abrir `/ruta-que-no-existe`. |
| Resultado esperado | API 404 con el campo `error`; la interfaz muestra "Incidencia no encontrada", "La incidencia N.º 999999 no existe" y el enlace "Volver al listado"; la ruta desconocida muestra "Página no encontrada". |
| Resultado obtenido | Aprobado 4 de 4. Capturas `CP-ST-03-inexistente` y `CP-ST-03-ruta-inexistente`. |
| Estado | Aprobado |

### CP-ST-04: intentar modificar una incidencia sin autorización (ejemplo 4)

| Campo | Valor |
|---|---|
| Requisito | RF05, RN6, seguridad básica |
| Objetivo | Comprobar que un usuario que no es creador, responsable ni administrador no puede modificar ni eliminar una incidencia. |
| Precondiciones | Comunes. Dos usuarios: la creadora de la incidencia y otro usuario con sesión iniciada. |
| Datos de entrada | Incidencia "Ajena <marca de tiempo>"; `PATCH` con título "Modificada sin permiso"; `DELETE`. |
| Procedimiento | 1. La creadora registra la incidencia por la API. 2. El otro usuario abre su detalle. 3. Con el token del otro usuario, enviar `PATCH` y `DELETE`. 4. Leer la incidencia con el token de la creadora. |
| Resultado esperado | La interfaz muestra "Solo el creador, el responsable o un administrador pueden modificar esta incidencia." y no ofrece Editar ni Eliminar; la API responde 403 a las dos peticiones; el título no cambia. |
| Resultado obtenido | Aprobado 4 de 4. Captura `CP-ST-04-sin-permiso`. |
| Estado | Aprobado |

### CP-ST-05: cerrar sesión e intentar volver a una ruta protegida

| Campo | Valor |
|---|---|
| Requisito | RF02, seguridad básica |
| Objetivo | Comprobar que cerrar sesión impide volver a las pantallas protegidas y revoca el token en el servidor. |
| Precondiciones | Comunes, con sesión iniciada. |
| Datos de entrada | Token de la sesión del navegador (`sessionStorage`). |
| Procedimiento | 1. Pulsar "Cerrar sesión". 2. Abrir `/incidencias` y usar "Atrás". 3. `GET /api/auth/yo` con el token anterior. 4. `GET /api/incidencias` sin token. 5. Abrir `/indicadores`, iniciar sesión otra vez. |
| Resultado esperado | Siempre se vuelve a `/login`; la API responde 401 en los pasos 3 y 4; tras el nuevo inicio de sesión el usuario llega a `/indicadores`, la página que pidió. |
| Resultado obtenido | Aprobado 4 de 4, y 40 de 40 en 10 repeticiones por proyecto. Este caso encontró **DEF-010** (el paso 5 fallaba de forma intermitente: 4 de 10). Captura `CP-ST-05-tras-cerrar-sesion`. |
| Estado | Aprobado |

### CP-ST-06: panel de indicadores coherente con los datos

| Campo | Valor |
|---|---|
| Requisito | RF10 |
| Objetivo | Comprobar que las cifras del panel son las mismas que calcula la API. |
| Precondiciones | Comunes, con sesión iniciada. |
| Datos de entrada | Una incidencia nueva de prioridad Crítica creada por la API. |
| Procedimiento | 1. Crear la incidencia. 2. Leer `GET /api/indicadores`. 3. Abrir "Indicadores" desde el menú principal. 4. Comparar cada tarjeta. |
| Resultado esperado | "Total de incidencias", "Resueltas o cerradas", "Sin responsable" y "Tiempo medio de resolución" muestran los valores de la API. |
| Resultado obtenido | Aprobado 4 de 4. Captura `CP-ST-06-panel`. |
| Estado | Aprobado |

### CP-ST-07: compatibilidad con navegadores y pantallas

| Campo | Valor |
|---|---|
| Requisito | Compatibilidad (Actividad 5) |
| Objetivo | Comprobar que la interfaz funciona en los motores de Chrome, Firefox y Safari y en un celular. |
| Precondiciones | Comunes, con sesión iniciada. |
| Datos de entrada | Rutas `/incidencias`, `/incidencias/nueva` e `/indicadores`. |
| Procedimiento | 1. Abrir cada ruta y medir `scrollWidth - clientWidth`. 2. Comprobar que el menú principal está visible y navega. 3. Ejecutar además toda la suite en los cuatro proyectos. |
| Resultado esperado | Sin desplazamiento horizontal de la página (1 px de tolerancia); el menú funciona; toda la suite pasa en los cuatro proyectos. |
| Resultado obtenido | Aprobado 4 de 4; la suite completa, 44 de 44. Capturas `CP-ST-07-listado` por proyecto en `evidencias/pruebas_sistema/compatibilidad/`. |
| Estado | Aprobado |

### CP-ST-08: usabilidad y accesibilidad

| Campo | Valor |
|---|---|
| Requisito | Usabilidad (Actividad 5) |
| Objetivo | Comprobar que los formularios tienen etiquetas, que la aplicación se usa con teclado y que no hay barreras de accesibilidad graves. |
| Precondiciones | Comunes. |
| Datos de entrada | Incidencia "Accesibilidad <marca de tiempo>"; incidencia "Creada con teclado". |
| Procedimiento | 1. Revisar con axe-core (reglas WCAG 2.1 A y AA) las pantallas de login, registro, listado, nueva incidencia, detalle e indicadores. 2. Recorrer el login con Tab. 3. Comprobar que el primer Tab en el listado enfoca "Saltar al contenido". 4. Comprobar las etiquetas del formulario de incidencia. 5. Registrar una incidencia usando solo el teclado. |
| Resultado esperado | Ninguna infracción de impacto "serious" o "critical"; orden de Tab correcto; todas las etiquetas presentes; la incidencia se registra con Enter. |
| Resultado obtenido | Aprobado 4 de 4. Este caso encontró **DEF-011** en el proyecto celular (regla `scrollable-region-focusable`). El resultado completo de axe por pantalla se adjunta en el reporte HTML. Captura `CP-ST-08-indicadores`. |
| Estado | Aprobado |

### CP-ST-09: las respuestas y los logs no exponen contraseñas

| Campo | Valor |
|---|---|
| Requisito | RNF03, seguridad básica |
| Objetivo | Comprobar que ni la API ni los registros devuelven la contraseña ni su hash. |
| Precondiciones | Base de datos de pruebas. |
| Datos de entrada | Usuario registrado con una contraseña conocida en la prueba. |
| Procedimiento | Prueba de pytest en el backend: registro, login y consulta de usuarios, revisando las respuestas y los logs capturados. |
| Resultado esperado | Ninguna respuesta ni log contiene la clave o el hash. |
| Resultado obtenido | 1 de 1 prueba automatizada aprobada (etapa 2, se repite en cada `./test.sh backend`). |
| Estado | Aprobado |

### CP-ST-10: validar el comportamiento de formularios (ejemplo 5)

| Campo | Valor |
|---|---|
| Requisito | RF01, RF02, RN1, usabilidad |
| Objetivo | Comprobar que los formularios de registro, login e incidencia validan, explican el error junto al campo y muestran los mensajes del servidor. |
| Precondiciones | Comunes. Un usuario ya registrado para probar el email repetido. |
| Datos de entrada | Registro vacío; email "correo-sin-arroba", contraseña "corta", confirmación "distinta"; email ya registrado; login vacío; contraseña incorrecta; título de 151 caracteres sin prioridad. |
| Procedimiento | 1. Enviar el registro vacío. 2. Enviar los datos inválidos. 3. Corregir el email. 4. Registrar con el email repetido. 5. Enviar el login vacío y con clave incorrecta. 6. Enviar la incidencia con título largo y sin prioridad. |
| Resultado esperado | Paso 1: tres errores (nombre, email y contraseña; la confirmación vacía coincide con la contraseña vacía). Paso 2: email y confirmación marcados con `aria-invalid` y "Las contraseñas no coinciden". Paso 3: el error del email desaparece. Paso 4: alerta del servidor y sigue en `/registro`. Paso 5: "Ingrese su email y su contraseña" y luego una alerta, sigue en `/login`. Paso 6: "no puede superar 150 caracteres" y prioridad marcada como inválida. |
| Resultado obtenido | Aprobado 4 de 4. Capturas `CP-ST-10-1` a `CP-ST-10-4`. |
| Estado | Aprobado |

### CP-ST-11: el texto con HTML no se ejecuta

| Campo | Valor |
|---|---|
| Requisito | Seguridad básica (inyección de código en el navegador) |
| Objetivo | Comprobar que el título y la descripción se muestran como texto aunque contengan HTML o scripts. |
| Precondiciones | Comunes, con sesión iniciada. |
| Datos de entrada | Título `<img src=x onerror="window.__xss=1"> Prueba <marca de tiempo>`; descripción `<script>window.__xss=2</script>`. |
| Procedimiento | 1. Crear la incidencia por la API. 2. Abrir su detalle y el listado. 3. Leer `window.__xss`. 4. Revisar la cabecera `X-Content-Type-Options` de Nginx. |
| Resultado esperado | El texto aparece literalmente; `window.__xss` no está definido; la cabecera vale `nosniff`. |
| Resultado obtenido | Aprobado 4 de 4. Captura `CP-ST-11-html-como-texto`. |
| Estado | Aprobado |

### CP-ST-12: el servidor no responde

| Campo | Valor |
|---|---|
| Requisito | Manejo de errores |
| Objetivo | Comprobar que, si la API no responde, la interfaz avisa con un mensaje claro y se recupera cuando vuelve. |
| Precondiciones | Comunes, con sesión iniciada. |
| Datos de entrada | Todas las peticiones a `/api/**` se cortan en el navegador (`connectionrefused`). No se detiene ningún contenedor: el fallo controlado de servicios es CP-DV-02, en la parte 2 de la etapa 6. |
| Procedimiento | 1. Cortar la red hacia la API. 2. Abrir "Indicadores". 3. Restablecer la red y recargar. |
| Resultado esperado | Alerta "No se pudo conectar con el servidor. Intente nuevamente."; al recargar se muestra el panel. |
| Resultado obtenido | Aprobado 4 de 4. Captura `CP-ST-12-sin-conexion`. |
| Estado | Aprobado |

## Defectos encontrados por estas pruebas

| ID | Caso que lo encontró | Prueba de regresión |
|---|---|---|
| DEF-010 | CP-ST-05 | Vitest CP-FE-06 (2 pruebas) y CP-ST-05 repetido 40 veces |
| DEF-011 | CP-ST-08 (celular) | Vitest CP-FE-07 y CP-FE-09 (1 prueba cada uno) y CP-ST-08 |

El detalle está en [defectos.md](defectos.md).
