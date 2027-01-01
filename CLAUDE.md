# IncidentFlow: guía del proyecto

Proyecto integrador de fin de curso (Octavo, Ingeniería de Software) para las asignaturas
**Desarrollo y Operaciones de Software (DevOps)** y **Verificación y Validación de Software (V&V)**.
La fuente de verdad es `PROYECTO INTEGRADOR DE FIN DE CURSO.pdf` en la raíz del proyecto.

## Datos del grupo

- Integrantes y roles (propuesta por confirmar con el grupo): Samuel Yambay (líder técnico y DevOps), Bryan Caguana (Scrum Master),
  Walter Reyes (pruebas de rendimiento), Evelin Parra (pruebas de sistema),
  Jonathan Lizano (Product Owner y documentación).
- Fecha de entrega: no definida; los sprints no llevan fechas estimadas.
- No atribuir a ningún integrante trabajo ya hecho ni inventar reuniones: el backlog asigna solo tareas pendientes.
- Sistema de trabajo: Windows 10 con Docker Desktop

## Reglas de trabajo (obligatorias)

1. Trabajar por etapas. Al terminar cada una: mostrar qué se hizo, cómo comprobarlo y esperar confirmación.
2. Cumplir todos los RF, RNF, reglas de negocio y criterios "Excelente" de las dos rúbricas.
3. No inventar resultados, defectos, métricas ni reuniones. Todo sale de ejecuciones reales.
   En los documentos, lo no ejecutado se marca como "Pendiente de ejecución".
4. Registrar en `docs/defectos.md` cada error real que aparezca, con los campos del PDF
   (identificador, descripción, severidad, pasos para reproducir, resultado esperado,
   resultado obtenido, estado, acción correctiva).
5. Sin contraseñas en el repositorio. Usar variables de entorno y `.env.example`.
   Los archivos `.env*` reales están en `.gitignore`.
6. Scripts `.sh` con finales de línea LF (forzado por `.gitattributes`) y compatibles con Git Bash.
   Ojo: en este equipo `bash` del PATH es el de WSL (`C:\Windows\system32\bash.exe`);
   usar Git Bash: `"C:\Program Files\Git\bin\bash.exe"`.
7. Código claro, con explicación de lo importante para poder defenderlo.
8. Todo en español y sin guiones largos.
9. No hacer push a GitHub sin preguntar.
10. No ejecutar comandos destructivos (`docker volume prune`, `docker system prune`,
    `docker compose down -v`, `rm -rf`, `git reset --hard`, `git push --force`, `DROP ...`)
    sin preguntar antes.

## Tecnologías

| Capa | Tecnología |
|---|---|
| Backend | Python 3.14, FastAPI, SQLAlchemy 2, Alembic, Pydantic v2 (monolito modular orientado a objetos) |
| Frontend | React con Vite, servido por Nginx en producción |
| Base de datos | PostgreSQL 16 |
| Seguridad | bcrypt para contraseñas, JWT (PyJWT) con lista de tokens revocados para el cierre de sesión |
| Pruebas | pytest, pytest-cov, Playwright (sistema web), Apache JMeter 5.6.3 (carga y estrés) |
| Análisis estático | ruff (backend), ESLint (frontend), `docker compose config` |
| Contenedores | Docker, Docker Compose |
| CI/CD | GitHub Actions |

## Requisitos (resumen del PDF)

### Funcionales
| Código | Requisito |
|---|---|
| RF01 | Registro de usuarios con información básica |
| RF02 | Iniciar y cerrar sesión |
| RF03 | Crear incidencias con título, descripción, prioridad y fecha |
| RF04 | Visualizar incidencias registradas |
| RF05 | Modificar información y estado de una incidencia |
| RF06 | Asignar una incidencia a un usuario responsable |
| RF07 | Estados: pendiente, en proceso, resuelta, cerrada |
| RF08 | Buscar por prioridad, responsable o estado |
| RF09 | Historial de cambios relevantes |
| RF10 | Panel de indicadores con estadísticas básicas |

### Reglas de negocio
| Código | Regla |
|---|---|
| RN1 | No se registra una incidencia sin título |
| RN2 | Prioridad: baja, media, alta o crítica |
| RN3 | Una incidencia cerrada no se modifica sin reabrirla |
| RN4 | Solo se asigna a un usuario registrado |
| RN5 | Fecha de resolución no anterior a la fecha de registro |
| RN6 | Sin permisos administrativos no se eliminan incidencias |

### No funcionales
| Código | Requisito | Criterio |
|---|---|---|
| RNF01 | Disponibilidad | Responde correctamente en la demostración y pruebas |
| RNF02 | Rendimiento | p95 de consultas < 2 s con 20 usuarios concurrentes durante 3 min |
| RNF03 | Seguridad | Contraseñas con hash apropiado |
| RNF04 | Portabilidad | Ejecución mediante contenedores Docker |
| RNF05 | Mantenibilidad | Módulos o clases con responsabilidades definidas |
| RNF06 | Automatización | Pruebas automáticas en pipeline CI |
| RNF07 | Trazabilidad | Requisitos relacionados con casos de prueba |
| RNF08 | Monitoreo | Registros para identificar errores y eventos |

### Mínimos exigidos por el PDF
- Casos de prueba documentados: 25 como mínimo (8 unitarias, 5 integración, 5 sistema,
  4 negativas y valores límite, 3 OO). Cada caso con: identificador, requisito, objetivo,
  precondiciones, datos de entrada, procedimiento, resultado esperado, resultado obtenido, estado.
- Cobertura sugerida: 80 % de líneas en la lógica de negocio.
- JMeter: carga 20 usuarios 3 min sobre el listado; estrés 20, 40, 60 usuarios.
  Reportar tiempo de respuesta, throughput, % errores y punto de degradación.
- Scripts: `setup.sh`, `run.sh`, `test.sh` con mensajes, validación de errores, códigos de salida e instrucciones.
- Tres ambientes: desarrollo, pruebas, producción o demostración.
- Pipeline: checkout, dependencias, análisis estático, pruebas, build de imagen,
  validación de compose, despliegue en demo, verificación, reporte.
- Monitoreo: endpoint `/health`, logs, métricas básicas, recuperación ante fallo controlado.
- Metodología ágil con roles, backlog, seguimiento y evidencias de reuniones reales.
- Informe técnico de 15 a 20 páginas con la estructura del PDF (sección 6).

## Herramientas instaladas (verificado el 2026-12-28)

| Herramienta | Estado |
|---|---|
| Git 2.56.0 | Instalado. `core.autocrlf` sin configurar (se controla con `.gitattributes`) |
| Git Bash 5.3.15 | Instalado en `C:\Program Files\Git\bin\bash.exe` |
| Docker 29.8.2 / Compose v5.6.0 | Instalado, motor Linux activo, 8 CPU, 3.8 GB de RAM asignada |
| Python 3.14.7 y pip | Instalado |
| Node 24.19.0 y npm 11.17.0 | Instalado |
| Java Temurin 25.0.5 | Instalado |
| JMeter 5.6.3 | Instalado en `C:\herramientas\apache-jmeter-5.6.3`, **no está en el PATH** |
| GitHub CLI (gh) | No instalado (opcional, útil para revisar el pipeline) |

## Estado de las etapas

| # | Etapa | Estado |
|---|---|---|
| 1 | Requisitos, arquitectura y backlog | Aprobada |
| 2 | Backend con pruebas unitarias, de integración y OO | Aprobada. 196 pruebas aprobadas, 98.3 % de cobertura (líneas y ramas), 3 defectos reales cerrados |
| 3 | Frontend | Aprobada. 57 pruebas Vitest aprobadas, 84.5 % de líneas, ESLint sin avisos, DEF-004 cerrado (hoy 70 pruebas, 86.0 %) |
| 4 | Docker, tres ambientes y scripts | Aprobada. `./test.sh` 4 de 4 etapas aprobadas, dev y prod `healthy`, DEF-005 y DEF-006 cerrados |
| 5 | Pipeline CI/CD | Aprobada y cerrada. PR #6 en `main` (`84000c8`), 5 de 5 trabajos en verde (https://github.com/Samuel-Yambay/incidentflow/actions/runs/53025883833). Bloqueo demostrado con el PR #5 (cerrado sin fusionar; rama `demo/pipeline-bloquea-prueba-fallida` conservada como evidencia). DEF-007 a DEF-009 cerrados |
| 6 | Pruebas de sistema, JMeter, monitoreo y fallo controlado | En revisión. Parte 1 (Playwright, PR #7) y parte 2 (JMeter, PR #8) en `main`: 44 de 44, RNF02 cumplido (p95 49 ms), DEF-010 a DEF-012. Parte 3 (fallo controlado, PR #9) en `main`: CP-DV-02 aprobado con `scripts/fallo_controlado.sh`; DEF-013 (503 y mensaje claro con un servicio caído) y DEF-014 (Nginx con DNS dinámico) cerrados con CP-DV-07, CP-DV-08 y CP-FE-11. Validación con usuarios: 1 sesión registrada (2026-12-31, usuario común); de ella salió DEF-015 (edición sin guardar), cerrado con CP-FE-12 en la rama `fix/edicion-sin-guardar`; faltan U8, administrador, E1 y otros evaluadores |
| 7 | Documentación de evidencias para el informe | Pendiente |

## Notas del entorno local

- Otro proyecto del usuario ("bosque") ocupa los puertos **5433** y **8080**. No tocar esos contenedores.
  IncidentFlow usa 5434 para la BD de pruebas local y usará 8088 para el frontend.
- BD de pruebas local: contenedor `incidentflow-bd-pruebas` (PostgreSQL 16, puerto 5434).
  Su URL está en `backend/.env.pruebas` (ignorado por git).
- Backend local: `backend/.venv` con Python 3.14. Ejecutar la API con
  `uvicorn app.main:crear_app --factory`.
- Starlette 1.x pide `httpx2` para `TestClient` (no `httpx`).
- Correos de prueba: usar `@example.com`; `email-validator` rechaza `.test` (DEF-001).

## Convenciones del backend

- Capas por módulo: `dominio.py` (reglas, sin FastAPI ni BD), `servicio.py` (casos de uso,
  dependencias por constructor), `repositorio.py` (SQLAlchemy), `modelos.py`, `esquemas.py`, `rutas.py`.
- Errores de dominio en `app/nucleo/errores.py`; el manejador global los traduce a HTTP.
- Cada prueba lleva `@pytest.mark.caso("CP-XX-NN")`; pytest genera `backend/reportes/casos_prueba.md`.
- Tablas nuevas: agregar migración Alembic en `backend/migraciones/versions/`.

## Docker y scripts

- `compose.yaml` + `compose.{dev,test,prod}.yaml` con `--env-file .env.{dev,test,prod}`; proyectos
  `incidentflow-dev`, `incidentflow-test`, `incidentflow-prod`. Puertos: dev 5173, 8000 y 5435;
  test 8089; prod 8088. Usar siempre `./run.sh` y `./test.sh` (arman el comando completo).
- `scripts/comun.sh` define `MSYS_NO_PATHCONV=1`: no pasar rutas `/tmp` a programas de Windows (DEF-005).
- `./run.sh AMB detener` hace `down` SIN `-v`. Volúmenes con datos: `incidentflow-dev_datos-dev`,
  `incidentflow-prod_datos-prod`.
- Backend en producción: un proceso de Uvicorn por contenedor. Métricas y control de admisión son por
  proceso; para varias réplicas hay que centralizar métricas y que la suma de pools (30 por réplica) no
  supere `max_connections` de PostgreSQL (100).

## Git y CI

- Repositorio en https://github.com/Samuel-Yambay/incidentflow (público). `.gitattributes` fuerza LF en todo.
- Commits con `user.email` local `197133272+Samuel-Yambay@users.noreply.github.com` y sin líneas de
  atribución de Claude (ni en commits ni en pull requests).
- Todo cambio a `main` entra por pull request (desde 2026-12-31). Regla de GitHub "proteger-main": exige
  los trabajos 1 a 4 para fusionar, impide borrar `main` y bloquea el force push.
- Ramas locales de respaldo `respaldo/main` y `respaldo/fix-publicacion-ghcr`: no subirlas. La etapa 5 ya
  se cerró; borrarlas solo cuando el usuario lo autorice.
- Cobertura del backend: usar 98.3 % (líneas y ramas, la que compara `fail_under`); 99.2 % es solo líneas.
- Un segundo clon en el mismo equipo comparte volúmenes: usar `COMPOSE_PROJECT_NAME` distinto.
- Workflow `.github/workflows/ci-cd.yml`: 5 trabajos; el 5 (entrega a GHCR) exige el ambiente
  `produccion` con revisores en GitHub. Validar cambios con actionlint y ShellCheck (imágenes
  `rhysd/actionlint` y `koalaman/shellcheck:stable`).

## Pruebas de sistema (Playwright)

- Carpeta `e2e/` (Playwright 1.66.1 y @axe-core/playwright). Casos en `e2e/pruebas/*.spec.js`, nombre de
  cada prueba empieza con `CP-ST-NN`; detalle en `docs/casos_prueba_sistema.md`.
- Ejecutar con `scripts/pruebas_sistema.sh` (o `./test.sh web`): corre en la imagen
  `mcr.microsoft.com/playwright:v1.66.1-noble` dentro de la red `incidentflow-test_default`, URL `http://frontend`.
  En este equipo Firefox de Playwright no arranca en Windows (`spawn UNKNOWN`, causa no determinada; no se
  tocó ninguna configuración de seguridad): por eso se usa siempre la imagen de Linux.
- `workers: 1` porque CP-ST-06 compara totales globales. Usuarios propios por prueba con `@example.com`
  y clave aleatoria; nunca la cuenta de administrador. Las capturas enmascaran los campos de contraseña.
- Reportes en `e2e/reportes/` (ignorado). Evidencia elegida en `docs/evidencias/pruebas_sistema/`
  (`node e2e/resumen.js <salida>` genera la tabla por navegador).
- En el pipeline van como pasos dentro del trabajo 3; no renombrar los trabajos 1 a 5 (regla proteger-main).

## Monitoreo y fallo controlado

- `scripts/fallo_controlado.sh [bd|backend|ambos|ip] [--completo] [--capturas]` sobre el ambiente prod
  encendido. Sin opciones dura unos 70 s; con `--capturas`, unos 105 s (imagen de Playwright y
  `e2e/capturas_fallo.mjs`, coordinados por archivos `listo-*` y `seguir-*`).
- La trampa `restaurar` (EXIT) enciende primero los servicios detenidos y después escribe: con Ctrl+C
  la señal también mata a `tee` y un mensaje con SIGPIPE cortaba la restauración. Si `/health` no
  vuelve, reinicia el frontend. Probado con INT al grupo de procesos y con TERM.
- Escenario `ip` (DEF-014): contenedores temporales `incidentflow-prod-ocupa-ip-N` (imagen
  postgres:16-alpine con `sleep`) ocupan la IP libre del backend; se detienen solos (`--rm`).
- Salidas en `reportes/fallo_controlado/` (ignorado); evidencia en `docs/evidencias/fallo_controlado/`,
  análisis en `docs/fallo_controlado.md`. Las métricas de `/api/metricas` se reinician con el backend.
- Nginx usa `resolver 127.0.0.11 valid=10s` y `proxy_pass $api_backend` (variable): no volver a un
  bloque `upstream` con nombre fijo (DEF-014). El healthcheck del frontend solo pide `/`.
- Con la BD caída la API responde 503 `servicio_no_disponible` (DEF-013), no 500.

## Pruebas de rendimiento (JMeter)

- `scripts/rendimiento.sh carga|estres|niveles N...|resumen|detener`. JMeter 5.6.3 en modo consola con
  `java -jar` desde `JMETER_HOME` (por defecto `C:\herramientas\apache-jmeter-5.6.3`); no está en el PATH.
- Ambiente aislado `incidentflow-rendimiento` (`compose.rendimiento.yaml`, `.env.rendimiento` ignorado,
  puerto 127.0.0.1:8090, volumen `incidentflow-rendimiento_datos-rendimiento` solo con datos sintéticos).
- Datos: 60 usuarios `cargaN@example.com` (clave aleatoria en `.env.rendimiento`, pasada a JMeter con un
  archivo `-q` temporal) y 3000 incidencias de `rendimiento/datos_sinteticos.sql`.
- Plan `rendimiento/plan_listado.jmx`: login una vez por hilo (excluido de las métricas con
  `sample_filter`), luego `GET /api/incidencias` con 10 consultas variadas y pausa de 1 a 2 s.
- `rendimiento/resumen.py` calcula percentiles, throughput, errores y CPU y memoria; resultados crudos en
  `rendimiento/resultados/` (ignorado). Evidencia y análisis: `docs/evidencias/rendimiento/` y `docs/rendimiento.md`.
- Los contenedores de bosque se apagan con `docker stop` para medir; nunca se borran ni se modifican.

## Convenciones del frontend

- `src/api/cliente.js` es el único punto que habla con el backend (`ErrorApi` con estado y código).
- `src/utilidades/dominio.js` repite las reglas del backend para validar antes de enviar.
- `useDatos(cargar, clave)`: carga datos y recarga cuando cambia la clave (texto, no arreglo).
- Pruebas Vitest junto al código (`*.test.js[x]`), agrupadas con `describe('CP-FE-NN ...')`.
- Desarrollo local: `backend/.env.local` (ignorado) apunta a la BD `incidentflow_dev` del contenedor
  5434; `.claude/launch.json` arranca backend (8000) y Vite (5173).

## Documentos clave

- `docs/arquitectura.md`: arquitectura, decisiones y estructura de carpetas.
- `docs/backlog.md`: metodología Scrum, roles, historias y sprints.
- `docs/trazabilidad.md`: matriz requisito a caso de prueba.
- `docs/plan_pruebas.md`: plan de V&V (objetivos, alcance, niveles, criterios, riesgos).
- `docs/defectos.md`: registro de defectos reales.
