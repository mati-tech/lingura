import os
import re
from datetime import datetime, timedelta, timezone
from typing import Annotated

import jwt
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from jwt import InvalidTokenError
from pydantic import BaseModel, ConfigDict, Field, field_validator
from pwdlib import PasswordHash
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import CourseProgress, Learner, LessonAttempt

router = APIRouter(prefix="/api/v1", tags=["learners"])
bearer = HTTPBearer(auto_error=False)
password_hasher = PasswordHash.recommended()
EMAIL_PATTERN = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


class RegisterRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")
    email: str = Field(min_length=3, max_length=320)
    display_name: str = Field(min_length=1, max_length=80)
    password: str = Field(min_length=8, max_length=128)


class LoginRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")
    email: str = Field(min_length=3, max_length=320)
    password: str = Field(min_length=1, max_length=128)


class LearnerResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: str
    email: str
    display_name: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    learner: LearnerResponse


class ProgressRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")
    completed_lesson_ids: list[str] = Field(default_factory=list, max_length=1000)
    last_lesson_id: str | None = Field(default=None, max_length=120)


class ProgressResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    course_id: str
    completed_lesson_ids: list[str]
    last_lesson_id: str | None
    updated_at: datetime


class VocabularyReviewRecord(BaseModel):
    model_config = ConfigDict(extra="forbid", populate_by_name=True)
    due_at: int = Field(alias="dueAt", ge=0, le=4102444800000)
    interval_days: float = Field(alias="intervalDays", ge=0, le=3650)
    repetitions: int = Field(ge=0, le=100000)
    ease: float = Field(ge=1.3, le=5.0)
    updated_at: int = Field(default=0, alias="updatedAt", ge=0, le=4102444800000)


class VocabularyScheduleRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")
    schedule: dict[str, VocabularyReviewRecord] = Field(default_factory=dict, max_length=1000)

    @field_validator("schedule")
    @classmethod
    def validate_vocabulary_keys(cls, schedule: dict[str, VocabularyReviewRecord]) -> dict[str, VocabularyReviewRecord]:
        if any(not word.strip() or len(word) > 120 for word in schedule):
            raise ValueError("Vocabulary keys must contain between 1 and 120 characters.")
        return schedule


class VocabularyScheduleResponse(BaseModel):
    course_id: str
    schedule: dict[str, VocabularyReviewRecord]
    updated_at: datetime


class AttemptRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")
    lesson_id: str = Field(min_length=1, max_length=120)
    correct_count: int = Field(ge=0)
    question_count: int = Field(gt=0)


class AttemptResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: str
    course_id: str
    lesson_id: str
    correct_count: int
    question_count: int
    completed_at: datetime


def _jwt_secret() -> str:
    secret = os.getenv("JWT_SECRET", "")
    if len(secret) < 32:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Authentication is not configured on this server.",
        )
    return secret


def _issue_token(learner: Learner, secret: str | None = None) -> str:
    now = datetime.now(timezone.utc)
    try:
        expires_minutes = int(os.getenv("JWT_ACCESS_TOKEN_MINUTES", "20"))
    except ValueError:
        expires_minutes = 20
    payload = {
        "sub": learner.id,
        "iat": now,
        "exp": now + timedelta(minutes=max(1, min(expires_minutes, 60))),
        "type": "access",
    }
    return jwt.encode(payload, secret or _jwt_secret(), algorithm="HS256")


def get_current_learner(
    credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(bearer)],
    db: Annotated[Session, Depends(get_db)],
) -> Learner:
    unauthorized = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid or expired access token.",
        headers={"WWW-Authenticate": "Bearer"},
    )
    if credentials is None:
        raise unauthorized
    try:
        payload = jwt.decode(credentials.credentials, _jwt_secret(), algorithms=["HS256"])
        if payload.get("type") != "access" or not payload.get("sub"):
            raise unauthorized
        learner = db.get(Learner, payload["sub"])
    except (InvalidTokenError, ValueError):
        raise unauthorized
    if learner is None:
        raise unauthorized
    return learner


CurrentLearner = Annotated[Learner, Depends(get_current_learner)]
Database = Annotated[Session, Depends(get_db)]


@router.post("/auth/register", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
def register(payload: RegisterRequest, db: Database) -> TokenResponse:
    secret = _jwt_secret()
    email = payload.email.strip().lower()
    if not EMAIL_PATTERN.fullmatch(email):
        raise HTTPException(status_code=422, detail="Enter a valid email address.")
    display_name = payload.display_name.strip()
    if not display_name:
        raise HTTPException(status_code=422, detail="Display name cannot be empty.")
    learner = Learner(
        email=email,
        display_name=display_name,
        password_hash=password_hasher.hash(payload.password),
    )
    db.add(learner)
    try:
        db.commit()
        db.refresh(learner)
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="An account with this email already exists.")
    return TokenResponse(access_token=_issue_token(learner, secret), learner=LearnerResponse.model_validate(learner))


@router.post("/auth/login", response_model=TokenResponse)
def login(payload: LoginRequest, db: Database) -> TokenResponse:
    secret = _jwt_secret()
    email = payload.email.strip().lower()
    learner = db.scalar(select(Learner).where(Learner.email == email))
    if learner is None or not password_hasher.verify(payload.password, learner.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Email or password is incorrect.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return TokenResponse(access_token=_issue_token(learner, secret), learner=LearnerResponse.model_validate(learner))


@router.get("/auth/me", response_model=LearnerResponse)
def me(learner: CurrentLearner) -> LearnerResponse:
    return LearnerResponse.model_validate(learner)


@router.get("/learners/me/progress/{course_id}", response_model=ProgressResponse)
def get_progress(course_id: str, learner: CurrentLearner, db: Database) -> ProgressResponse:
    progress = db.scalar(
        select(CourseProgress).where(
            CourseProgress.learner_id == learner.id,
            CourseProgress.course_id == course_id,
        )
    )
    if progress is None:
        raise HTTPException(status_code=404, detail="No saved progress for this course.")
    return ProgressResponse.model_validate(progress)


@router.put("/learners/me/progress/{course_id}", response_model=ProgressResponse)
def save_progress(course_id: str, payload: ProgressRequest, learner: CurrentLearner, db: Database) -> ProgressResponse:
    if not course_id or len(course_id) > 100:
        raise HTTPException(status_code=422, detail="Invalid course identifier.")
    progress = db.scalar(
        select(CourseProgress).where(
            CourseProgress.learner_id == learner.id,
            CourseProgress.course_id == course_id,
        )
    )
    completed = list(dict.fromkeys(item.strip() for item in payload.completed_lesson_ids if item.strip()))
    if progress is None:
        progress = CourseProgress(
            learner_id=learner.id,
            course_id=course_id,
            completed_lesson_ids=completed,
            last_lesson_id=payload.last_lesson_id,
        )
        db.add(progress)
    else:
        progress.completed_lesson_ids = completed
        progress.last_lesson_id = payload.last_lesson_id
    db.commit()
    db.refresh(progress)
    return ProgressResponse.model_validate(progress)


@router.get(
    "/learners/me/progress/{course_id}/vocabulary-schedule",
    response_model=VocabularyScheduleResponse,
)
def get_vocabulary_schedule(course_id: str, learner: CurrentLearner, db: Database) -> VocabularyScheduleResponse:
    if not course_id or len(course_id) > 100:
        raise HTTPException(status_code=422, detail="Invalid course identifier.")
    progress = db.scalar(
        select(CourseProgress).where(
            CourseProgress.learner_id == learner.id,
            CourseProgress.course_id == course_id,
        )
    )
    return VocabularyScheduleResponse(
        course_id=course_id,
        schedule=progress.vocabulary_schedule if progress else {},
        updated_at=progress.updated_at if progress else datetime.now(timezone.utc),
    )


@router.put(
    "/learners/me/progress/{course_id}/vocabulary-schedule",
    response_model=VocabularyScheduleResponse,
)
def save_vocabulary_schedule(
    course_id: str,
    payload: VocabularyScheduleRequest,
    learner: CurrentLearner,
    db: Database,
) -> VocabularyScheduleResponse:
    if not course_id or len(course_id) > 100:
        raise HTTPException(status_code=422, detail="Invalid course identifier.")
    progress = db.scalar(
        select(CourseProgress).where(
            CourseProgress.learner_id == learner.id,
            CourseProgress.course_id == course_id,
        )
    )
    incoming = {
        word: record.model_dump(by_alias=True)
        for word, record in payload.schedule.items()
    }
    if progress is None:
        progress = CourseProgress(
            learner_id=learner.id,
            course_id=course_id,
            completed_lesson_ids=[],
            last_lesson_id=None,
            vocabulary_schedule=incoming,
        )
        db.add(progress)
    else:
        merged = dict(progress.vocabulary_schedule or {})
        for word, record in incoming.items():
            previous = merged.get(word)
            if previous is None or int(record.get("updatedAt", 0)) >= int(previous.get("updatedAt", 0)):
                merged[word] = record
        progress.vocabulary_schedule = merged
    db.commit()
    db.refresh(progress)
    return VocabularyScheduleResponse(
        course_id=course_id,
        schedule=progress.vocabulary_schedule,
        updated_at=progress.updated_at,
    )


@router.post(
    "/learners/me/progress/{course_id}/attempts",
    response_model=AttemptResponse,
    status_code=status.HTTP_201_CREATED,
)
def save_attempt(course_id: str, payload: AttemptRequest, learner: CurrentLearner, db: Database) -> AttemptResponse:
    if not course_id or len(course_id) > 100:
        raise HTTPException(status_code=422, detail="Invalid course identifier.")
    lesson_id = payload.lesson_id.strip()
    if not lesson_id:
        raise HTTPException(status_code=422, detail="Lesson identifier cannot be empty.")
    if payload.correct_count > payload.question_count:
        raise HTTPException(status_code=422, detail="Correct answers cannot exceed the question count.")
    attempt = LessonAttempt(
        learner_id=learner.id,
        course_id=course_id,
        lesson_id=lesson_id,
        correct_count=payload.correct_count,
        question_count=payload.question_count,
    )
    db.add(attempt)
    db.commit()
    db.refresh(attempt)
    return AttemptResponse.model_validate(attempt)
