# Arquitectura de IncidentFlow

## 1. Visión general

IncidentFlow es una aplicación web de tres capas desplegada con Docker Compose:

- **frontend**: aplicación React (Vite) compilada y servida por Nginx. Nginx además actúa como
  proxy inverso: todo lo que llega a `/api/` y `/health` se reenvía al backend. Así el navegador
  habla con un solo origen y se evitan problemas de CORS en producción.
- **backend**: API REST con FastAPI, organizada como **monolito modular orientado a objetos**.
- **db**: PostgreSQL 16 con volumen persistente.

Esto cumple el requisito del PDF de **al menos dos servicios de aplicación diferenciados**
(frontend y backend) y **un mecanismo de persistencia** (PostgreSQL con volumen).

```mermaid
flowchart LR
    U[Usuario / Navegador] -->|HTTP :8088 configurable| N
    subgraph Docker Compose
        N[frontend<br/>Nginx + React] -->|/api, /health| B[backend<br/>FastAPI + Uvicorn]
        B -->|SQLAlchemy / psycopg| D[(db<br/>PostgreSQL 16)]
        D --- V[(volumen<br/>pgdata)]
    end
    GH[GitHub Actions] -.->|build, pruebas, despliegue demo| N
    JM[JMeter] -.->|carga y estrés| N
```

## 2. Justificación: monolito modular en lugar de microservicios

| Criterio | Monolito modular | Microservicios |
|---|---|---|
| Tamaño del dominio | Un solo dominio (incidencias) con pocas entidades | Excesivo para 10 RF |
| Transacciones | Una sola BD, transacciones simples (incidencia + historial) | Requiere consistencia distribuida |
| Equipo y plazo | Un grupo pequeño en un semestre | Más servicios, pipelines y despliegues |
| Pruebas | Integración directa y rápida | Pruebas de contrato entre servicios |
| Mantenibilidad (RNF05) | Se logra con módulos y clases con responsabilidad única | Se logra, pero con mayor costo operativo |

El PDF permite explícitamente justificar un monolito modular. Los módulos están separados de forma
que, si el sistema creciera, uno de ellos (por ejemplo `indicadores`) podría extraerse como servicio.

## 3. Arquitectura interna del backend

Cada módulo sigue capas con dependencias en un solo sentido:

```mermaid
flowchart TD
    R[rutas.py<br/>Controladores REST FastAPI] --> S[servicio.py<br/>Casos de uso: GestorIncidencias, ServicioAutenticacion]
    S --> DOM[dominio.py<br/>Entidades y reglas: Incidencia, Usuario, EstadoIncidencia]
    S --> REP[repositorio.py<br/>Acceso a datos: RepositorioIncidencias]
    REP --> M[modelos.py<br/>Tablas SQLAlchemy]
    R --> E[esquemas.py<br/>Validación de entrada y salida con Pydantic]
```

- **Dominio** no depende de FastAPI ni de la base de datos. Por eso las reglas de negocio se
  prueban con pruebas unitarias puras, rápidas y sin contenedores.
- **Servicios** reciben sus dependencias (repositorios, hasher, registro de historial) por el
  constructor (inyección de dependencias). Esto permite usar **mocks** en las pruebas OO.
- **Repositorios** encapsulan SQLAlchemy. Las pruebas de integración los ejecutan contra un
  PostgreSQL real.
- **Errores de dominio**: jerarquía de excepciones (`ErrorDominio` y subclases como
  `TituloInvalidoError`, `PrioridadInvalidaError`, `IncidenciaCerradaError`,
  `TransicionInvalidaError`, `UsuarioNoEncontradoError`, `PermisoDenegadoError`,
  `FechaResolucionInvalidaError`). Un manejador global las traduce a códigos HTTP (400, 403, 404, 409, 422).

### 3.1 Clases principales (base de las pruebas OO)

```mermaid
classDiagram
    class Usuario {
        +id: int
        +nombre: str
        +email: str
        +rol: Rol
        +es_admin() bool
        +puede_eliminar_incidencias() bool
    }
    class Incidencia {
        +id: int
        +titulo: str
        +descripcion: str
        +prioridad: Prioridad
        +estado: EstadoIncidencia
        +fecha_registro: datetime
        +fecha_resolucion: datetime
        +responsable_id: int
        +cambiar_estado(nuevo)
        +actualizar(datos) list~Cambio~
        +asignar(usuario)
        +reabrir()
        +registrar_resolucion(fecha)
    }
    class EstadoIncidencia {
        <<enumeration>>
        PENDIENTE
        EN_PROCESO
        RESUELTA
        CERRADA
        +puede_pasar_a(otro) bool
    }
    class GestorIncidencias {
        -repo_incidencias
        -repo_usuarios
        -historial
        +crear(datos, autor)
        +actualizar(id, datos, autor)
        +asignar(id, responsable_id, autor)
        +cambiar_estado(id, estado, autor)
        +eliminar(id, autor)
        +buscar(filtros)
    }
    class RegistroHistorial {
        +registrar(incidencia, autor, cambios)
    }
    class CalculadoraIndicadores {
        +calcular(incidencias) Indicadores
    }
    class ServicioAutenticacion {
        -repo_usuarios
        -hasher
        +registrar(datos)
        +iniciar_sesion(email, clave) token
        +cerrar_sesion(token)
    }
    GestorIncidencias --> Incidencia
    GestorIncidencias --> RegistroHistorial
    GestorIncidencias ..> Usuario
    Incidencia --> EstadoIncidencia
    ServicioAutenticacion ..> Usuario
```

### 3.2 Máquina de estados de una incidencia (RF07, RN3)

```mermaid
stateDiagram-v2
    [*] --> pendiente
    pendiente --> en_proceso
    en_proceso --> resuelta
    resuelta --> en_proceso: solución rechazada
    resuelta --> cerrada
    cerrada --> en_proceso: reabrir (única operación permitida)
```

- Una incidencia **cerrada** solo acepta la operación `reabrir`; cualquier otra modificación
  lanza `IncidenciaCerradaError` (RN3).
- Al pasar a `resuelta` se registra `fecha_resolucion`, que nunca puede ser anterior a
  `fecha_registro` (RN5).

### 3.3 Modelo de datos

```mermaid
erDiagram
    USUARIOS ||--o{ INCIDENCIAS : "crea"
    USUARIOS ||--o{ INCIDENCIAS : "es responsable"
    INCIDENCIAS ||--o{ HISTORIAL_CAMBIOS : "registra"
    USUARIOS ||--o{ HISTORIAL_CAMBIOS : "realiza"
    USUARIOS ||--o{ TOKENS_REVOCADOS : "cierra sesión"
    USUARIOS {
        int id PK
        varchar nombre
        varchar email UK
        varchar hash_clave
        varchar rol "admin | usuario"
        timestamptz creado_en
    }
    INCIDENCIAS {
        int id PK
        varchar titulo "1 a 150, obligatorio"
        text descripcion
        varchar prioridad "baja | media | alta | critica"
        varchar estado "pendiente | en_proceso | resuelta | cerrada"
        timestamptz fecha_registro
        timestamptz fecha_resolucion "nullable"
        int creador_id FK
        int responsable_id FK "nullable"
    }
    HISTORIAL_CAMBIOS {
        int id PK
        int incidencia_id FK
        int usuario_id FK
        varchar campo
        text valor_anterior
        text valor_nuevo
        timestamptz fecha
    }
    TOKENS_REVOCADOS {
        varchar jti PK
        int usuario_id FK
        timestamptz expira_en
    }
```

Las reglas también se refuerzan en la BD (restricciones `CHECK` de prioridad, estado y
`fecha_resolucion >= fecha_registro`), como segunda línea de defensa.

## 4. API REST (contrato previsto)

| Método | Ruta | Descripción | Permiso | Requisito |
|---|---|---|---|---|
| POST | `/api/auth/registro` | Registrar usuario | Público | RF01 |
| POST | `/api/auth/login` | Iniciar sesión, devuelve JWT | Público | RF02 |
| POST | `/api/auth/logout` | Revoca el token actual | Autenticado | RF02 |
| GET | `/api/auth/yo` | Datos del usuario en sesión | Autenticado | RF02 |
| GET | `/api/usuarios` | Listar usuarios (para asignar) | Autenticado | RF06 |
| POST | `/api/incidencias` | Crear incidencia | Autenticado | RF03, RN1, RN2 |
| GET | `/api/incidencias` | Listar con filtros `prioridad`, `estado`, `responsable_id`, `q` y paginación | Autenticado | RF04, RF08 |
| GET | `/api/incidencias/{id}` | Detalle | Autenticado | RF04 |
| PATCH | `/api/incidencias/{id}` | Modificar título, descripción, prioridad, estado y fecha de resolución | Creador, responsable o admin | RF05, RF07, RN3, RN5 |
| PUT | `/api/incidencias/{id}/responsable` | Asignar o quitar responsable | Creador, responsable o admin | RF06, RN4 |
| POST | `/api/incidencias/{id}/reabrir` | Reabrir incidencia cerrada | Creador, responsable o admin | RN3 |
| DELETE | `/api/incidencias/{id}` | Eliminar | Solo admin | RN6 |
| GET | `/api/incidencias/{id}/historial` | Historial de cambios | Autenticado | RF09 |
| GET | `/api/indicadores` | Estadísticas | Autenticado | RF10 |
| GET | `/health` | Estado de la app y de la BD (200 o 503) | Público | RNF01, RNF08 |
| GET | `/api/metricas` | Métricas básicas: peticiones, errores, latencia | Admin | RNF08 |

FastAPI genera la documentación OpenAPI automáticamente en `/docs` (solo en desarrollo y pruebas).

**Decisión tomada en la etapa 2:** el cambio de estado se hace con el mismo `PATCH` que
modifica los datos (campo `estado`), en lugar de un endpoint aparte. Así una sola operación
puede, por ejemplo, cambiar la prioridad y pasar a "en proceso", y queda una sola entrada
de historial coherente. Reabrir sí tiene su propio endpoint porque es la única operación
permitida sobre una incidencia cerrada (RN3).

### Formato de errores

Todas las respuestas de error tienen la misma forma:
`{"error": "<codigo>", "detalle": "<mensaje en español>"}`. Los errores de validación
añaden `"campos"` con el detalle por campo.

| Código HTTP | Cuándo | Ejemplos de `error` |
|---|---|---|
| 401 | Sin sesión, token inválido, expirado o revocado | `token_invalido`, `credenciales_invalidas` |
| 403 | Sesión válida pero sin permiso | `permiso_denegado` |
| 404 | Recurso inexistente | `incidencia_no_encontrada`, `usuario_no_encontrado` |
| 409 | Choca con el estado actual | `incidencia_cerrada`, `transicion_invalida`, `email_duplicado` |
| 422 | Datos inválidos | `titulo_invalido`, `prioridad_invalida`, `fecha_resolucion_invalida`, `validacion` |
| 500 | Error no controlado (queda en el log con su traza y `request_id`) | `interno` |
| 503 | La base de datos no está disponible (DEF-013); incluye `Retry-After: 30` | `servicio_no_disponible` |

### Roles
- **usuario**: crea incidencias, consulta, modifica las que creó o tiene asignadas.
- **admin**: todo lo anterior sobre cualquier incidencia, además eliminar y ver métricas.
  El primer admin se crea al iniciar a partir de variables de entorno (`ADMIN_EMAIL`,
  `ADMIN_PASSWORD`), nunca con datos fijos en el código.

## 5. Seguridad (RNF03)

- Contraseñas con **bcrypt** (algoritmo adaptativo con sal). Nunca se guardan ni se devuelven en claro.
- Autenticación con **JWT** firmado (`JWT_SECRET` en variable de entorno) con expiración.
- **Cierre de sesión real**: el identificador del token (`jti`) se guarda en `tokens_revocados`;
  un token revocado devuelve 401. Esto hace que el logout sea verificable en pruebas.
- Validación de entrada con Pydantic, consultas parametrizadas con SQLAlchemy (sin SQL concatenado).
- Los logs nunca registran contraseñas ni tokens completos.

## 6. Monitoreo (RNF08, Actividad 7 DevOps)

- **`/health`**: devuelve `{"estado":"ok","bd":"ok","version":...}` con 200, o 503 si la BD no responde.
  Docker Compose lo usa como `healthcheck`.
- **Logs estructurados en JSON** por petición: fecha, nivel, `request_id`, método, ruta, código,
  duración en ms, usuario. Los errores incluyen la traza. Se consultan con `docker compose logs`.
- **Métricas básicas** en memoria expuestas en `/api/metricas`: total de peticiones, errores 4xx y 5xx,
  latencia media y percentil 95 por ruta, tiempo activo.
- **Fallo controlado** (`scripts/fallo_controlado.sh`, CP-DV-02): detiene la BD o el backend, mide
  cuánto tarda `/health` en detectarlo, muestra lo que ve el usuario y los logs, restaura el servicio
  y verifica que los datos siguen. Resultados y análisis en `docs/fallo_controlado.md`.
- **Qué se recupera solo**: si la BD vuelve, el backend reconecta sin reiniciarse (el pool abre
  conexiones nuevas); si el backend vuelve, Nginx lo encuentra aunque cambie de IP, porque resuelve
  el nombre con el DNS interno de Docker cada 10 s como mucho (DEF-014). **Qué necesita
  intervención**: `restart: unless-stopped` reinicia un contenedor que termina por error, pero no
  uno detenido a mano ni uno `unhealthy`; ahí hay que encenderlo (`docker compose start`, o
  `./run.sh prod`).

## 7. Ambientes (Actividad 3 DevOps)

| Aspecto | Desarrollo | Pruebas | Producción o demostración |
|---|---|---|---|
| Archivos | `compose.yaml` + `compose.dev.yaml` | `compose.yaml` + `compose.test.yaml` | `compose.yaml` + `compose.prod.yaml` |
| Variables | `.env.dev` | `.env.test` | `.env.prod` |
| Backend | Etapa `dev`: Uvicorn con recarga, código montado como volumen | Etapa `prod` para el sistema y etapa `test` (pytest, ruff) a pedido | Etapa `prod`: usuario sin privilegios, un proceso, sin recarga |
| Frontend | Etapa `dev`: servidor Vite con recarga (puerto 5173) | Etapa `prod`: Nginx (puerto 8089) y etapa `test` (ESLint, Vitest) | Etapa `prod`: Nginx con build optimizado (puerto 8088) |
| Base de datos | Volumen `datos-dev`, puerto 5435 solo en 127.0.0.1 para depurar | Datos efímeros (`tmpfs`), se recrea en cada ejecución | Volumen `datos-prod`, puerto no expuesto |
| API publicada | Sí, 127.0.0.1:8000 (para `/docs`) | No, solo a través de Nginx | No, solo a través de Nginx |
| Recursos | Sin límite | Sin límite | Límite de memoria: BD 512 MB, backend 512 MB, Nginx 128 MB |
| Logs | Nivel DEBUG | Nivel INFO | Nivel INFO, formato JSON |
| `/docs` OpenAPI | Habilitado | Habilitado | Deshabilitado |
| Reinicio | No | No | `restart: unless-stopped` |
| Nombre del proyecto Compose | `incidentflow-dev` | `incidentflow-test` | `incidentflow-prod` |

Ningún `.env` real se sube al repositorio. Se versiona solo `.env.example` con valores de ejemplo
sin secretos, y `setup.sh` genera los `.env` locales con secretos aleatorios.

Decisiones de la etapa 4:

- **Un solo `Dockerfile` multietapa por servicio.** Cada ambiente elige su etapa (`target`), así
  desarrollo, pruebas y producción comparten la misma base y no se desalinean.
- **Cada ambiente es un proyecto Compose distinto** (`name:` en su archivo). Los tres pueden
  convivir en el mismo equipo sin mezclar contenedores, redes ni volúmenes.
- **Un proceso de Uvicorn por contenedor en producción.** Las métricas viven en memoria y el
  administrador inicial se crea al arrancar; con varios procesos cada uno tendría sus propias
  métricas y competirían al crear el administrador. Las rutas síncronas se atienden en un grupo
  de hilos, por eso un proceso atiende peticiones concurrentes. La etapa 6 (JMeter) midió que
  esto cumple RNF02 con amplio margen (`docs/rendimiento.md`).
- **Crecer con más contenedores del backend no es inmediato.** Varias réplicas detrás de Nginx
  darían más capacidad, pero antes habría que resolver tres cosas: las métricas de
  `/api/metricas` y el control de admisión de DEF-012 son por proceso (las métricas tendrían que
  centralizarse, por ejemplo con Prometheus); cada réplica puede abrir hasta 30 conexiones
  (`BD_POOL_TAMANO` más `BD_POOL_EXTRA`) y la suma de todas no debe superar `max_connections` de
  PostgreSQL (100 por defecto, menos las de migraciones y administración), o se agrega un
  agrupador como PgBouncer; y el administrador inicial se debería crear en un solo lugar. Detalle
  en la sección "Crecer con más contenedores del backend" de `docs/rendimiento.md`.
- **Migraciones al arrancar.** `docker-entrypoint.sh` aplica `alembic upgrade head` (con reintentos)
  antes de iniciar Uvicorn.
- **Salud en cascada.** `depends_on` con `condition: service_healthy`: el backend espera a que
  PostgreSQL acepte conexiones y Nginx espera a que `/health` del backend responda 200.
- **Logs con rotación** (`json-file`, 3 archivos de 10 MB) para no llenar el disco.

## 8. Estrategia de pruebas por nivel

| Nivel | Qué prueba | Herramienta | Dónde corre |
|---|---|---|---|
| Unitarias | Dominio y servicios aislados | pytest, pytest-cov | Local, contenedor de pruebas, CI |
| OO | Métodos, estados, interacción entre clases, excepciones, mocks | pytest, `unittest.mock` | Igual que unitarias |
| Integración | API + lógica + PostgreSQL real, autenticación y autorización, servicios contenerizados | pytest, `TestClient` de FastAPI, PostgreSQL | Ambiente de pruebas, CI |
| Sistema y web | Flujos completos en el navegador y la API desplegada | pytest + Playwright (Chromium y Firefox) | Ambiente demo, CI |
| Rendimiento | Carga y estrés sobre el listado | JMeter 5.6.3 | Local contra producción o demo |

**Estrategia de integración: ascendente (bottom up) incremental.** Primero se integra
repositorio con PostgreSQL, luego servicio con repositorio, luego API completa, y finalmente
los contenedores entre sí a través del proxy Nginx. Se elige porque las capas inferiores
(dominio y repositorios) se prueban primero y sin necesidad de stubs de capas superiores,
y cada falla se localiza en la última pieza integrada.

## 9. Pipeline CI/CD (Actividad 6 DevOps, RNF06)

Archivo: `.github/workflows/ci-cd.yml`. Se ejecuta en cada push a `main` o `develop`, en cada
pull request hacia `main` y a pedido (`workflow_dispatch`).

```mermaid
flowchart LR
    A[1. Análisis estático<br/>ruff, ESLint, ShellCheck,<br/>compose config] --> B[2. Pruebas<br/>pytest + PostgreSQL 16<br/>Vitest, cobertura >= 80 %]
    B --> C[3. Build y despliegue demo<br/>setup.sh, run.sh prod,<br/>verificar_despliegue.sh]
    C --> D[4. Reporte<br/>resumen, JUnit,<br/>cobertura, registros]
    D -->|solo main| E{Aprobación<br/>manual}
    E --> F[5. Entrega controlada<br/>imágenes en GHCR]
```

| Etapa del PDF | Dónde se cumple |
|---|---|
| 1. Obtener el código | `actions/checkout` en cada trabajo |
| 2. Instalar dependencias | `pip install`, `npm ci` (con caché) y construcción de imágenes |
| 3. Análisis estático | Trabajo 1: ruff (errores y formato), ESLint, ShellCheck sobre los `.sh` |
| 4. Pruebas automatizadas | Trabajo 2: pytest con PostgreSQL 16 como servicio y Vitest. Falla si la cobertura baja de 80 % |
| 5. Construir la imagen Docker | Trabajo 3: `setup.sh` construye las imágenes de los tres ambientes |
| 6. Validar Docker Compose | Trabajo 1 (`docker compose config` de los tres ambientes) y trabajo 3 (`setup.sh`) |
| 7. Despliegue en demo | Trabajo 3: `run.sh prod` levanta el ambiente de producción en el ejecutor y espera a que esté `healthy` |
| 8. Verificar el funcionamiento | Trabajo 3: `scripts/verificar_despliegue.sh` (6 comprobaciones HTTP de punta a punta) |
| 9. Reporte de ejecución | Resumen en cada trabajo, trabajo 4 con la tabla final y artefactos (JUnit, cobertura, casos, registros) |
| Despliegue final controlado | Trabajo 5: solo en `main`, solo si todo pasó y tras la aprobación de un revisor del ambiente `produccion`; publica las imágenes en GHCR |

Decisiones:

- **Los trabajos se encadenan con `needs`.** Si el análisis estático falla no se gastan minutos en
  pruebas, y si las pruebas fallan no se construye ni se despliega.
- **El pipeline usa los mismos scripts que el equipo** (`setup.sh`, `run.sh`, `verificar_despliegue.sh`),
  así lo que pasa en local pasa en CI.
- **Sin secretos en el repositorio.** La BD de pruebas del CI usa autenticación `trust` dentro de un
  contenedor efímero; `setup.sh` genera secretos aleatorios para el despliegue de demostración; la
  publicación en GHCR usa el `GITHUB_TOKEN` automático con permiso `packages: write` solo en ese trabajo.
- **Concurrencia:** un nuevo push a la misma rama cancela la ejecución anterior.
- **Dependabot** (`.github/dependabot.yml`) propone cada semana actualizaciones de pip, npm, imágenes
  Docker y acciones; cada propuesta pasa por este mismo pipeline.

## 10. Estructura de carpetas

Estructura real del repositorio al cerrar la etapa 6 (archivos versionados en git). En la etapa 1
se había propuesto otra; los cambios principales fueron: las pruebas de sistema quedaron en `e2e/`
con Playwright (no en `pruebas/sistema/` con pytest), JMeter en `rendimiento/` con un solo plan
parametrizado (no dos `.jmx`), la evidencia de rendimiento y fallo controlado en documentos
propios, y no se crearon `docs/casos_prueba.md` ni `docs/ambientes.md`: los casos están en
`docs/trazabilidad.md`, `docs/casos_prueba_sistema.md` y en el reporte que genera pytest, y los
ambientes en la sección 7 de este documento y en la guía del equipo.

```text
Grupal DyV/
├── CLAUDE.md                       Guía del proyecto y estado de etapas
├── README.md                       Instalación y uso
├── .env.example                    Variables de ejemplo, sin secretos (los .env reales están ignorados)
├── .gitignore / .gitattributes     Ignorados; LF obligatorio en todo el repositorio
├── compose.yaml                    Servicios base: db, backend, frontend
├── compose.dev.yaml                Desarrollo: recarga en caliente, puertos 5173, 8000 y 5435
├── compose.test.yaml               Pruebas: puerto 8089
├── compose.prod.yaml               Producción o demostración: puerto 8088, reinicio, límites de memoria
├── compose.rendimiento.yaml        Ambiente aislado de JMeter: puerto 127.0.0.1:8090, volumen propio
├── setup.sh                        Verifica herramientas, genera los .env y construye imágenes
├── run.sh                          Inicia, detiene, reinicia o consulta un ambiente: dev, test o prod
├── test.sh                         Etapas estatico, backend, frontend, sistema y web
├── scripts/
│   ├── comun.sh                    Funciones compartidas y códigos de salida
│   ├── verificar_despliegue.sh     Comprobaciones HTTP de un ambiente desplegado (CP-IT-09)
│   ├── pruebas_sistema.sh          Playwright dentro de Docker contra el ambiente test
│   ├── rendimiento.sh              Carga, estrés y niveles extra con JMeter
│   └── fallo_controlado.sh         Fallo controlado y recuperación (CP-DV-02, CP-DV-08)
├── backend/
│   ├── Dockerfile                  Multietapa: base, dev, test, prod
│   ├── docker-entrypoint.sh        Migraciones con reintentos y arranque de Uvicorn
│   ├── pyproject.toml              ruff, pytest y cobertura (fail_under 80)
│   ├── requirements.txt / requirements-dev.txt
│   ├── alembic.ini
│   ├── migraciones/versions/       0001_esquema_inicial.py
│   ├── app/
│   │   ├── main.py                 Fábrica crear_app, middleware de registro y control de admisión
│   │   ├── nucleo/                 config, bd, seguridad, registro (logs JSON), errores,
│   │   │                           manejadores (errores a HTTP), metricas, tiempo
│   │   └── modulos/
│   │       ├── usuarios/           dominio, modelos, repositorio, esquemas, rutas
│   │       ├── autenticacion/      servicio, dependencias (JWT y rol), repositorio de tokens revocados
│   │       ├── incidencias/        dominio (reglas y estados), servicio, repositorio, modelos, esquemas, rutas
│   │       ├── historial/          modelos, repositorio, esquemas
│   │       ├── indicadores/        calculadora, rutas
│   │       └── monitoreo/          /health y /api/metricas
│   └── tests/
│       ├── conftest.py, fabricas.py
│       ├── unitarias/              CP-UT
│       ├── negativas/              CP-NL
│       ├── oo/                     CP-OO
│       └── integracion/            CP-IT y CP-DV con PostgreSQL real
├── frontend/
│   ├── Dockerfile                  Multietapa: dependencias, dev, test, build, prod (Nginx)
│   ├── nginx.conf                  Proxy inverso de /api y /health con DNS dinámico (DEF-014)
│   ├── eslint.config.js, vite.config.js, package.json
│   └── src/
│       ├── api/cliente.js          Único punto que habla con el backend
│       ├── contexto/               Sesión del usuario
│       ├── componentes/            Navegación, ruta protegida, formulario, comunes
│       ├── paginas/                Acceso, ListaIncidencias, NuevaIncidencia, DetalleIncidencia, Indicadores
│       ├── utilidades/             Reglas de dominio repetidas y useDatos
│       └── pruebas/                Configuración de Vitest (las pruebas están junto al código)
├── e2e/
│   ├── playwright.config.js        Chromium, Firefox, WebKit y celular
│   ├── pruebas/                    CP-ST-01 a CP-ST-12
│   ├── resumen.js                  Tabla de resultados por navegador
│   └── capturas_fallo.mjs          Capturas del navegador durante el fallo controlado
├── rendimiento/
│   ├── plan_listado.jmx            Plan JMeter parametrizado (usuarios, rampa, duración)
│   ├── consultas_listado.csv       Consultas variadas del listado
│   ├── datos_sinteticos.sql        3000 incidencias sintéticas
│   └── resumen.py                  Percentiles, throughput, errores, CPU, memoria y gráficos
├── .github/
│   ├── workflows/ci-cd.yml         Pipeline CI/CD de 5 trabajos
│   └── dependabot.yml              Actualización semanal de dependencias
├── .claude/launch.json             Arranque local de backend y Vite
└── docs/
    ├── arquitectura.md, backlog.md, plan_pruebas.md, trazabilidad.md, defectos.md
    ├── guia_equipo.md              Cómo continuar el proyecto desde cero
    ├── casos_prueba_sistema.md     Casos CP-ST con todos los campos del PDF
    ├── rendimiento.md              Análisis de JMeter (RNF02)
    ├── fallo_controlado.md         Monitoreo y fallo controlado (CP-DV-02)
    ├── validacion_usuarios.md      Escenarios y hojas de validación (pendiente de ejecución)
    └── evidencias/
        ├── docker/                 Salidas de build, images, config, up, ps, logs, stats y down
        ├── pruebas_sistema/        Resultados y capturas de Playwright
        ├── rendimiento/            Reportes HTML, gráficos y tablas de JMeter
        └── fallo_controlado/       Salidas, logs, métricas y capturas del fallo controlado
```

Se generan al ejecutar y no se versionan: `backend/reportes/` (cobertura y
`casos_prueba.md`), `frontend/reportes/`, `e2e/reportes/`, `reportes/` (fallo controlado y
`test.sh`) y `rendimiento/resultados/`. Pendiente: `docs/seguimiento.md` con las reuniones reales
del equipo (TT17).
