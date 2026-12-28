"""Esquema inicial de IncidentFlow: usuarios, incidencias, historial y tokens revocados.

Revisión: 0001
"""

import sqlalchemy as sa
from alembic import op

revision = "0001"
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "usuarios",
        sa.Column("id", sa.Integer, primary_key=True),
        sa.Column("nombre", sa.String(100), nullable=False),
        sa.Column("email", sa.String(254), nullable=False, unique=True),
        sa.Column("hash_clave", sa.String(100), nullable=False),
        sa.Column("rol", sa.String(10), nullable=False),
        sa.Column(
            "creado_en", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()
        ),
        sa.CheckConstraint("rol IN ('admin', 'usuario')", name="ck_usuarios_rol"),
    )

    op.create_table(
        "incidencias",
        sa.Column("id", sa.Integer, primary_key=True),
        sa.Column("titulo", sa.String(150), nullable=False),
        sa.Column("descripcion", sa.Text, nullable=False, server_default=""),
        sa.Column("prioridad", sa.String(10), nullable=False),
        sa.Column("estado", sa.String(12), nullable=False),
        sa.Column("fecha_registro", sa.DateTime(timezone=True), nullable=False),
        sa.Column("fecha_resolucion", sa.DateTime(timezone=True), nullable=True),
        sa.Column(
            "creador_id",
            sa.Integer,
            sa.ForeignKey("usuarios.id", ondelete="RESTRICT"),
            nullable=False,
        ),
        sa.Column(
            "responsable_id",
            sa.Integer,
            sa.ForeignKey("usuarios.id", ondelete="SET NULL"),
            nullable=True,
        ),
        sa.CheckConstraint("length(trim(titulo)) > 0", name="ck_incidencias_titulo"),
        sa.CheckConstraint(
            "prioridad IN ('baja', 'media', 'alta', 'critica')", name="ck_incidencias_prioridad"
        ),
        sa.CheckConstraint(
            "estado IN ('pendiente', 'en_proceso', 'resuelta', 'cerrada')",
            name="ck_incidencias_estado",
        ),
        sa.CheckConstraint(
            "fecha_resolucion IS NULL OR fecha_resolucion >= fecha_registro",
            name="ck_incidencias_fecha_resolucion",
        ),
    )
    op.create_index("ix_incidencias_prioridad", "incidencias", ["prioridad"])
    op.create_index("ix_incidencias_estado", "incidencias", ["estado"])
    op.create_index("ix_incidencias_responsable_id", "incidencias", ["responsable_id"])
    op.create_index("ix_incidencias_fecha_registro", "incidencias", ["fecha_registro"])

    op.create_table(
        "historial_cambios",
        sa.Column("id", sa.Integer, primary_key=True),
        sa.Column(
            "incidencia_id",
            sa.Integer,
            sa.ForeignKey("incidencias.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column(
            "usuario_id",
            sa.Integer,
            sa.ForeignKey("usuarios.id", ondelete="RESTRICT"),
            nullable=False,
        ),
        sa.Column("campo", sa.String(30), nullable=False),
        sa.Column("valor_anterior", sa.Text, nullable=True),
        sa.Column("valor_nuevo", sa.Text, nullable=True),
        sa.Column("fecha", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index("ix_historial_cambios_incidencia_id", "historial_cambios", ["incidencia_id"])

    op.create_table(
        "tokens_revocados",
        sa.Column("jti", sa.String(64), primary_key=True),
        sa.Column(
            "usuario_id",
            sa.Integer,
            sa.ForeignKey("usuarios.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column("expira_en", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index("ix_tokens_revocados_expira_en", "tokens_revocados", ["expira_en"])


def downgrade() -> None:
    op.drop_table("tokens_revocados")
    op.drop_table("historial_cambios")
    op.drop_table("incidencias")
    op.drop_table("usuarios")
