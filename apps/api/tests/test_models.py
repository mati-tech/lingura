import pytest
from sqlalchemy import create_engine, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.models import Base, CourseProgress, Learner, LessonAttempt


@pytest.fixture
def db_session():
    engine = create_engine("sqlite://")
    Base.metadata.create_all(engine)
    with Session(engine) as session:
        yield session
    engine.dispose()


def make_learner(email: str = "learner@example.com") -> Learner:
    return Learner(email=email, display_name="New learner", password_hash="test-hash")


def test_learner_progress_and_attempt_can_be_saved(db_session):
    learner = make_learner()
    learner.progress.append(CourseProgress(course_id="de-DE-a0", completed_lesson_ids=["greetings"], last_lesson_id="introductions"))
    learner.attempts.append(LessonAttempt(course_id="de-DE-a0", lesson_id="greetings", correct_count=3, question_count=4))
    db_session.add(learner)
    db_session.commit()
    saved = db_session.scalar(select(Learner).where(Learner.email == learner.email))
    assert saved is not None
    assert saved.progress[0].completed_lesson_ids == ["greetings"]
    assert saved.progress[0].last_lesson_id == "introductions"
    assert saved.attempts[0].correct_count == 3
    assert saved.attempts[0].question_count == 4


def test_one_progress_record_per_learner_and_course(db_session):
    learner = make_learner()
    db_session.add(learner)
    db_session.flush()
    db_session.add_all([CourseProgress(learner_id=learner.id, course_id="de-DE-a0"), CourseProgress(learner_id=learner.id, course_id="de-DE-a0")])
    with pytest.raises(IntegrityError):
        db_session.commit()


def test_learner_email_is_unique(db_session):
    db_session.add_all([make_learner(), make_learner()])
    with pytest.raises(IntegrityError):
        db_session.commit()


def test_progress_is_deleted_with_learner(db_session):
    learner = make_learner()
    learner.progress.append(CourseProgress(course_id="de-DE-a0"))
    db_session.add(learner)
    db_session.commit()
    learner_id = learner.id
    db_session.delete(learner)
    db_session.commit()
    assert db_session.scalar(select(CourseProgress).where(CourseProgress.learner_id == learner_id)) is None
