# IncidentFlow

Plataforma web de gestión de incidencias tecnológicas para TechSolutions.
Proyecto integrador de DevOps y Verificación y Validación de Software.

## Estructura

```text
backend/          API REST FastAPI (monolito modular), pruebas y Dockerfile
frontend/         Interfaz React (Vite), pruebas Vitest, Dockerfile y configuración de Nginx
e2e/              Pruebas de sistema con Playwright (Chromium, Firefox, WebKit y celular)
rendimiento/      Plan JMeter, consultas y datos sintéticos de las pruebas de rendimiento
compose*.yaml     Servicios base y ajustes de los ambientes dev, test y prod
setup.sh run.sh test.sh   Scripts de preparación, ejecución y pruebas
scripts/comun.sh  Funciones compartidas por los scripts
docs/             Arquitectura, backlog, trazabilidad, plan de pruebas y defectos
```

## Inicio rápido con Docker (recomendado)

Requisitos: Docker Desktop en ejecución y Git Bash (incluido en Git para Windows).
Abra **Git Bash** en la carpeta del proyecto. En este equipo el comando `bash` de PowerShell
es el de WSL; desde PowerShell use la ruta completa:
`& "C:\Program Files\Git\bin\bash.exe" ./setup.sh`.

```bash
./setup.sh          # verifica herramientas, crea .env.dev/.env.test/.env.prod y construye imágenes
./run.sh prod       # producción o demostración: http://localhost:8088
./test.sh           # análisis estático y todas las pruebas dentro de contenedores
```

| Ambiente | Comando | Aplicación | Detalles |
|---|---|---|---|
| Desarrollo | `./run.sh dev` | http://localhost:5173 | Recarga automática; API en 127.0.0.1:8000/docs; PostgreSQL en 127.0.0.1:5435 |
| Pruebas | `./run.sh test` o `./test.sh` | http://localhost:8089 | Imágenes de producción; base de datos en memoria |
| Producción o demo | `./run.sh prod` | http://localhost:8088 | Solo Nginx publicado; reinicio automático; sin `/docs` |

Otras acciones: `./run.sh prod estado`, `./run.sh prod logs backend`, `./run.sh prod detener`
(conserva los datos). Cada script muestra su ayuda con `--ayuda`.

El administrador inicial de cada ambiente es `ADMIN_EMAIL`; su clave aleatoria está en
`ADMIN_CLAVE` del archivo `.env` correspondiente (no se sube a GitHub).

Códigos de salida de los scripts: 0 correcto, 1 uso incorrecto, 2 falta una herramienta o
Docker no está en ejecución, 3 configuración inválida, 4 no se pudo construir o iniciar,
5 verificación de salud fallida, 6 pruebas fallidas.

Reportes de `./test.sh`: `reportes/resumen_pruebas.md`, `backend/reportes/` (JUnit, cobertura,
resultado por caso), `frontend/reportes/` (JUnit y cobertura) y `e2e/reportes/` (Playwright: HTML,
JUnit y capturas). La etapa `web` (`./test.sh web` o `scripts/pruebas_sistema.sh`) corre Playwright
dentro de Docker contra el ambiente test.

## Pruebas de rendimiento (JMeter)

Con JMeter 5.6.3 en `C:\herramientas\apache-jmeter-5.6.3` (o `JMETER_HOME`) y Java:

```bash
scripts/rendimiento.sh carga     # 20 usuarios durante 3 minutos (RNF02)
scripts/rendimiento.sh estres    # 20, 40 y 60 usuarios
```

Usa un ambiente aislado (`compose.rendimiento.yaml`, puerto 127.0.0.1:8090) con datos sintéticos.
Resultados y análisis: [docs/rendimiento.md](docs/rendimiento.md).

## Monitoreo y fallo controlado

Con el ambiente prod encendido (`./run.sh prod`):

```bash
scripts/fallo_controlado.sh              # detiene la BD y luego el backend, mide y restaura (unos 70 s)
scripts/fallo_controlado.sh --capturas   # además guarda lo que ve el usuario en el navegador
```

Siempre deja el sistema restaurado, aunque falle o se interrumpa. Resultados y análisis:
[docs/fallo_controlado.md](docs/fallo_controlado.md). Escenarios para validar con usuarios:
[docs/validacion_usuarios.md](docs/validacion_usuarios.md).

## Pipeline CI/CD (GitHub Actions)

`.github/workflows/ci-cd.yml` se ejecuta en cada push a `main` o `develop`, en los pull request
hacia `main` y a pedido desde la pestaña **Actions**. Trabajos:

1. **Análisis estático:** ruff, ESLint, ShellCheck y validación de Compose.
2. **Pruebas:** pytest con PostgreSQL 16 y Vitest. Falla si la cobertura baja de 80 %.
3. **Build, despliegue demo y verificación:** `setup.sh`, `run.sh prod` y `scripts/verificar_despliegue.sh`;
   luego el ambiente test y las pruebas de sistema con Playwright (artefacto `pruebas-sistema`).
4. **Reporte:** tabla de resultados en el resumen de la ejecución y artefactos descargables
   (`reportes-pruebas`, `registros-despliegue`).
5. **Entrega controlada:** solo en `main` y con aprobación manual. Publica las imágenes en GHCR.

Configuración única en GitHub, para la entrega controlada:
**Settings > Environments > New environment** llamado `produccion` y, en
**Required reviewers**, agregar a quien aprobará los despliegues.

## Backend sin Docker: ejecución local (Windows, PowerShell)

Requisitos: Python 3.12 o superior y Docker Desktop.

### 1. Entorno virtual y dependencias

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements-dev.txt
```

### 2. Base de datos de pruebas (PostgreSQL 16 en Docker)

La contraseña se genera al azar y se guarda en `backend/.env.pruebas`, que está en `.gitignore`.

```powershell
$clave = .\.venv\Scripts\python.exe -c "import secrets; print(secrets.token_hex(16))"
docker run -d --name incidentflow-bd-pruebas -e POSTGRES_USER=incidentflow -e POSTGRES_PASSWORD=$clave -e POSTGRES_DB=incidentflow_pruebas -p 127.0.0.1:5434:5432 postgres:16-alpine
"TEST_DATABASE_URL=postgresql+psycopg://incidentflow:$clave@127.0.0.1:5434/incidentflow_pruebas" | Out-File -Encoding ascii .env.pruebas
```

### 3. Ejecutar todas las pruebas con cobertura

```powershell
Get-Content .env.pruebas | ForEach-Object { $n, $v = $_ -split '=', 2; Set-Item "env:$n" $v }
.\.venv\Scripts\python.exe -m pytest --requiere-bd --cov=app --cov-branch --cov-report=term --cov-report=html:reportes/cobertura_html --junitxml=reportes/junit.xml
```

Resultados generados en `backend/reportes/`:
- `casos_prueba.md`: estado de cada caso CP-XX-NN de `docs/trazabilidad.md`.
- `cobertura_html/index.html`: reporte de cobertura navegable.
- `junit.xml`: resultados en formato estándar (lo usará el pipeline).

Sin `TEST_DATABASE_URL` las pruebas de integración se **omiten** y se informa el motivo.
Con `--requiere-bd` se **fallan**, para que nunca se den por buenas sin ejecutarse.

Solo pruebas sin base de datos (unitarias, negativas de dominio y OO):

```powershell
.\.venv\Scripts\python.exe -m pytest tests/unitarias tests/oo tests/negativas/test_reglas_dominio.py
```

### 4. Análisis estático

```powershell
.\.venv\Scripts\ruff.exe check .
.\.venv\Scripts\ruff.exe format --check .
```

### 5. Levantar la API

```powershell
$env:DATABASE_URL = $env:TEST_DATABASE_URL
$env:JWT_SECRET = .\.venv\Scripts\python.exe -c "import secrets; print(secrets.token_urlsafe(48))"
.\.venv\Scripts\alembic.exe upgrade head
.\.venv\Scripts\uvicorn.exe app.main:crear_app --factory --port 8000
```

Luego abra http://127.0.0.1:8000/docs (documentación interactiva) y http://127.0.0.1:8000/health.

## Frontend sin Docker: ejecución local (Windows, PowerShell)

Desde la carpeta `frontend`. Requiere Node 24.

### 1. Dependencias

```powershell
npm ci
```

### 2. Análisis estático, pruebas y compilación

```powershell
npm run lint
npm run test:cobertura
npm run build
```

`test:cobertura` deja el informe HTML en `frontend/reportes/cobertura/index.html`
y el resultado JUnit en `frontend/reportes/junit.xml`.

### 3. Levantar la interfaz

Con la API del paso anterior corriendo en el puerto 8000:

```powershell
npm run dev
```

Abra http://localhost:5173. Vite reenvía `/api` y `/health` al backend (variable
`VITE_BACKEND_URL`, por defecto `http://127.0.0.1:8000`). El administrador inicial se crea al
arrancar la API con `ADMIN_EMAIL` y `ADMIN_CLAVE`.

## Documentación

- [Arquitectura](docs/arquitectura.md)
- [Backlog y metodología](docs/backlog.md)
- [Plan de pruebas](docs/plan_pruebas.md)
- [Trazabilidad](docs/trazabilidad.md)
- [Casos de prueba de sistema](docs/casos_prueba_sistema.md)
- [Pruebas de rendimiento](docs/rendimiento.md)
- [Monitoreo y fallo controlado](docs/fallo_controlado.md)
- [Validación con usuarios](docs/validacion_usuarios.md)
- [Defectos](docs/defectos.md)
