# Plan de pruebas de IncidentFlow

Documento de la Actividad 1 del componente de Verificación y Validación.
Se mantiene vivo: se actualiza al terminar cada etapa con lo que realmente se ejecutó.

## 1. Objetivos

1. Verificar que los 10 requisitos funcionales y las 6 reglas de negocio se cumplen,
   incluyendo los casos negativos y los valores límite.
2. Verificar los requisitos no funcionales medibles: seguridad de contraseñas (RNF03),
   rendimiento p95 < 2 s con 20 usuarios (RNF02), portabilidad con Docker (RNF04),
   automatización en CI (RNF06), trazabilidad (RNF07) y monitoreo (RNF08).
3. Validar con escenarios representativos que el sistema resuelve los problemas de
   TechSolutions: pérdida de información, falta de seguimiento y ausencia de indicadores.
4. Alcanzar al menos 80 % de cobertura de líneas en la lógica de negocio, analizando
   qué queda sin cubrir y por qué.
5. Registrar y dar seguimiento a todos los defectos encontrados.

## 2. Alcance

**Incluido**
- API REST del backend (FastAPI) y su lógica de negocio.
- Persistencia en PostgreSQL, incluido el esquema creado por las migraciones.
- Interfaz web React (formularios, navegación, mensajes de error).
- Contenedores, ambientes, pipeline CI/CD y monitoreo.
- Rendimiento del listado de incidencias bajo carga y estrés.

**Excluido**
- Pruebas de penetración profundas (solo seguridad básica).
- Navegadores móviles y Safari (no hay equipos macOS en el grupo).
- Alta disponibilidad con varios nodos (fuera del alcance del proyecto).

## 3. Funcionalidades a evaluar

| Funcionalidad | Requisitos | Prioridad de prueba | Motivo |
|---|---|---|---|
| Registro, login y logout | RF01, RF02, RNF03 | Alta | Puerta de entrada y seguridad |
| Crear y consultar incidencias | RF03, RF04, RN1, RN2 | Alta | Núcleo del negocio |
| Modificar, asignar y cambiar estado | RF05, RF06, RF07, RN3, RN4, RN5 | Alta | Concentra la mayoría de las reglas |
| Eliminar | RN6 | Alta | Operación irreversible |
| Búsqueda y filtrado | RF08, RNF02 | Media | Muy usada; objetivo de la prueba de carga |
| Historial | RF09 | Media | Trazabilidad del servicio |
| Indicadores | RF10 | Media | Cálculos propensos a errores (división entre cero) |
| Salud, logs y métricas | RNF01, RNF08 | Media | Operación y diagnóstico |

## 4. Tipos y niveles de prueba

| Nivel | Técnica de diseño | Herramienta | Ubicación |
|---|---|---|---|
| Unitarias | Partición de equivalencia, valores límite, tablas de decisión | pytest | `backend/tests/unitarias` |
| Negativas y valores límite | Clases inválidas, justo antes, en y después del límite | pytest | `backend/tests/negativas` |
| Orientadas a objetos | Pruebas basadas en estados, de interacción con mocks, de jerarquía de excepciones | pytest, `unittest.mock` | `backend/tests/oo` |
| Integración | Ascendente (bottom up) incremental con PostgreSQL real | pytest, `TestClient` | `backend/tests/integracion` |
| Sistema y web | Casos de uso de extremo a extremo, caja negra; funcionalidad, seguridad básica, usabilidad (axe-core, WCAG 2.1 AA), compatibilidad y manejo de errores | Playwright en Chromium, Firefox, WebKit y celular (Pixel 7), dentro de Docker contra el ambiente test | `e2e/pruebas` |
| Rendimiento | Carga y estrés escalonado sobre un ambiente aislado con límites de producción y 3000 incidencias sintéticas | Apache JMeter 5.6.3 en modo consola (`scripts/rendimiento.sh`) | `rendimiento/` |
| Disponibilidad y monitoreo | Inyección de fallos controlada: detener la BD o el backend, medir detección y recuperación, verificar datos | `scripts/fallo_controlado.sh` sobre el ambiente prod | `docs/fallo_controlado.md` |
| Validación | Escenarios representativos de usuarios | Manual guiada, con evidencias | `docs/validacion_usuarios.md` |

**Por qué integración ascendente:** primero se prueba el repositorio contra PostgreSQL,
luego el servicio y luego la API completa; al final, los contenedores entre sí. Las capas
inferiores no necesitan stubs de las superiores, y cuando algo falla el error está en la
última pieza que se integró. Para las pruebas OO, en cambio, se aíslan las clases con
mocks para verificar sus interacciones sin la base de datos.

**Por qué PostgreSQL real y no SQLite en integración:** las restricciones `CHECK`, el tipo
`timestamptz` y la búsqueda `ILIKE` se comportan distinto en SQLite. Probar con el mismo
motor de producción evita falsos positivos.

## 5. Herramientas

| Herramienta | Uso |
|---|---|
| pytest 9, pytest-cov | Ejecución y cobertura (líneas y ramas) |
| unittest.mock | Dobles de prueba en pruebas OO |
| FastAPI TestClient (httpx2) | Peticiones HTTP a la API en proceso |
| PostgreSQL 16 en Docker | Base de datos de pruebas aislada y desechable |
| ruff | Análisis estático y formato del backend |
| Playwright | Pruebas de sistema en navegador |
| JMeter 5.6.3 | Carga y estrés |
| GitHub Actions | Ejecución automática en cada push |

## 6. Responsables

Propuesta por confirmar con el grupo (ver `docs/backlog.md`, sección 2). Indica quién mantiene cada
actividad desde ahora; no atribuye el trabajo ya hecho.

| Actividad | Responsable |
|---|---|
| Diseño y mantenimiento del plan | Evelin Parra y Walter Reyes |
| Pruebas unitarias, OO e integración | Samuel Yambay |
| Pruebas de sistema web | Evelin Parra |
| Rendimiento con JMeter | Walter Reyes |
| Pruebas en pipeline y despliegue | Samuel Yambay |
| Registro y seguimiento de defectos | Todo el equipo; revisa el QA |

## 7. Criterios de entrada y salida

**Entrada** (para empezar a ejecutar un nivel)
- Unitarias y OO: el código compila y pasa `ruff check`.
- Integración: hay un PostgreSQL de pruebas accesible y las migraciones se aplican sin error.
- Sistema: los tres contenedores están `healthy` y `/health` responde 200.
- Rendimiento: el ambiente aislado `incidentflow-rendimiento` está sano, con 3000 incidencias sintéticas y 60 usuarios de carga, y sin otros proyectos consumiendo recursos.

**Salida** (para dar por terminado un nivel)
- 100 % de los casos ejecutados; 0 fallos abiertos de severidad Crítica o Alta.
- Cobertura de líneas mayor o igual a 80 % en la lógica de negocio.
- Rendimiento: p95 del listado menor a 2 s con 20 usuarios y 0 % de errores (cumplido: 49 ms, ver `docs/rendimiento.md`).
- Todos los defectos registrados, con acción correctiva y verificación.

**Suspensión:** se detienen las pruebas si `/health` responde 503 de forma sostenida o si
un defecto Crítico impide ejecutar el resto de los casos.

## 8. Riesgos

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Pruebas de integración que dependen del orden | Media | Alto | Se vacían las tablas antes de cada prueba (`TRUNCATE`) |
| Pruebas que apuntan por error a una BD real | Baja | Crítico | El fixture se niega a correr si el nombre de la BD no contiene "prueba" o "test" |
| Recursos limitados de Docker (3.8 GB) en estrés | Alta | Medio | Documentar el entorno y analizar el punto de degradación como resultado válido |
| Conflicto de puertos con otros proyectos del equipo | Alta | Bajo | Puertos configurables; ya se detectó uso de 5433 y 8080 por otro proyecto |
| Diferencias Windows y Linux (fin de línea, codificación) | Media | Medio | `.gitattributes` con LF, UTF-8 forzado en logs (DEF-003), CI en Linux |
| Pruebas lentas por bcrypt | Media | Bajo | Costo de bcrypt 4 en pruebas y 12 en producción (mismo algoritmo) |
| Resultados no reproducibles | Baja | Alto | Versiones fijadas en `requirements.txt` y reportes generados en cada ejecución |

## 9. Estrategia de documentación de defectos

1. Todo fallo de una prueba se analiza antes de corregir: ¿es defecto del producto o de la prueba?
2. Se registra en `docs/defectos.md` con identificador `DEF-NNN`, descripción, severidad,
   pasos para reproducir, resultado esperado, resultado obtenido, estado y acción correctiva.
3. Severidad: **Crítica** (pérdida de datos o sistema caído), **Alta** (requisito incumplido sin
   alternativa), **Media** (requisito afectado con alternativa, o bloquea pruebas),
   **Baja** (cosmético o de entorno).
4. Ciclo de vida: Abierto, En corrección, Corregido, Verificado, Cerrado.
5. Cada corrección agrega o ajusta una prueba de regresión que habría detectado el defecto.
6. Se cierra solo después de volver a ejecutar la suite completa.

## 10. Estado de ejecución

Ver la sección 5 de `docs/trazabilidad.md` y los reportes en `backend/reportes/`.
