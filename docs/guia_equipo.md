# Guía del equipo de IncidentFlow

Esta guía es para un integrante que llega sin contexto: qué hay hecho, cómo ejecutarlo en
Windows desde cero, cómo trabajar con git y qué falta. Última actualización: 2026-12-31 (probada desde un clon limpio el 2026-12-28).

## 1. En qué punto estamos

| # | Etapa | Estado | Resultado real |
|---|---|---|---|
| 1 | Requisitos, arquitectura y backlog | Aprobada | `docs/arquitectura.md`, `docs/backlog.md`, `docs/trazabilidad.md` |
| 2 | Backend con pruebas | Aprobada | 198 pruebas pytest aprobadas, 98.3 % de cobertura (líneas y ramas) |
| 3 | Frontend React | Aprobada | 57 pruebas Vitest aprobadas, 84.5 % de líneas |
| 4 | Docker, tres ambientes y scripts | Aprobada | `./test.sh` con 4 de 4 etapas aprobadas; dev y prod `healthy` |
| 5 | Pipeline CI/CD | En curso | 5 de 5 trabajos en verde en `main` (https://github.com/Samuel-Yambay/incidentflow/actions/runs/52295737689); imágenes en GHCR. Bloqueo demostrado con el pull request #5: en rojo con la prueba fallida y en verde tras corregirla |
| 6 | Pruebas de sistema, JMeter, monitoreo y fallo controlado | Pendiente | |
| 7 | Evidencias para el informe | Pendiente | |

**Punto exacto donde quedamos:** el pipeline está en verde en `main` (merge `796ef3f` del pull
request #4) y esta guía se probó desde un clon limpio. La demostración de bloqueo está hecha: el pull
request #5 (https://github.com/Samuel-Yambay/incidentflow/pull/5) con una prueba fallida a propósito quedó en rojo y GitHub impidió fusionarlo. Tras
corregir la prueba en la misma rama, el pipeline volvió a verde (https://github.com/Samuel-Yambay/incidentflow/actions/runs/53024270541) y la fusión se
desbloqueó. El #5 se cerró sin fusionar, porque era solo una demostración; su rama
`demo/pipeline-bloquea-prueba-fallida` se conserva como evidencia. Falta llevar esta documentación
a `main` por pull request y cerrar la etapa 5. La etapa 6 todavía no empieza.

Defectos reales registrados: 9, todos cerrados; DEF-008 como mitigado, porque su causa no se demostró
(ver `docs/defectos.md`).

## 2. Mapa del repositorio

| Ruta | Qué contiene |
|---|---|
| `backend/app/` | API FastAPI. Cada módulo tiene `dominio.py` (reglas), `servicio.py` (casos de uso), `repositorio.py` (BD), `rutas.py` (HTTP) |
| `backend/tests/` | Pruebas: `unitarias/`, `negativas/`, `oo/`, `integracion/` |
| `frontend/src/` | Interfaz React: `api/` (cliente HTTP), `paginas/`, `componentes/`, `utilidades/` |
| `compose*.yaml` | Servicios Docker y ajustes de cada ambiente |
| `setup.sh`, `run.sh`, `test.sh` | Scripts de preparación, ejecución y pruebas |
| `scripts/` | Funciones comunes y verificación del despliegue |
| `.github/workflows/ci-cd.yml` | Pipeline CI/CD |
| `docs/` | Arquitectura, backlog, trazabilidad, plan de pruebas, defectos y esta guía |
| `CLAUDE.md` | Resumen técnico del proyecto y reglas de trabajo |

## 3. Instalación desde cero en Windows

Necesario para ejecutar todo con Docker:

1. **Git para Windows** (incluye Git Bash): https://git-scm.com/download/win.
   Deje las opciones por defecto.
2. **Docker Desktop**: https://www.docker.com/products/docker-desktop/.
   Durante la instalación acepte usar **WSL 2**. Reinicie el equipo si lo pide.
   Abra Docker Desktop y espere a que diga "Engine running".
3. Compruebe en PowerShell:

```powershell
git --version
docker version
docker compose version
```

Opcional, solo para trabajar sin Docker o ejecutar las pruebas en local (sección 6):

- **Python 3.14** desde https://www.python.org/downloads/ (marque "Add python.exe to PATH").
- **Node.js 24** desde https://nodejs.org/.
- Para la etapa 6: **Java 17 o superior** y **Apache JMeter 5.6.3**.

## 4. Primera ejecución

Abra **Git Bash** (menú Inicio, "Git Bash"). No use `bash` desde PowerShell: en muchos equipos
ese comando abre el bash de WSL, que no ve las mismas rutas (ver sección 8).

```bash
git clone https://github.com/Samuel-Yambay/incidentflow.git
cd incidentflow
./setup.sh
```

`setup.sh` comprueba Docker, crea `.env.dev`, `.env.test` y `.env.prod` con claves aleatorias,
valida Compose y construye las imágenes. La primera vez tarda varios minutos.
Los archivos `.env.*` son personales: nunca se suben a GitHub.

**Una sola copia del repositorio por equipo.** Los ambientes se llaman `incidentflow-dev`,
`incidentflow-test` e `incidentflow-prod` sin importar la carpeta. Una segunda copia en el mismo
equipo usaría los mismos volúmenes de datos, pero con las claves nuevas de su propio `setup.sh`,
y el backend no podría conectarse a la base. Si necesita una segunda copia, ejecútela con otro
nombre de proyecto, por ejemplo `COMPOSE_PROJECT_NAME=copia-prod ./run.sh prod`.

## 5. Levantar cada ambiente

| Ambiente | Comando | Abrir en el navegador |
|---|---|---|
| Desarrollo (recarga al guardar) | `./run.sh dev` | http://localhost:5173 (API: http://localhost:8000/docs) |
| Pruebas | `./run.sh test` | http://localhost:8089 |
| Producción o demostración | `./run.sh prod` | http://localhost:8088 |

Otras acciones:

```bash
./run.sh prod estado          # contenedores y /health
./run.sh prod logs backend    # últimos registros de un servicio
./run.sh prod detener         # apaga el ambiente y CONSERVA los datos
```

**Contraseña del administrador local.** Cada ambiente crea un administrador al arrancar. El
email es `admin@example.com` y la clave es aleatoria, guardada en su archivo `.env`:

```bash
grep '^ADMIN_CLAVE=' .env.prod
```

Desde PowerShell:

```powershell
Select-String -Path .env.prod -Pattern '^ADMIN_CLAVE='
```

Cambie `.env.prod` por `.env.dev` o `.env.test` según el ambiente.

## 6. Correr las pruebas

Todo dentro de Docker, igual que el pipeline:

```bash
./test.sh                     # análisis estático, backend, frontend y sistema
./test.sh backend             # solo una etapa: estatico | backend | frontend | sistema
```

Resultado en pantalla y en `reportes/resumen_pruebas.md`. Detalle en `backend/reportes/`
(cobertura HTML, JUnit, resultado por caso de prueba) y `frontend/reportes/`.

Sin Docker (más rápido mientras programa), ver las secciones "sin Docker" del `README.md`.

Reglas para las pruebas nuevas:

- Backend: marque cada prueba con `@pytest.mark.caso("CP-XX-NN")` y agréguela a `docs/trazabilidad.md`.
- Frontend: agrupe con `describe('CP-FE-NN ...')`.
- La cobertura mínima es 80 %; si baja, las pruebas y el pipeline fallan.

## 7. Trabajar con ramas, commits y pull requests

La rama `main` siempre debe estar en verde. **Desde el 2026-12-31 todo cambio a `main` entra por
pull request**: nadie hace commit ni push directo a `main`.

GitHub lo hace cumplir con la regla de rama **"proteger-main"**:

- Para fusionar un pull request deben pasar los trabajos 1 a 4 del pipeline (análisis estático,
  pruebas, build y despliegue demo, reporte). Si alguno falla, el botón de fusionar queda bloqueado.
- No se puede borrar la rama `main`.
- No se puede hacer force push a `main`.

Así se comprobó con el pull request #5: tenía una prueba que fallaba a propósito, el trabajo 2
falló y GitHub bloqueó la fusión; al corregirla, los trabajos 1 a 4 pasaron y la fusión se desbloqueó (ver `docs/trazabilidad.md`, CP-DV-04).

```bash
git switch main
git pull
git switch -c feature/nombre-corto        # por ejemplo: feature/pruebas-playwright
# ... cambios ...
./test.sh                                 # antes de subir
git add archivo1 archivo2
git commit -m "Agrega pruebas de sistema del login"
git push -u origin feature/nombre-corto
```

Luego, en GitHub, abra un **pull request** hacia `main`:

1. El pipeline se ejecuta solo sobre el pull request. Si sale en rojo, abra el trabajo fallido,
   lea el registro, corrija en la misma rama y vuelva a hacer push.
2. Otro integrante revisa el cambio (es parte de la definición de terminado).
3. Con el pipeline en verde y la revisión aprobada, se hace "Merge".
4. Al llegar a `main`, el trabajo 5 del pipeline espera la **aprobación del revisor del ambiente
   `produccion`** antes de publicar las imágenes en GHCR.

Convenciones:

- Prefijos de rama: `feature/` (funcionalidad), `fix/` (corrección), `docs/` (documentación), `test/` (pruebas).
- Mensajes de commit en español, en presente y describiendo el cambio ("Corrige...", "Agrega...").
- Si encuentra un error real, regístrelo en `docs/defectos.md` con todos sus campos.
- Nunca suba archivos `.env.*` (excepto `.env.example`), contraseñas ni reportes generados.
- No use `git push --force` sobre `main`. Reescribir `main` cierra los pull requests abiertos contra
  ella (pasó el 2026-12-28 con los de Dependabot).

## 8. Problemas comunes

| Síntoma | Causa | Solución |
|---|---|---|
| `[ERROR] Docker no está en ejecución` (código 2) | Docker Desktop apagado o iniciando | Abra Docker Desktop y espere "Engine running"; repita el comando |
| `No existe .env.prod` (código 3) | No se ejecutó `setup.sh` | `./setup.sh` |
| `bind: address already in use` o "port is already allocated" | Otro programa usa el puerto (5173, 8000, 8088, 8089, 5435) | Vea quién lo usa (comando abajo) y deténgalo, o cambie `FRONTEND_PUERTO`, `BACKEND_PUERTO` o `BD_PUERTO` en el `.env` del ambiente |
| En PowerShell `bash ./setup.sh` falla con rutas raras o "No such file" | El `bash` del PATH es el de WSL | Use Git Bash, o `& "C:\Program Files\Git\bin\bash.exe" ./setup.sh` |
| `/usr/bin/env: 'bash\r': No such file or directory` | El script quedó con finales CRLF | `.gitattributes` fuerza LF; vuelva a obtener el archivo: `git checkout -- setup.sh` |
| El ambiente no queda `healthy` (código 4 o 5) | Error al iniciar el backend o la BD | `./run.sh prod logs backend` y lea el último error |
| La API no acepta la clave de la BD tras cambiar el `.env` | El volumen guarda la BD creada con la clave anterior | Vuelva a poner la clave anterior. Borrar el volumen elimina los datos: consúltelo con el equipo antes |
| Todo va muy lento | Varios ambientes encendidos a la vez | Apague los que no use con `./run.sh AMBIENTE detener` |

Ver qué programa usa un puerto (PowerShell):

```powershell
Get-NetTCPConnection -LocalPort 8088 -State Listen | Select-Object LocalPort, OwningProcess
docker ps --format "table {{.Names}}\t{{.Ports}}"
```

## 9. Tareas pendientes para repartir

| Tarea | Etapa | Rol sugerido |
|---|---|---|
| Completar integrantes, roles y fecha de entrega en `docs/backlog.md` y `CLAUDE.md` | Todas | Scrum Master |
| Registrar las reuniones reales (planificación, revisión, retrospectiva) en `docs/seguimiento.md` | Todas | Scrum Master |
| Crear el tablero en GitHub Projects con las historias y tareas del backlog | Todas | Product Owner |
| Dejar capturas del pipeline en verde y de la demostración de bloqueo como evidencia | 5 | DevOps |
| Pruebas de sistema con Playwright en Chromium y Firefox (CP-ST-01 a CP-ST-08) | 6 | QA y frontend |
| Plan JMeter: carga de 20 usuarios por 3 minutos y estrés con 20, 40 y 60 (CP-PR-01, CP-PR-02) | 6 | QA |
| Demostración de fallo controlado y recuperación (CP-DV-02) | 6 | DevOps |
| Validación funcional con escenarios de usuario | 6 | Product Owner y QA |
| Informe técnico de 15 a 20 páginas, capturas y guion de defensa | 7 | Todos |
| Decidir las actualizaciones de Dependabot (Python 3.15, Node 26, Nginx 1.31) después de la entrega | Después de la 7 | DevOps |
