"""Create learner, course progress and lesson attempt tables."""

from alembic import op
import sqlalchemy as sa

revision = "20270101_0001"
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table("learners", sa.Column("id", sa.String(36), nullable=False), sa.Column("email", sa.String(320), nullable=False), sa.Column("display_name", sa.String(80), nullable=False), sa.Column("password_hash", sa.String(255), nullable=False), sa.Column("created_at", sa.DateTime(timezone=True), nullable=False), sa.PrimaryKeyConstraint("id"))
    op.create_index("ix_learners_email", "learners", ["email"], unique=True)
    op.create_table("course_progress", sa.Column("id", sa.String(36), nullable=False), sa.Column("learner_id", sa.String(36), nullable=False), sa.Column("course_id", sa.String(100), nullable=False), sa.Column("completed_lesson_ids", sa.JSON(), nullable=False), sa.Column("last_lesson_id", sa.String(120), nullable=True), sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False), sa.ForeignKeyConstraint(["learner_id"], ["learners.id"], ondelete="CASCADE"), sa.PrimaryKeyConstraint("id"), sa.UniqueConstraint("learner_id", "course_id", name="uq_progress_learner_course"))
    op.create_index("ix_course_progress_learner_id", "course_progress", ["learner_id"])
    op.create_index("ix_course_progress_course_id", "course_progress", ["course_id"])
    op.create_table("lesson_attempts", sa.Column("id", sa.String(36), nullable=False), sa.Column("learner_id", sa.String(36), nullable=False), sa.Column("course_id", sa.String(100), nullable=False), sa.Column("lesson_id", sa.String(120), nullable=False), sa.Column("correct_count", sa.Integer(), nullable=False), sa.Column("question_count", sa.Integer(), nullable=False), sa.Column("completed_at", sa.DateTime(timezone=True), nullable=False), sa.ForeignKeyConstraint(["learner_id"], ["learners.id"], ondelete="CASCADE"), sa.PrimaryKeyConstraint("id"))
    op.create_index("ix_lesson_attempts_learner_id", "lesson_attempts", ["learner_id"])
    op.create_index("ix_lesson_attempts_course_id", "lesson_attempts", ["course_id"])
    op.create_index("ix_lesson_attempts_lesson_id", "lesson_attempts", ["lesson_id"])


def downgrade() -> None:
    for name in ("ix_lesson_attempts_lesson_id", "ix_lesson_attempts_course_id", "ix_lesson_attempts_learner_id"):
        op.drop_index(name, table_name="lesson_attempts")
    op.drop_table("lesson_attempts")
    for name in ("ix_course_progress_course_id", "ix_course_progress_learner_id"):
        op.drop_index(name, table_name="course_progress")
    op.drop_table("course_progress")
    op.drop_index("ix_learners_email", table_name="learners")
    op.drop_table("learners")
