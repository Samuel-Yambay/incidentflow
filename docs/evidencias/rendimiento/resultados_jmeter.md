# Resultados de rendimiento (JMeter)

Solo muestras "Listado de incidencias"; el inicio de sesión no se incluye. Tiempos en milisegundos.

## Ejecución 20261231-1549-carga

| Usuarios | Muestras | Promedio | Mediana | p90 | p95 | p99 | Máximo | Throughput (consultas/s) | Errores | RNF02 (p95 < 2 s) |
|---|---|---|---|---|---|---|---|---|---|---|
| 20 | 2216 | 20.4 | 17 | 33 | 41 | 63 | 125 | 12.50 | 0.00 % | Cumple |

| Usuarios | CPU backend (prom. / máx.) | Memoria backend (prom. / máx.) | CPU BD (prom. / máx.) | Memoria BD (máx.) | CPU Nginx (máx.) | Inicios de sesión (fallidos) |
|---|---|---|---|---|---|---|
| 20 | 21.4 / 82.8 % | 110.8 / 124.1 MiB | 5.1 / 14.4 % | 76.4 MiB | 8.9 % | 20 (0) |

![p95](graficos/p95_20261231-1549-carga.svg)

![Throughput](graficos/throughput_20261231-1549-carga.svg)

## Ejecución 20261231-1553-estres

| Usuarios | Muestras | Promedio | Mediana | p90 | p95 | p99 | Máximo | Throughput (consultas/s) | Errores | RNF02 (p95 < 2 s) |
|---|---|---|---|---|---|---|---|---|---|---|
| 20 | 2219 | 17.7 | 14 | 30 | 38 | 54 | 86 | 12.53 | 0.00 % | Cumple |
| 40 | 4420 | 27.0 | 19 | 52 | 72 | 111 | 203 | 24.84 | 0.00 % | Cumple |
| 60 | 6637 | 31.7 | 20 | 65 | 88 | 150 | 457 | 37.24 | 0.00 % | Cumple |

| Usuarios | CPU backend (prom. / máx.) | Memoria backend (prom. / máx.) | CPU BD (prom. / máx.) | Memoria BD (máx.) | CPU Nginx (máx.) | Inicios de sesión (fallidos) |
|---|---|---|---|---|---|---|
| 20 | 19.8 / 88.4 % | 110.9 / 122.9 MiB | 4.3 / 13.8 % | 71.6 MiB | 6.5 % | 20 (0) |
| 40 | 38.5 / 153.3 % | 111.5 / 123.1 MiB | 8.7 / 26.9 % | 81.6 MiB | 7.1 % | 40 (0) |
| 60 | 55.0 / 133.6 % | 113.1 / 124.7 MiB | 11.3 / 36.8 % | 95.1 MiB | 10.1 % | 60 (0) |

![p95](graficos/p95_20261231-1553-estres.svg)

![Throughput](graficos/throughput_20261231-1553-estres.svg)

## Ejecución 20261231-1605-extra

| Usuarios | Muestras | Promedio | Mediana | p90 | p95 | p99 | Máximo | Throughput (consultas/s) | Errores | RNF02 (p95 < 2 s) |
|---|---|---|---|---|---|---|---|---|---|---|
| 100 | 10715 | 75.8 | 52 | 176 | 216 | 292 | 391 | 60.09 | 0.00 % | Cumple |
| 150 | 5470 | 3594.7 | 358 | 30000 | 30002 | 30003 | 30006 | 27.81 | 10.97 % | No cumple |
| 200 | 1000 | 30002.0 | 30002 | 30004 | 30005 | 30006 | 30010 | 5.64 | 100.00 % | No cumple |

| Usuarios | CPU backend (prom. / máx.) | Memoria backend (prom. / máx.) | CPU BD (prom. / máx.) | Memoria BD (máx.) | CPU Nginx (máx.) | Inicios de sesión (fallidos) |
|---|---|---|---|---|---|---|
| 100 | 96.6 / 306.0 % | 116.9 / 131.0 MiB | 21.8 / 81.7 % | 95.7 MiB | 11.1 % | 100 (0) |
| 150 | 68.2 / 447.4 % | 135.9 / 162.2 MiB | 13.9 / 72.0 % | 123.2 MiB | 7.3 % | 150 (0) |
| 200 | 7.6 / 156.7 % | 178.4 / 204.2 MiB | 1.1 / 8.4 % | 123.2 MiB | 5.3 % | 200 (200) |

Códigos de error por nivel: {150: {'Non HTTP response code: java.net.SocketTimeoutException': 385, '504': 215}, 200: {'Non HTTP response code: java.net.SocketTimeoutException': 633, '504': 367}}

![p95](graficos/p95_20261231-1605-extra.svg)

![Throughput](graficos/throughput_20261231-1605-extra.svg)

## Ejecución 20261231-1624-carga

| Usuarios | Muestras | Promedio | Mediana | p90 | p95 | p99 | Máximo | Throughput (consultas/s) | Errores | RNF02 (p95 < 2 s) |
|---|---|---|---|---|---|---|---|---|---|---|
| 20 | 2229 | 22.7 | 18 | 40 | 49 | 75 | 113 | 12.55 | 0.00 % | Cumple |

| Usuarios | CPU backend (prom. / máx.) | Memoria backend (prom. / máx.) | CPU BD (prom. / máx.) | Memoria BD (máx.) | CPU Nginx (máx.) | Inicios de sesión (fallidos) |
|---|---|---|---|---|---|---|
| 20 | 22.3 / 79.2 % | 78.3 / 91.7 MiB | 5.2 / 21.7 % | 75.2 MiB | 6.2 % | 20 (0) |

![p95](graficos/p95_20261231-1624-carga.svg)

![Throughput](graficos/throughput_20261231-1624-carga.svg)

## Ejecución 20261231-1629-estres

| Usuarios | Muestras | Promedio | Mediana | p90 | p95 | p99 | Máximo | Throughput (consultas/s) | Errores | RNF02 (p95 < 2 s) |
|---|---|---|---|---|---|---|---|---|---|---|
| 20 | 2239 | 21.8 | 17 | 40 | 45 | 63 | 106 | 12.60 | 0.00 % | Cumple |
| 40 | 4447 | 25.3 | 19 | 45 | 56 | 99 | 167 | 24.95 | 0.00 % | Cumple |
| 60 | 6680 | 29.5 | 19 | 57 | 83 | 147 | 256 | 37.53 | 0.00 % | Cumple |

| Usuarios | CPU backend (prom. / máx.) | Memoria backend (prom. / máx.) | CPU BD (prom. / máx.) | Memoria BD (máx.) | CPU Nginx (máx.) | Inicios de sesión (fallidos) |
|---|---|---|---|---|---|---|
| 20 | 21.2 / 50.8 % | 78.6 / 89.8 MiB | 5.1 / 13.2 % | 78.6 MiB | 5.5 % | 20 (0) |
| 40 | 39.0 / 94.4 % | 79.1 / 92.0 MiB | 8.5 / 20.6 % | 83.1 MiB | 6.4 % | 40 (0) |
| 60 | 53.0 / 145.6 % | 80.1 / 93.4 MiB | 10.8 / 25.7 % | 85.3 MiB | 6.3 % | 60 (0) |

![p95](graficos/p95_20261231-1629-estres.svg)

![Throughput](graficos/throughput_20261231-1629-estres.svg)

## Ejecución 20261231-1641-extra

| Usuarios | Muestras | Promedio | Mediana | p90 | p95 | p99 | Máximo | Throughput (consultas/s) | Errores | RNF02 (p95 < 2 s) |
|---|---|---|---|---|---|---|---|---|---|---|
| 100 | 10401 | 122.7 | 73 | 264 | 424 | 766 | 1203 | 58.37 | 0.00 % | Cumple |
| 150 | 13830 | 335.7 | 308 | 621 | 718 | 928 | 1222 | 77.50 | 0.00 % | Cumple |
| 200 | 14720 | 802.5 | 775 | 1110 | 1250 | 1579 | 2034 | 82.20 | 0.00 % | Cumple |

| Usuarios | CPU backend (prom. / máx.) | Memoria backend (prom. / máx.) | CPU BD (prom. / máx.) | Memoria BD (máx.) | CPU Nginx (máx.) | Inicios de sesión (fallidos) |
|---|---|---|---|---|---|---|
| 100 | 106.8 / 367.7 % | 87.1 / 101.9 MiB | 25.5 / 80.4 % | 118.1 MiB | 11.2 % | 100 (0) |
| 150 | 146.1 / 428.7 % | 92.2 / 106.7 MiB | 42.4 / 85.0 % | 124.8 MiB | 12.3 % | 150 (0) |
| 200 | 160.4 / 543.9 % | 96.6 / 109.7 MiB | 47.2 / 115.2 % | 130.1 MiB | 12.4 % | 200 (0) |

![p95](graficos/p95_20261231-1641-extra.svg)

![Throughput](graficos/throughput_20261231-1641-extra.svg)

## Comparación antes y después de DEF-012

Antes: 20261231-1605-extra. Después: 20261231-1641-extra.

![p95](graficos/comparacion_p95.svg)

![Errores](graficos/comparacion_errores_pct.svg)

![Throughput](graficos/comparacion_throughput.svg)

