"""Add per-course vocabulary review schedules."""

from alembic import op
import sqlalchemy as sa

revision = "20270101_0002"
down_revision = "20270101_0001"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column(
        "course_progress",
        sa.Column(
            "vocabulary_schedule",
            sa.JSON(),
            nullable=False,
            server_default=sa.text("'{}'"),
        ),
    )


def downgrade() -> None:
    op.drop_column("course_progress", "vocabulary_schedule")
