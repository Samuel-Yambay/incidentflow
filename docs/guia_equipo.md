# Guía del equipo de IncidentFlow

Esta guía es para un integrante que llega sin contexto: qué hay hecho, cómo ejecutarlo en
Windows desde cero, cómo trabajar con git y qué falta. Última actualización: 2026-12-31 (probada desde un clon limpio el 2026-12-28).

## 1. En qué punto estamos

| # | Etapa | Estado | Resultado real |
|---|---|---|---|
| 1 | Requisitos, arquitectura y backlog | Aprobada | `docs/arquitectura.md`, `docs/backlog.md`, `docs/trazabilidad.md` |
| 2 | Backend con pruebas | Aprobada | 200 pruebas pytest aprobadas, 98.3 % de cobertura (líneas y ramas) |
| 3 | Frontend React | Aprobada | 70 pruebas Vitest aprobadas, 86.0 % de líneas |
| 4 | Docker, tres ambientes y scripts | Aprobada | `./test.sh` aprobado; dev y prod `healthy` |
| 5 | Pipeline CI/CD | Aprobada | 5 de 5 trabajos en verde en `main` (https://github.com/Samuel-Yambay/incidentflow/actions/runs/53025883833); bloqueo demostrado con el pull request #5 |
| 6 | Pruebas de sistema, JMeter, monitoreo y fallo controlado | En revisión | Parte 1: Playwright 44 de 44. Parte 2: JMeter, RNF02 cumplido (p95 49 ms con 20 usuarios). Parte 3: fallo controlado de la BD y del backend detectado en menos de 6 s y recuperado sin pérdida de datos (`docs/fallo_controlado.md`) |
| 7 | Evidencias para el informe | Pendiente | |

**Punto exacto donde quedamos:** las tres partes de la etapa 6 (pull requests #7, #8 y #9) ya están
en `main`. `scripts/fallo_controlado.sh` detiene la base de datos o el backend del ambiente prod,
mide la detección y la recuperación y siempre deja el sistema restaurado; encontró DEF-013 y
DEF-014, ya corregidos. La validación con usuarios (`docs/validacion_usuarios.md`) tiene una sesión
registrada (2026-12-31, usuario común) y de ella salió DEF-015: al asignar un responsable o cambiar
el estado con "Editar datos" abierto, se perdía lo escrito. La corrección y su prueba de regresión
(CP-FE-12) están en la rama `fix/edicion-sin-guardar`, pendiente de fusionar por pull request.
Faltan sesiones de validación (U8, administrador, E1 y otros evaluadores) y la etapa 7 (evidencias
para el informe).

Defectos reales registrados: 15, todos cerrados; DEF-008 como mitigado, porque su causa no se demostró
(ver `docs/defectos.md`).

## 2. Mapa del repositorio

| Ruta | Qué contiene |
|---|---|
| `backend/app/` | API FastAPI. Cada módulo tiene `dominio.py` (reglas), `servicio.py` (casos de uso), `repositorio.py` (BD), `rutas.py` (HTTP) |
| `backend/tests/` | Pruebas: `unitarias/`, `negativas/`, `oo/`, `integracion/` |
| `frontend/src/` | Interfaz React: `api/` (cliente HTTP), `paginas/`, `componentes/`, `utilidades/` |
| `e2e/` | Pruebas de sistema con Playwright: `pruebas/*.spec.js`, configuración y `resumen.js` |
| `compose*.yaml` | Servicios Docker y ajustes de cada ambiente |
| `setup.sh`, `run.sh`, `test.sh` | Scripts de preparación, ejecución y pruebas |
| `scripts/` | Funciones comunes, verificación del despliegue y pruebas de sistema (`pruebas_sistema.sh`) |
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
./test.sh                     # análisis estático, backend, frontend, sistema y web
./test.sh backend             # solo una etapa: estatico | backend | frontend | sistema | web
```

Resultado en pantalla y en `reportes/resumen_pruebas.md`. Detalle en `backend/reportes/`
(cobertura HTML, JUnit, resultado por caso de prueba), `frontend/reportes/` y `e2e/reportes/`.

### Pruebas de sistema web (Playwright)

La etapa `web` ejecuta los casos CP-ST en Chromium, Firefox, WebKit y una vista de celular
(Pixel 7), contra el ambiente test. Corre dentro de la imagen oficial
`mcr.microsoft.com/playwright:v1.66.1-noble` (unos 3.7 GB la primera vez), así que no hace falta
instalar navegadores en Windows. Con el ambiente test ya levantado se puede usar el script directo y
pasarle argumentos de Playwright:

```bash
./run.sh test
scripts/pruebas_sistema.sh                              # los cuatro navegadores
scripts/pruebas_sistema.sh --project=firefox            # uno solo
scripts/pruebas_sistema.sh pruebas/seguridad.spec.js    # un archivo
```

- Reporte HTML: `e2e/reportes/html/index.html`. Capturas: `e2e/reportes/capturas/<navegador>/`.
  Las capturas tapan los campos de contraseña.
- Las pruebas crean sus propios usuarios con correo `@example.com` y una clave aleatoria; nunca usan
  la cuenta de administrador.
- Para guardar evidencia: `cd e2e && node resumen.js ../docs/evidencias/pruebas_sistema/resultado.md`
  y copie las capturas que necesite a `docs/evidencias/pruebas_sistema/`.
- Detalle de cada caso: `docs/casos_prueba_sistema.md`.

### Pruebas de rendimiento (JMeter)

Usan JMeter 5.6.3 en modo consola (sin interfaz gráfica) desde `C:\herramientas\apache-jmeter-5.6.3`;
si lo instaló en otra carpeta, defina `JMETER_HOME`. Necesita Java. Corren contra un ambiente
aislado, `incidentflow-rendimiento` (puerto 127.0.0.1:8090), con las imágenes y los límites de
memoria de producción y su propio volumen: no toca los datos de dev ni de prod.

```bash
scripts/rendimiento.sh carga             # CP-PR-01: 20 usuarios, 3 minutos
scripts/rendimiento.sh estres            # CP-PR-02: 20, 40 y 60 usuarios, 60 s de pausa entre niveles
scripts/rendimiento.sh niveles 100 150   # niveles extra
scripts/rendimiento.sh resumen           # vuelve a calcular el resumen
scripts/rendimiento.sh detener           # apaga el ambiente (conserva su volumen)
```

- La primera vez crea `.env.rendimiento` (ignorado por git), registra 60 usuarios de carga
  `cargaN@example.com` con una clave aleatoria guardada solo en ese archivo y carga 3000 incidencias
  sintéticas (`rendimiento/datos_sinteticos.sql`).
- Cada ejecución deja en `rendimiento/resultados/<fecha>-<tipo>/` el `.jtl`, el registro de JMeter,
  el reporte HTML y `recursos.csv` (CPU y memoria de `docker stats`). Esa carpeta está en `.gitignore`;
  la evidencia elegida va a `docs/evidencias/rendimiento/`.
- Para medir bien, cierre los programas pesados y apague los ambientes que no use. El análisis
  completo está en `docs/rendimiento.md`.

### Monitoreo y fallo controlado

Con el ambiente prod encendido (`./run.sh prod`), desde Git Bash:

```bash
scripts/fallo_controlado.sh                       # demostración en vivo: A (BD) y B (backend), unos 70 s
scripts/fallo_controlado.sh --capturas            # igual, con capturas del navegador, unos 105 s
scripts/fallo_controlado.sh bd --completo         # solo A, esperando además el "unhealthy" de Docker
scripts/fallo_controlado.sh ip                    # escenario C: regresión de DEF-014
```

- Crea un usuario de control con clave aleatoria (solo en memoria) y una incidencia, provoca el
  fallo con `docker stop`, mide cuánto tarda `/health` en detectarlo, muestra lo que recibe el
  usuario y los logs, y restaura con `docker compose start`. Al final comprueba que la sesión y la
  incidencia siguen.
- Pase lo que pase (error o Ctrl+C), al salir enciende los servicios detenidos. Si la ventana se
  cierra a la fuerza y algo queda apagado, `./run.sh prod` lo vuelve a encender.
- Cada ejecución queda en `reportes/fallo_controlado/<fecha>/` (ignorado por git): salida, estado
  de los contenedores, métricas, logs y capturas. La evidencia elegida está en
  `docs/evidencias/fallo_controlado/` y el análisis en `docs/fallo_controlado.md`.
- Métricas con sesión de administrador: `GET /api/metricas`. Se reinician cuando se reinicia el
  backend, porque viven en memoria.

Sin Docker (más rápido mientras programa), ver las secciones "sin Docker" del `README.md`.

Reglas para las pruebas nuevas:

- Backend: marque cada prueba con `@pytest.mark.caso("CP-XX-NN")` y agréguela a `docs/trazabilidad.md`.
- Frontend: agrupe con `describe('CP-FE-NN ...')`.
- Sistema: empiece el nombre de la prueba con `CP-ST-NN` y use `evidencia()` de `e2e/pruebas/apoyo.js` para las capturas.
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
| `No existe la red incidentflow-test_default` (código 5) al correr Playwright | El ambiente test no está levantado | `./run.sh test` y repita |
| Algo quedó apagado tras una demostración interrumpida (la aplicación responde 502 o 503) | La ventana se cerró antes de que `scripts/fallo_controlado.sh` restaurara | `./run.sh prod` enciende lo que esté detenido |
| Playwright local en Windows: Firefox no abre (`spawn UNKNOWN`) | Visto en el equipo de desarrollo, causa no determinada | Use `scripts/pruebas_sistema.sh`, que corre los navegadores en Linux dentro de Docker |

Ver qué programa usa un puerto (PowerShell):

```powershell
Get-NetTCPConnection -LocalPort 8088 -State Listen | Select-Object LocalPort, OwningProcess
docker ps --format "table {{.Names}}\t{{.Ports}}"
```

## 9. Tareas pendientes para repartir

Los responsables son una propuesta por confirmar con el grupo (ver `docs/backlog.md`, sección 2).

| Tarea | Etapa | Responsable |
|---|---|---|
| Registrar las reuniones reales (planificación, revisión, retrospectiva) en `docs/seguimiento.md` (TT17) | Todas | Bryan Caguana (Scrum Master) |
| Crear el tablero en GitHub Projects con las historias y tareas del backlog | Todas | Jonathan Lizano (Product Owner) |
| Revisar las historias de usuario "En revisión" del backlog | Todas | Jonathan Lizano (Product Owner) |
| Revisar y ejecutar en su equipo las pruebas de sistema con Playwright (TT11) | 6 | Evelin Parra |
| Revisar y repetir en su equipo las pruebas de JMeter (CP-PR-01, CP-PR-02, TT12) y defender el análisis de `docs/rendimiento.md` | 6 | Walter Reyes |
| Ensayar la demostración de fallo controlado con `scripts/fallo_controlado.sh` y saber explicar `docs/fallo_controlado.md` (CP-DV-02, TT13) | 6 | Todo el grupo |
| Completar la validación con usuarios de `docs/validacion_usuarios.md` (ya hay una sesión de usuario común; faltan U8, administrador, E1 y otros evaluadores) y llenar las hojas con resultados reales (TT14) | 6 | Evelin Parra y Jonathan Lizano |
| Capturas del pipeline en verde y de la demostración de bloqueo como evidencia | 7 | Samuel Yambay |
| Informe técnico de 15 a 20 páginas, evidencias y guion de defensa (TT15) | 7 | Jonathan Lizano, con aportes de todos |
| Decidir las actualizaciones de Dependabot (Python 3.15, Node 26, Nginx 1.31) | Después de la 7 | Samuel Yambay |
