# Validación con usuarios

La verificación (pruebas unitarias, de integración, de sistema y de rendimiento) comprueba que
IncidentFlow cumple sus requisitos. Esta validación responde otra pregunta: **¿personas que no lo
construyeron pueden usarlo para gestionar incidencias sin ayuda?** La realizan compañeros del grupo
o personas externas que no hayan programado la parte que evalúan.

**Estado: en ejecución.** Hay una sesión registrada (2026-12-31, rol de usuario común, sección 5.1).
Faltan el escenario U8, los escenarios de administrador, el de disponibilidad y las sesiones de otros
evaluadores. La hoja en blanco de la sección 5 se copia para cada sesión y se llena con lo que
realmente ocurra. No se completa de memoria ni se inventan respuestas: lo que el evaluador no
informó queda como "No indicado".

## 1. Preparación (la hace el facilitador)

1. En el equipo de la sesión, levantar el ambiente de demostración: `./run.sh prod`
   (aplicación en http://localhost:8088). Comprobar `/health` con 200.
2. Cada evaluador crea su propia cuenta en la pantalla de registro con un correo `@example.com`
   y una contraseña que elige en el momento. No se reutilizan contraseñas personales reales.
3. Para los escenarios de administrador, el facilitador inicia sesión con la cuenta de
   administrador de ese equipo (`admin@example.com`; la clave está en `ADMIN_CLAVE` de `.env.prod`)
   y entrega el teclado al evaluador. **La clave no se dicta, no se anota en la hoja ni se fotografía.**
4. Tener a mano: esta hoja impresa o abierta, un reloj y el script
   `scripts/fallo_controlado.sh` para el escenario E1.

Reglas de la sesión:

- El facilitador lee el escenario y **no explica cómo hacerlo**. Si el evaluador se bloquea más de
  2 minutos, puede dar una pista y lo anota como "Con ayuda".
- Se anotan los hechos (qué hizo, dónde dudó, qué mensaje vio), no interpretaciones.
- Cada problema de uso que se observe se discute al final. Si es un error real del sistema, se
  registra en `docs/defectos.md` con los campos del PDF.

## 2. Escenarios de usuario

| ID | Escenario (se lee tal cual al evaluador) | Requisitos | Criterio de éxito |
|---|---|---|---|
| U1 | "Cree una cuenta e inicie sesión." | RF01, RF02 | Llega al listado de incidencias con su nombre visible arriba |
| U2 | "Registre una incidencia: la impresora del segundo piso no imprime, prioridad alta." | RF03, RN2 | La incidencia aparece en el listado con prioridad Alta y estado Pendiente |
| U3 | "Intente registrar una incidencia sin título." | RN1 | Ve un mensaje que explica que el título es obligatorio y la incidencia no se crea |
| U4 | "Encuentre solo las incidencias de prioridad alta que están pendientes." | RF04, RF08 | Usa los filtros de prioridad y estado y el listado se reduce |
| U5 | "Cambie su incidencia a En proceso y luego a Resuelta." | RF05, RF07, RN5 | El estado cambia en ese orden y el detalle muestra la fecha de resolución |
| U6 | "Revise qué cambios ha tenido su incidencia." | RF09 | Encuentra el historial con los cambios de estado |
| U7 | "Consulte cuántas incidencias hay por estado." | RF10 | Encuentra la pantalla de Indicadores y lee el dato |
| U8 | "Cierre sesión." | RF02 | Vuelve a la pantalla de inicio de sesión; al pulsar Atrás no ve datos |

## 3. Escenarios de administrador

| ID | Escenario | Requisitos | Criterio de éxito |
|---|---|---|---|
| A1 | "Asigne la incidencia de la impresora a otro usuario registrado." | RF06, RN4 | El responsable cambia y queda en el historial |
| A2 | "Cierre una incidencia resuelta e intente modificar su título." | RF07, RN3 | El sistema no permite editarla mientras está cerrada |
| A3 | "Reabra la incidencia cerrada y cambie su título." | RN3 | Tras reabrirla, el cambio se guarda |
| A4 | "Elimine una incidencia de prueba." | RN6 | Se pide confirmación y la incidencia desaparece del listado |
| A5 | "Con una cuenta de usuario común, compruebe si puede eliminar una incidencia." | RN6 | No aparece la opción de eliminar |

## 4. Escenario de disponibilidad (lo provoca el facilitador)

| ID | Escenario | Requisitos | Criterio de éxito |
|---|---|---|---|
| E1 | Con el evaluador en el listado, el facilitador ejecuta `scripts/fallo_controlado.sh bd` y luego `scripts/fallo_controlado.sh backend`. Se pregunta: "¿Qué cree que está pasando? ¿Qué haría?" Al terminar el script, el evaluador recarga la página | RNF01, RNF08 | El evaluador entiende que es un problema temporal y, al recargar, sus datos siguen ahí |

## 5. Hojas de resultados (una por evaluador)

Copiar esta hoja para cada evaluador. Valores de "Completado": **Sí**, **Con ayuda**, **No**,
**Variante** (se hizo con datos distintos a los del escenario; se anota cuáles) o **No realizado**.
Dificultad: 1 (muy fácil) a 5 (muy difícil), según el propio evaluador.

### Hoja de resultados: evaluador ____

- Fecha y hora: ____
- Facilitador: ____
- Equipo y navegador: ____
- Rol durante la sesión: usuario / administrador
- ¿Programó alguna parte de IncidentFlow? ____ (si es así, indique cuál; no debe evaluar esa parte)

| ID | Completado | Tiempo aprox. | Dificultad (1 a 5) | Qué pasó, dudas o mensajes vistos |
|---|---|---|---|---|
| U1 | | | | |
| U2 | | | | |
| U3 | | | | |
| U4 | | | | |
| U5 | | | | |
| U6 | | | | |
| U7 | | | | |
| U8 | | | | |
| A1 | | | | |
| A2 | | | | |
| A3 | | | | |
| A4 | | | | |
| A5 | | | | |
| E1 | | | | |

Preguntas finales (respuesta del evaluador, con sus palabras):

1. ¿Qué fue lo más fácil de usar? ____
2. ¿Qué fue lo más confuso? ____
3. ¿Usaría IncidentFlow para reportar problemas en su trabajo? ¿Por qué? ____
4. ¿Qué cambiaría primero? ____

Defectos registrados a partir de esta sesión (identificador de `docs/defectos.md`): ____

### 5.1 Hoja de resultados: evaluador Samuel Yambay

Registrada con los datos que dio el evaluador. Los campos que no informó dicen "No indicado".

- Fecha y hora: 2026-12-31, hora no indicada
- Facilitador: No indicado
- Equipo y navegador: No indicado
- Rol durante la sesión: usuario común
- ¿Programó alguna parte de IncidentFlow? No indicado

| ID | Completado | Tiempo aprox. | Dificultad (1 a 5) | Qué pasó, dudas o mensajes vistos |
|---|---|---|---|---|
| U1 | Sí | No indicado | No indicado | Cumple |
| U2 | Variante | No indicado | No indicado | Usó otra incidencia: "No puedo ingresar al correo", prioridad media |
| U3 | Sí | No indicado | No indicado | Cumple |
| U4 | Variante | No indicado | No indicado | Filtró solo por prioridad media |
| U5 | Sí | No indicado | No indicado | Cumple |
| U6 | Sí | No indicado | No indicado | Cumple |
| U7 | Sí | No indicado | No indicado | Cumple |
| U8 | No realizado | | | |
| A1 | No realizado | | | |
| A2 | No realizado | | | |
| A3 | No realizado | | | |
| A4 | No realizado | | | |
| A5 | No realizado | | | |
| E1 | No realizado | | | |

Acciones fuera de los escenarios: también cerró y reabrió la incidencia.

Preguntas finales: sin respuestas registradas.

Defectos registrados a partir de esta sesión: DEF-015 (al editar el título de una incidencia y,
sin guardar, elegir un responsable, la edición se cerraba y el texto se perdía sin aviso).

## 6. Resumen de la validación

Una fila por hoja real. Lo no ejecutado se marca "Pendiente de ejecución".

| Evaluador | Fecha | Cumplen el criterio | Variante | Con ayuda | No completados | No realizados | Defectos registrados |
|---|---|---|---|---|---|---|---|
| Samuel Yambay (usuario común) | 2026-12-31 | U1, U3, U5, U6, U7 | U2, U4 | No indicado | Ninguno informado | U8, A1 a A5, E1 | DEF-015 |
| Otros evaluadores | Pendiente de ejecución | | | | | | |
