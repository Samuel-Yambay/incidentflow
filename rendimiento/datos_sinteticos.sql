-- Datos sintéticos para las pruebas de rendimiento (solo el ambiente incidentflow-rendimiento).
-- Escenario: el área de soporte de una empresa mediana registra unas 8 incidencias por día
-- hábil durante un año, es decir 3000 incidencias. Los 60 usuarios de carga (carga1 a carga60)
-- ya existen: los registra scripts/rendimiento.sh por la API, con una clave aleatoria.
--
-- Distribución (documentada en docs/rendimiento.md):
--   estado:    cerrada 55 %, resuelta 15 %, en proceso 15 %, pendiente 15 %
--   prioridad: baja 30 %, media 40 %, alta 22 %, crítica 8 %
--   sin responsable: 10 % (todas pendientes); el resto, repartido entre los 60 usuarios
--   resolución: entre 1 y 72 horas después del registro (cumple RN5)
-- setseed hace que la distribución sea la misma en cada ejecución.

\set ON_ERROR_STOP on
BEGIN;
SELECT setseed(0.42);

WITH usuarios_carga AS (
    SELECT array_agg(id ORDER BY id) AS ids FROM usuarios WHERE email LIKE 'carga%@example.com'
),
base AS (
    SELECT
        n,
        random() AS r_estado,
        random() AS r_prioridad,
        random() AS r_responsable,
        now() - (random() * interval '365 days') AS registro,
        1 + floor(random() * 72) AS horas_resolucion,
        1 + floor(random() * 60)::int AS i_creador,
        1 + floor(random() * 60)::int AS i_responsable,
        (ARRAY['Impresora sin conexión', 'Correo no sincroniza', 'VPN se desconecta',
               'Equipo lento al iniciar', 'Sin acceso a carpeta compartida',
               'Error al facturar en el ERP', 'Monitor sin señal', 'Contraseña bloqueada',
               'Teléfono IP sin tono', 'Actualización fallida del sistema',
               'Wifi intermitente en sala', 'Licencia de software vencida'])[1 + floor(random() * 12)::int] AS asunto
    FROM generate_series(1, 3000) AS n
),
clasificada AS (
    SELECT
        b.*,
        CASE WHEN r_estado < 0.55 THEN 'cerrada'
             WHEN r_estado < 0.70 THEN 'resuelta'
             WHEN r_estado < 0.85 THEN 'en_proceso'
             ELSE 'pendiente' END AS estado,
        CASE WHEN r_prioridad < 0.30 THEN 'baja'
             WHEN r_prioridad < 0.70 THEN 'media'
             WHEN r_prioridad < 0.92 THEN 'alta'
             ELSE 'critica' END AS prioridad
    FROM base b
)
INSERT INTO incidencias (titulo, descripcion, prioridad, estado, fecha_registro,
                         fecha_resolucion, creador_id, responsable_id)
SELECT
    c.asunto || ' (carga ' || c.n || ')',
    'Incidencia sintética para pruebas de rendimiento. El usuario informa el problema, '
        || 'adjunta el detalle del equipo afectado y solicita atención del área de soporte.',
    c.prioridad,
    c.estado,
    c.registro,
    CASE WHEN c.estado IN ('resuelta', 'cerrada')
         THEN c.registro + c.horas_resolucion * interval '1 hour' END,
    u.ids[c.i_creador],
    CASE WHEN c.estado = 'pendiente' AND c.r_responsable < 0.67 THEN NULL
         ELSE u.ids[c.i_responsable] END
FROM clasificada c CROSS JOIN usuarios_carga u;

COMMIT;
ANALYZE incidencias;
SELECT estado, count(*) FROM incidencias GROUP BY estado ORDER BY estado;
SELECT count(*) FILTER (WHERE responsable_id IS NULL) AS sin_responsable, count(*) AS total FROM incidencias;
