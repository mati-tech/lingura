import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine, select
from sqlalchemy.orm import Session
from sqlalchemy.pool import StaticPool

from app.database import get_db
from app.main import app
from app.models import Base, Learner


@pytest.fixture
def client(monkeypatch):
    monkeypatch.setenv("JWT_SECRET", "test-secret-that-is-at-least-32-characters")
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    Base.metadata.create_all(engine)

    def override_get_db():
        with Session(engine) as session:
            yield session

    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as test_client:
        yield test_client
    app.dependency_overrides.clear()
    engine.dispose()


def register(client: TestClient, email: str = "learner@example.com") -> dict:
    response = client.post(
        "/api/v1/auth/register",
        json={"email": email, "display_name": "New learner", "password": "correct-horse-42"},
    )
    assert response.status_code == 201, response.text
    return response.json()


def test_register_hashes_password_and_returns_access_token(client):
    result = register(client, " Learner@Example.com ")
    assert result["token_type"] == "bearer"
    assert result["learner"]["email"] == "learner@example.com"
    assert result["access_token"]

    db_override = app.dependency_overrides[get_db]
    session_generator = db_override()
    session = next(session_generator)
    learner = session.scalar(select(Learner).where(Learner.email == "learner@example.com"))
    assert learner is not None
    assert learner.password_hash != "correct-horse-42"
    session_generator.close()


def test_duplicate_registration_is_rejected(client):
    register(client)
    response = client.post(
        "/api/v1/auth/register",
        json={"email": "LEARNER@example.com", "display_name": "Another", "password": "correct-horse-42"},
    )
    assert response.status_code == 409


def test_login_and_current_learner(client):
    register(client)
    response = client.post(
        "/api/v1/auth/login",
        json={"email": "LEARNER@example.com", "password": "correct-horse-42"},
    )
    assert response.status_code == 200
    token = response.json()["access_token"]
    current = client.get("/api/v1/auth/me", headers={"Authorization": f"Bearer {token}"})
    assert current.status_code == 200
    assert current.json()["email"] == "learner@example.com"


def test_invalid_password_and_missing_token_are_rejected(client):
    register(client)
    bad_login = client.post(
        "/api/v1/auth/login",
        json={"email": "learner@example.com", "password": "wrong-password"},
    )
    assert bad_login.status_code == 401
    assert client.get("/api/v1/auth/me").status_code == 401


def test_progress_is_saved_and_only_visible_to_owner(client):
    first = register(client)
    second = register(client, "second@example.com")
    headers = {"Authorization": f"Bearer {first['access_token']}"}
    saved = client.put(
        "/api/v1/learners/me/progress/de-DE-a0",
        headers=headers,
        json={"completed_lesson_ids": ["greetings", "greetings", "family"], "last_lesson_id": "family"},
    )
    assert saved.status_code == 200
    assert saved.json()["completed_lesson_ids"] == ["greetings", "family"]

    loaded = client.get("/api/v1/learners/me/progress/de-DE-a0", headers=headers)
    assert loaded.status_code == 200
    assert loaded.json()["last_lesson_id"] == "family"

    other_headers = {"Authorization": f"Bearer {second['access_token']}"}
    hidden = client.get("/api/v1/learners/me/progress/de-DE-a0", headers=other_headers)
    assert hidden.status_code == 404


def test_attempt_stores_only_aggregate_counts(client):
    result = register(client)
    headers = {"Authorization": f"Bearer {result['access_token']}"}
    response = client.post(
        "/api/v1/learners/me/progress/de-DE-a0/attempts",
        headers=headers,
        json={"lesson_id": "greetings", "correct_count": 3, "question_count": 4},
    )
    assert response.status_code == 201
    assert response.json()["correct_count"] == 3
    assert response.json()["question_count"] == 4
    assert "answers" not in response.json()


def test_attempt_rejects_impossible_score(client):
    result = register(client)
    response = client.post(
        "/api/v1/learners/me/progress/de-DE-a0/attempts",
        headers={"Authorization": f"Bearer {result['access_token']}"},
        json={"lesson_id": "greetings", "correct_count": 5, "question_count": 4},
    )
    assert response.status_code == 422


def test_authentication_fails_closed_without_a_strong_secret(client, monkeypatch):
    monkeypatch.delenv("JWT_SECRET")
    response = client.post(
        "/api/v1/auth/register",
        json={"email": "new@example.com", "display_name": "New", "password": "correct-horse-42"},
    )
    assert response.status_code == 503



def test_vocabulary_schedule_is_saved_and_isolated_per_learner(client):
    first = register(client)
    second = register(client, "second@example.com")
    first_headers = {"Authorization": f"Bearer {first['access_token']}"}
    second_headers = {"Authorization": f"Bearer {second['access_token']}"}
    schedule = {
        "Hallo": {"dueAt": 1800000000000, "intervalDays": 1, "repetitions": 1, "ease": 2.5, "updatedAt": 100},
        "Danke": {"dueAt": 1800000000000, "intervalDays": 3, "repetitions": 2, "ease": 2.65, "updatedAt": 200},
    }

    saved = client.put(
        "/api/v1/learners/me/progress/de-DE-a0/vocabulary-schedule",
        headers=first_headers,
        json={"schedule": schedule},
    )
    assert saved.status_code == 200, saved.text
    assert saved.json()["schedule"]["Hallo"]["updatedAt"] == 100

    loaded = client.get(
        "/api/v1/learners/me/progress/de-DE-a0/vocabulary-schedule",
        headers=first_headers,
    )
    assert loaded.status_code == 200
    assert loaded.json()["schedule"] == schedule

    other = client.get(
        "/api/v1/learners/me/progress/de-DE-a0/vocabulary-schedule",
        headers=second_headers,
    )
    assert other.status_code == 200
    assert other.json()["schedule"] == {}


def test_vocabulary_schedule_merges_each_word_by_latest_update(client):
    result = register(client)
    headers = {"Authorization": f"Bearer {result['access_token']}"}
    endpoint = "/api/v1/learners/me/progress/de-DE-a0/vocabulary-schedule"
    first_schedule = {
        "Hallo": {"dueAt": 1800000000000, "intervalDays": 1, "repetitions": 1, "ease": 2.5, "updatedAt": 100},
        "Danke": {"dueAt": 1800000000000, "intervalDays": 3, "repetitions": 2, "ease": 2.65, "updatedAt": 200},
    }
    second_schedule = {
        "Hallo": {"dueAt": 1800000100000, "intervalDays": 2, "repetitions": 2, "ease": 2.5, "updatedAt": 300},
        "Danke": {"dueAt": 1800000050000, "intervalDays": 2, "repetitions": 2, "ease": 2.5, "updatedAt": 150},
    }

    assert client.put(endpoint, headers=headers, json={"schedule": first_schedule}).status_code == 200
    merged = client.put(endpoint, headers=headers, json={"schedule": second_schedule})
    assert merged.status_code == 200, merged.text
    assert merged.json()["schedule"]["Hallo"]["updatedAt"] == 300
    assert merged.json()["schedule"]["Danke"]["updatedAt"] == 200


def test_vocabulary_schedule_rejects_invalid_review_values(client):
    result = register(client)
    response = client.put(
        "/api/v1/learners/me/progress/de-DE-a0/vocabulary-schedule",
        headers={"Authorization": f"Bearer {result['access_token']}"},
        json={"schedule": {"Hallo": {"dueAt": 1800000000000, "intervalDays": 1, "repetitions": 1, "ease": 0.5, "updatedAt": 100}}},
    )
    assert response.status_code == 422
