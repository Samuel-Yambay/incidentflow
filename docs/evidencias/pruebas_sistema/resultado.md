# Resultado de las pruebas de sistema web (2026-12-31 20:18 UTC)

Aprobadas: 44, fallidas: 0, inestables: 0, omitidas: 0. Duración: 152 s.

| Caso | Prueba | chromium | firefox | webkit | celular |
|---|---|---|---|---|---|
| CP-ST-01 | registrar usuario, iniciar sesión, registrar una incidencia y verla en el listado (RF01 a RF04, ejemplo 1) | Aprobada (2.3 s) | Aprobada (3.4 s) | Aprobada (4.2 s) | Aprobada (4.0 s) |
| CP-ST-02 | una incidencia sin título no se registra (RN1, ejemplo 2) | Aprobada (1.7 s) | Aprobada (2.6 s) | Aprobada (2.1 s) | Aprobada (1.4 s) |
| CP-ST-03 | consultar una incidencia inexistente muestra un mensaje claro (RF04, ejemplo 3) | Aprobada (1.4 s) | Aprobada (5.1 s) | Aprobada (2.7 s) | Aprobada (1.6 s) |
| CP-ST-04 | un usuario no puede modificar una incidencia ajena (RF05, ejemplo 4) | Aprobada (1.5 s) | Aprobada (2.5 s) | Aprobada (2.0 s) | Aprobada (1.2 s) |
| CP-ST-05 | tras cerrar sesión no se puede volver a una ruta protegida (RF02) | Aprobada (1.7 s) | Aprobada (3.5 s) | Aprobada (2.7 s) | Aprobada (1.7 s) |
| CP-ST-06 | el panel de indicadores coincide con la API (RF10) | Aprobada (1.3 s) | Aprobada (1.6 s) | Aprobada (1.9 s) | Aprobada (1.3 s) |
| CP-ST-07 | la interfaz se adapta al ancho de la pantalla (compatibilidad) | Aprobada (1.3 s) | Aprobada (3.0 s) | Aprobada (2.8 s) | Aprobada (1.7 s) |
| CP-ST-08 | formularios con etiquetas, uso con teclado y sin barreras de accesibilidad graves | Aprobada (7.2 s) | Aprobada (16.0 s) | Aprobada (12.0 s) | Aprobada (6.2 s) |
| CP-ST-10 | los formularios validan y guían al usuario (ejemplo 5) | Aprobada (3.2 s) | Aprobada (4.6 s) | Aprobada (5.9 s) | Aprobada (3.9 s) |
| CP-ST-11 | el texto con HTML se muestra como texto y no se ejecuta | Aprobada (1.5 s) | Aprobada (3.1 s) | Aprobada (3.8 s) | Aprobada (1.5 s) |
| CP-ST-12 | si el servidor no responde, la interfaz avisa sin romperse | Aprobada (0.9 s) | Aprobada (3.5 s) | Aprobada (1.9 s) | Aprobada (1.2 s) |
