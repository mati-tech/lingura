from alembic import command
from alembic.config import Config
from sqlalchemy import create_engine, inspect


def test_initial_migration_upgrades_and_downgrades(tmp_path, monkeypatch):
    database_file = tmp_path / "migration-test.db"
    monkeypatch.setenv("DATABASE_URL", f"sqlite:///{database_file}")
    config = Config("alembic.ini")

    command.upgrade(config, "head")
    engine = create_engine(f"sqlite:///{database_file}")
    assert {"learners", "course_progress", "lesson_attempts", "alembic_version"}.issubset(set(inspect(engine).get_table_names()))
    assert "vocabulary_schedule" in {column["name"] for column in inspect(engine).get_columns("course_progress")}
    engine.dispose()

    command.downgrade(config, "base")
    engine = create_engine(f"sqlite:///{database_file}")
    assert inspect(engine).get_table_names() == ["alembic_version"]
    engine.dispose()
