# Pruebas de rendimiento de IncidentFlow (JMeter)

Actividad 6 de V&V. Casos CP-PR-01 (carga) y CP-PR-02 (estrés), requisito RNF02: el 95 % de las
consultas debe responder en menos de 2 segundos con 20 usuarios concurrentes durante 3 minutos.
Todos los números de este documento salen de ejecuciones reales del 2026-12-31. El detalle por
ejecución está en [evidencias/rendimiento/resultados_jmeter.md](evidencias/rendimiento/resultados_jmeter.md).

## 1. Entorno

| Elemento | Valor |
|---|---|
| Equipo | Portátil con Intel Core i7-8550U (4 núcleos, 8 hilos, 1.8 GHz), 7.9 GB de RAM, Windows 10 Home |
| Docker | Docker Desktop 29.8.2 (motor Linux en WSL2) con 8 CPU y 3.8 GB de RAM asignados |
| JMeter | Apache JMeter 5.6.3 en modo consola (`java -jar`), Java Temurin 25.0.5, heap de 1 GB |
| Ambiente | `incidentflow-rendimiento` (`compose.rendimiento.yaml`): las mismas imágenes `prod` y los mismos límites de memoria que producción (backend 512 MB, BD 512 MB, Nginx 128 MB), volumen propio y puerto `127.0.0.1:8090`. No usa los datos de dev ni de prod |
| Backend | Un proceso de Uvicorn por contenedor (como en producción), pool de 10 conexiones más 20 extra, bcrypt con 12 rondas |
| Otros procesos | Los contenedores de otro proyecto (bosque) se apagaron con `docker stop` antes de medir, para liberar memoria; no se borraron ni modificaron |

## 2. Datos de prueba

`rendimiento/datos_sinteticos.sql` carga **3000 incidencias** repartidas en los 365 días anteriores:
unas 8 por día, el volumen de un año de un área de soporte de una empresa mediana. Así el listado
y los filtros trabajan sobre una tabla con historia y no sobre una tabla vacía.

| Dato | Distribución obtenida |
|---|---|
| Estado | cerrada 1634 (54.5 %), resuelta 449 (15.0 %), en proceso 435 (14.5 %), pendiente 482 (16.1 %) |
| Prioridad | baja 907 (30.2 %), media 1182 (39.4 %), alta 683 (22.8 %), crítica 228 (7.6 %) |
| Sin responsable | 321 (10.7 %), todas pendientes |
| Resolución | entre 1 y 72 horas después del registro (cumple RN5) |
| Usuarios | 60 usuarios de carga `cargaN@example.com`, registrados por la API, más el administrador |

La clave de los usuarios de carga es aleatoria y solo vive en `.env.rendimiento` (ignorado por git).
JMeter la recibe por un archivo de propiedades temporal que se borra al terminar; no queda en la
línea de comandos, ni en los `.jtl`, ni en los reportes (verificado buscando la clave y el prefijo
de los tokens en todos los resultados: 0 coincidencias).

## 3. Plan de prueba (`rendimiento/plan_listado.jmx`)

- Cada usuario virtual inicia sesión **una sola vez** con su propio usuario (controlador "Una sola
  vez") y guarda el token. Ese inicio de sesión **no cuenta** en las métricas: el reporte HTML
  filtra la etiqueta "Listado de incidencias" y `rendimiento/resumen.py` también la excluye.
- Después consulta en bucle `GET /api/incidencias` a través de Nginx, como lo hace el navegador,
  con una de 10 consultas variadas (`rendimiento/consultas_listado.csv`): páginas 1, 2, 5 y 10,
  tamaño 20 o 50, filtros por estado, prioridad, responsable y texto.
- Pausa del usuario entre consultas: aleatoria de 1 a 2 s, que representa el tiempo de lectura.
- Aserciones: código 200 y campo `total` en la respuesta. Tiempo máximo de espera: 30 s.
- Cada nivel dura 180 s, con rampa de 20 s para arrancar los usuarios; entre niveles hay una pausa
  de 60 s. CPU y memoria se toman con `docker stats` cada 2 a 3 s mientras dura el nivel.

Comandos: `scripts/rendimiento.sh carga`, `scripts/rendimiento.sh estres` y
`scripts/rendimiento.sh niveles 100 150 200` (ver la guía del equipo).

## 4. Resultados finales (código corregido)

Tiempos en milisegundos, solo consultas del listado. CPU: 100 % equivale a un núcleo lógico.

| Prueba | Usuarios | Consultas | Promedio | Mediana | p95 | p99 | Throughput (consultas/s) | Errores | CPU backend prom. / máx. | Memoria backend máx. | CPU BD prom. | RNF02 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Carga (CP-PR-01) | 20 | 2229 | 22.7 | 18 | 49 | 75 | 12.55 | 0 % | 22.3 / 79.2 % | 91.7 MiB | 5.2 % | Cumple |
| Estrés (CP-PR-02) | 20 | 2239 | 21.8 | 17 | 45 | 63 | 12.60 | 0 % | 21.2 / 50.8 % | 89.8 MiB | 5.1 % | Cumple |
| Estrés (CP-PR-02) | 40 | 4447 | 25.3 | 19 | 56 | 99 | 24.95 | 0 % | 39.0 / 94.4 % | 92.0 MiB | 8.5 % | Cumple |
| Estrés (CP-PR-02) | 60 | 6680 | 29.5 | 19 | 83 | 147 | 37.53 | 0 % | 53.0 / 145.6 % | 93.4 MiB | 10.8 % | Cumple |
| Extra | 100 | 10401 | 122.7 | 73 | 424 | 766 | 58.37 | 0 % | 106.8 / 367.7 % | 101.9 MiB | 25.5 % | Cumple |
| Extra | 150 | 13830 | 335.7 | 308 | 718 | 928 | 77.50 | 0 % | 146.1 / 428.7 % | 106.7 MiB | 42.4 % | Cumple |
| Extra | 200 | 14720 | 802.5 | 775 | 1250 | 1579 | 82.20 | 0 % | 160.4 / 543.9 % | 109.7 MiB | 47.2 % | Cumple |

Nginx no pasó de 12.4 % de CPU y la base de datos de 130 MiB de memoria en ningún nivel. Los 20, 40,
60, 100, 150 y 200 inicios de sesión de cada nivel terminaron bien.

### RNF02

**Se cumple.** Con 20 usuarios durante 3 minutos, el p95 del listado fue de **49 ms** (límite:
2000 ms) y no hubo errores. La medición de 20 usuarios dentro del estrés dio 45 ms, y la de antes de
la corrección, 41 ms: el margen frente al límite es de unas 40 veces.

### Punto de degradación

- **Hasta 60 usuarios no hay degradación.** El throughput crece en proporción a los usuarios (12.6,
  25.0 y 37.5 consultas/s: cada usuario hace una consulta cada 1.6 s, la pausa más la respuesta) y
  el p95 se mantiene por debajo de 100 ms.
- **La degradación empieza entre 60 y 100 usuarios** (prueba extra): con 1.7 veces más usuarios, el
  p95 sube 5 veces (de 83 a 424 ms) y el backend pasa a usar en promedio un núcleo completo (107 %).
- **La saturación llega entre 150 y 200 usuarios:** el throughput casi deja de crecer (77.5 y luego
  82.2 consultas/s, cuando el crecimiento proporcional daría unas 87) y el tiempo de respuesta
  absorbe la carga (p95 de 718 y luego 1250 ms). Aun con 200 usuarios el p95 queda bajo 2 s y no hay
  errores, aunque el máximo llegó a 2034 ms.
- **El cuello de botella es la CPU del proceso del backend.** Python ejecuta el código de un proceso
  en un solo núcleo a la vez (GIL), y en producción hay un proceso de Uvicorn por contenedor. Nginx
  y PostgreSQL tienen holgura. Para más capacidad se agregan contenedores del backend detrás de
  Nginx; las métricas en memoria se tendrían que centralizar.

## 5. Defecto encontrado: DEF-012 (antes y después)

La primera prueba extra, con el código del commit `75f1a15`, mostró un colapso que no era falta de
recursos. Era un bloqueo mutuo entre el pool de hilos y el pool de conexiones (detalle en
[defectos.md](defectos.md)). Se corrigió con un control de admisión, se agregó la prueba de
regresión CP-IT-10 y se repitieron las tres pruebas.

| Usuarios | p95 antes | p95 después | Errores antes | Errores después | Throughput antes | Throughput después |
|---|---|---|---|---|---|---|
| 20 (carga) | 41 ms | 49 ms | 0 % | 0 % | 12.50 | 12.55 |
| 20 (estrés) | 38 ms | 45 ms | 0 % | 0 % | 12.53 | 12.60 |
| 40 | 72 ms | 56 ms | 0 % | 0 % | 24.84 | 24.95 |
| 60 | 88 ms | 83 ms | 0 % | 0 % | 37.24 | 37.53 |
| 100 | 216 ms | 424 ms | 0 % | 0 % | 60.09 | 58.37 |
| 150 | 30 002 ms | 718 ms | 10.97 % | 0 % | 27.81 | 77.50 |
| 200 | 30 005 ms | 1250 ms | 100 % | 0 % | 5.64 | 82.20 |

- Hasta 60 usuarios las dos versiones son equivalentes: las diferencias de pocos milisegundos están
  dentro de la variación entre ejecuciones (cada nivel se midió una sola vez).
- Con 100 usuarios la corrección tiene un costo: el p95 pasó de 216 a 424 ms, porque como mucho 30
  peticiones se atienden a la vez y las demás esperan turno. Es un intercambio deliberado: a cambio,
  con 150 y 200 usuarios el sistema sigue respondiendo en vez de colapsar.
- Antes de la corrección, con 200 usuarios el backend usó solo 7.6 % de CPU: estaba bloqueado, no
  ocupado. Después usó 160 %: trabajaba al máximo de lo que permite un proceso.
- La memoria del backend fue menor en las ejecuciones posteriores (unos 80 MiB contra 110 MiB). La
  diferencia no se analizó y no se atribuye a la corrección.

Gráficos: [p95](evidencias/rendimiento/graficos/comparacion_p95.svg),
[errores](evidencias/rendimiento/graficos/comparacion_errores_pct.svg) y
[throughput](evidencias/rendimiento/graficos/comparacion_throughput.svg). Tiempo de respuesta durante
el nivel de 150 usuarios: [antes](evidencias/rendimiento/graficos/antes-DEF-012-150-tiempo-respuesta.png)
(a partir del primer minuto todas las consultas esperan 30 s) y
[después](evidencias/rendimiento/graficos/despues-DEF-012-150-tiempo-respuesta.png).

## 6. Limitaciones

- **JMeter y la aplicación corren en el mismo portátil.** Compiten por la misma CPU, así que los
  tiempos son pesimistas para la aplicación y los niveles altos también miden el costo de JMeter.
- **Sin red real:** el tráfico va por la interfaz local, sin la latencia de una red de oficina o de
  internet. En un despliegue real hay que sumar esa latencia.
- **Una sola ejecución por nivel:** no hay repeticiones para calcular la variación. Diferencias de
  menos de unos 10 ms entre ejecuciones no se deben interpretar.
- **Solo el listado:** el escenario mide la consulta del listado (lo que pide el PDF). No mide
  creación, edición ni el panel de indicadores.
- **Datos sintéticos:** 3000 incidencias sin historial de cambios. El listado no lee el historial,
  así que no afecta esta medición.
- **El inicio de sesión ocurre durante la rampa:** bcrypt con 12 rondas usa CPU y puede encarecer las
  consultas de los primeros segundos, que sí se incluyen en las métricas.
- **Portátil:** el rendimiento puede variar por temperatura y por el modo de energía de Windows.
- **Recursos:** `docker stats` toma una muestra cada 2 a 3 s; los máximos de CPU son picos breves.

## 7. ¿Son representativos 20 usuarios?

- Es el criterio que fija el PDF para RNF02, y por eso es el nivel de aceptación.
- 20 usuarios **activos a la vez**, con 1 a 2 s entre consultas, generan unas 12.5 consultas por
  segundo, es decir unas 45 000 por hora. Es una carga muy superior a la de un equipo de soporte de
  ese tamaño en uso normal, donde una persona consulta el listado unas pocas veces por minuto. Por
  eso el escenario es exigente para el tamaño de la organización que describe el caso.
- Si la organización creciera, el estrés y la prueba extra dan el margen: hasta 60 usuarios sin
  degradación y hasta 200 usuarios dentro de RNF02 en este equipo.
