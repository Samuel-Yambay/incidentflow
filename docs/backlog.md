# Backlog y metodología de IncidentFlow

## 1. Metodología elegida: Scrum

**Justificación**

- El proyecto tiene una fecha de entrega fija y entregables por fases (requisitos, backend,
  frontend, contenedores, CI/CD, pruebas, informe). Scrum organiza ese trabajo en **sprints
  con un objetivo claro**, lo que encaja con las 7 etapas definidas.
- Scrum define **roles y ceremonias explícitas** (planificación, reunión diaria, revisión,
  retrospectiva), que generan las evidencias de seguimiento que pide la rúbrica.
- La revisión al final de cada sprint coincide con la regla de trabajo del grupo: mostrar
  resultados y confirmar antes de avanzar.
- Kanban se descarta porque no fija iteraciones ni roles, y la rúbrica evalúa
  "roles, planificación y seguimiento".

**Herramienta de tablero:** GitHub Projects (tablero con columnas Por hacer, En curso,
En revisión, Hecho) enlazado a issues del repositorio, para que cada historia quede ligada a sus commits.

## 2. Roles

| Rol Scrum | Responsabilidades | Integrante |
|---|---|---|
| Product Owner | Prioriza el backlog, valida criterios de aceptación, representa a TechSolutions | [pendiente] |
| Scrum Master | Facilita reuniones, registra el seguimiento, elimina bloqueos | [pendiente] |
| Desarrollo backend | API, dominio, base de datos, pruebas unitarias e integración | [pendiente] |
| Desarrollo frontend | Interfaz React, pruebas de sistema web | [pendiente] |
| DevOps | Docker, ambientes, scripts, pipeline, monitoreo | [pendiente] |
| QA | Plan de pruebas, casos, JMeter, registro de defectos | [pendiente] |

Un integrante puede tener más de un rol. Todos participan en la defensa.

**Datos del grupo (pendientes de completar por el equipo):**

| Dato | Valor |
|---|---|
| Integrantes y roles | [pendiente: nombres y roles] |
| Fecha de entrega | [pendiente: fecha] |

Cuando el grupo los defina se completan la columna "Integrante" de la tabla de roles y las
fechas de los sprints. No se asignan nombres ni fechas supuestos.

## 3. Ceremonias y evidencias

| Ceremonia | Frecuencia | Evidencia |
|---|---|---|
| Planificación del sprint | Inicio de cada sprint | Acta en `docs/seguimiento.md` y sprint en el tablero |
| Reunión diaria (15 min) | Días de trabajo | Registro breve: qué hice, qué haré, bloqueos |
| Revisión del sprint | Fin de cada sprint | Demostración y capturas |
| Retrospectiva | Fin de cada sprint | Qué funcionó, qué mejorar, acciones |

Las actas se escriben solo cuando la reunión ocurre de verdad, con fecha y asistentes reales.

**Estado al 2026-12-28:** todavía no hay actas registradas (`docs/seguimiento.md` no existe).
Es una tarea pendiente del equipo; ver `docs/guia_equipo.md`.

## 4. Escala de estimación

Puntos de historia en serie de Fibonacci (1, 2, 3, 5, 8). Prioridad MoSCoW:
**M** (debe), **S** (debería), **C** (podría).

## 5. Product Backlog

### 5.1 Historias de usuario funcionales

| ID | Historia | Requisitos | Prioridad | Puntos | Sprint | Estado |
|---|---|---|---|---|---|---|
| HU01 | Como visitante quiero registrarme con nombre, email y contraseña para usar el sistema | RF01, RNF03 | M | 3 | 1 | En revisión |
| HU02 | Como usuario quiero iniciar y cerrar sesión para proteger mi cuenta | RF02 | M | 5 | 1 | En revisión |
| HU03 | Como usuario quiero registrar una incidencia con título, descripción, prioridad y fecha | RF03, RN1, RN2 | M | 5 | 1 | En revisión |
| HU04 | Como usuario quiero ver el listado y el detalle de las incidencias | RF04 | M | 3 | 1 | En revisión |
| HU05 | Como usuario quiero modificar la información de una incidencia | RF05, RN3, RN5 | M | 5 | 2 | En revisión |
| HU06 | Como usuario quiero asignar una incidencia a un responsable registrado | RF06, RN4 | M | 3 | 2 | En revisión |
| HU07 | Como responsable quiero cambiar el estado de una incidencia y reabrirla si está cerrada | RF07, RN3, RN5 | M | 5 | 2 | En revisión |
| HU08 | Como usuario quiero buscar y filtrar por prioridad, responsable o estado | RF08 | M | 3 | 2 | En revisión |
| HU09 | Como usuario quiero ver el historial de cambios de una incidencia | RF09 | M | 3 | 2 | En revisión |
| HU10 | Como administrador quiero un panel con indicadores de las incidencias | RF10 | M | 5 | 2 | En revisión |
| HU11 | Como administrador quiero eliminar incidencias y que otros usuarios no puedan | RN6 | M | 2 | 2 | En revisión |

Estado de las historias: **En revisión** significa que están implementadas en backend y
frontend, tienen pruebas automatizadas aprobadas (ver `docs/trazabilidad.md`) y pasan ruff y
ESLint. Les falta cumplir dos puntos de la definición de terminado (sección 7): el pipeline en
verde en GitHub y la revisión de otro integrante.

### 5.2 Criterios de aceptación

**HU01 Registro de usuarios**
- Con datos válidos se crea el usuario con rol `usuario` y responde 201.
- Email repetido responde 409. Email mal formado o contraseña de menos de 8 caracteres responde 422.
- La contraseña se guarda con hash bcrypt y nunca aparece en respuestas ni logs.

**HU02 Autenticación**
- Credenciales válidas devuelven un token. Credenciales inválidas responden 401 sin indicar cuál falló.
- Tras cerrar sesión, el mismo token responde 401.
- Las rutas protegidas sin token responden 401.

**HU03 Registro de incidencias**
- Sin título, o con título solo de espacios, responde 422 (RN1).
- Título de 1 a 150 caracteres aceptado; 151 rechazado.
- Prioridad distinta de baja, media, alta o crítica responde 422 (RN2).
- La incidencia nace en estado `pendiente` con `fecha_registro` del servidor.

**HU04 Consulta**
- El listado es paginado y ordenado por fecha descendente.
- Una incidencia inexistente responde 404 con mensaje claro.

**HU05 Actualización**
- Solo el creador, el responsable o un admin pueden modificar (otro usuario recibe 403).
- Una incidencia cerrada no se modifica (409) hasta reabrirla (RN3).
- Una fecha de resolución anterior a la de registro responde 422 (RN5).
- Cada cambio relevante queda en el historial.

**HU06 Asignación**
- Asignar a un usuario existente actualiza el responsable y deja registro en historial.
- Asignar a un id inexistente responde 404 (RN4).

**HU07 Estados**
- Transiciones válidas: pendiente a en proceso, en proceso a resuelta, resuelta a en proceso,
  resuelta a cerrada, cerrada a en proceso solo mediante reabrir.
- Cualquier otra transición responde 409.
- Al pasar a resuelta se registra la fecha de resolución.

**HU08 Búsqueda y filtrado**
- Filtros por prioridad, estado y responsable, combinables, más búsqueda por texto en el título.
- Un filtro con valor inválido responde 422.

**HU09 Historial**
- Muestra campo, valor anterior, valor nuevo, usuario y fecha, del más reciente al más antiguo.

**HU10 Indicadores**
- Totales por estado y por prioridad, total sin asignar, porcentaje resueltas o cerradas
  y tiempo medio de resolución.
- Con cero incidencias muestra ceros sin errores.

**HU11 Eliminación**
- Admin elimina (204). Usuario sin rol admin recibe 403 y la incidencia sigue existiendo.

### 5.3 Tareas técnicas (DevOps y V&V)

| ID | Tarea | Requisitos o actividad | Prioridad | Puntos | Sprint | Estado |
|---|---|---|---|---|---|---|
| TT01 | Documentar requisitos, arquitectura, backlog y trazabilidad | Actividades 1 y 2 DevOps, RNF07 | M | 3 | 0 | Hecho |
| TT02 | Plan de pruebas (objetivos, alcance, niveles, herramientas, responsables, criterios, riesgos, defectos) | Actividad 1 V&V | M | 3 | 1 | Hecho |
| TT03 | Estructura modular del backend con capas y clases | RNF05 | M | 3 | 1 | Hecho |
| TT04 | Pruebas unitarias y OO con cobertura de 80 % o más en lógica de negocio | Actividades 3 y 7 V&V | M | 5 | 1 y 2 | Hecho |
| TT05 | Pruebas de integración con PostgreSQL real | Actividad 4 V&V | M | 5 | 2 | Hecho |
| TT06 | Dockerfiles multietapa y `compose.yaml` | Actividad 5 DevOps, RNF04 | M | 5 | 3 | Hecho |
| TT07 | Tres ambientes con variables de entorno y `.env.example` | Actividad 3 DevOps | M | 3 | 3 | Hecho |
| TT08 | Scripts `setup.sh`, `run.sh`, `test.sh` | Actividad 4 DevOps | M | 3 | 3 | Hecho |
| TT09 | Pipeline GitHub Actions con despliegue demo y reporte | Actividad 6 DevOps, RNF06 | M | 8 | 3 | En curso |
| TT10 | `/health`, logs JSON y métricas básicas | Actividad 7 DevOps, RNF08, RNF01 | M | 3 | 2 | Hecho |
| TT11 | Pruebas de sistema web con Playwright en dos navegadores | Actividad 5 V&V | M | 5 | 4 | Pendiente |
| TT12 | Pruebas de carga y estrés con JMeter y análisis | Actividad 6 V&V, RNF02 | M | 5 | 4 | Pendiente |
| TT13 | Demostración de fallo controlado y recuperación | Actividad 7 DevOps | M | 2 | 4 | Pendiente |
| TT14 | Registro de defectos y validación funcional con escenarios de usuario | Actividad 8 V&V | M | 3 | 1 a 4 | En curso |
| TT15 | Informe técnico, evidencias y guion de defensa | Entregables 2, 3 y 4 | M | 5 | 4 | Pendiente |
| TT16 | Despliegue final con aprobación manual en el pipeline | Actividad 6 DevOps (valor agregado) | S | 2 | 4 | En curso |

Detalle de las tareas en curso: TT09 y TT16 tienen el workflow escrito y validado en local, y
falta su ejecución real en GitHub Actions. TT14 tiene 7 defectos reales registrados y cerrados;
falta la validación funcional con escenarios de usuario (etapa 6).

## 6. Plan de sprints

Las fechas se completan cuando el grupo confirme la fecha de entrega (dato pendiente).

| Sprint | Objetivo | Elementos | Etapa del proyecto | Fechas | Estado |
|---|---|---|---|---|---|
| 0 | Requisitos, arquitectura y backlog listos | TT01 | 1 | Pendiente de definir | Terminado |
| 1 | Núcleo del backend: usuarios, autenticación e incidencias con pruebas | HU01 a HU04, TT02, TT03, TT04 | 2 | Pendiente de definir | Terminado |
| 2 | Gestión completa de incidencias, historial, indicadores y monitoreo | HU05 a HU11, TT05, TT10 | 2 y 3 | Pendiente de definir | Terminado |
| 3 | Frontend integrado, contenedores, ambientes, scripts y pipeline | TT06 a TT09 | 3, 4 y 5 | Pendiente de definir | En curso (falta el pipeline en verde) |
| 4 | Pruebas de sistema, rendimiento, fallo controlado e informe | TT11 a TT16 | 6 y 7 | Pendiente de definir | Pendiente |

## 7. Definición de terminado

Una historia o tarea está terminada cuando:
1. Cumple todos sus criterios de aceptación.
2. Tiene pruebas automatizadas que pasan y están enlazadas en `docs/trazabilidad.md`.
3. `ruff` y ESLint no reportan errores.
4. El pipeline CI pasa en verde.
5. Los defectos encontrados están registrados en `docs/defectos.md`.
6. Fue revisada por otro integrante.
