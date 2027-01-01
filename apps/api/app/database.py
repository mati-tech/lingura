import os
from collections.abc import Generator
from functools import lru_cache

from sqlalchemy import create_engine
from sqlalchemy.engine import Engine
from sqlalchemy.orm import Session, sessionmaker


def normalize_database_url(url: str) -> str:
    if url.startswith("postgres://"):
        return url.replace("postgres://", "postgresql+psycopg://", 1)
    if url.startswith("postgresql://"):
        return url.replace("postgresql://", "postgresql+psycopg://", 1)
    return url


def database_url() -> str:
    return normalize_database_url(os.getenv("DATABASE_URL", "sqlite:///./lingura.db"))


def migration_database_url() -> str:
    direct_url = os.getenv("DATABASE_URL_UNPOOLED")
    return normalize_database_url(direct_url) if direct_url else database_url()


def create_database_engine(url: str | None = None) -> Engine:
    resolved_url = normalize_database_url(url) if url else database_url()
    options: dict = {"pool_pre_ping": True}
    if resolved_url.startswith("sqlite"):
        options["connect_args"] = {"check_same_thread": False}
    return create_engine(resolved_url, **options)


def create_session_factory(engine: Engine) -> sessionmaker[Session]:
    return sessionmaker(bind=engine, autoflush=False, autocommit=False, expire_on_commit=False)


@lru_cache(maxsize=1)
def session_factory() -> sessionmaker[Session]:
    return create_session_factory(create_database_engine())


def get_db() -> Generator[Session, None, None]:
    with session_factory()() as session:
        yield session
