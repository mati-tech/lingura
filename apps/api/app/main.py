import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from app.learners import router as learner_router

app = FastAPI(title="Lingura API", version="0.2.0", description="Backend API for Lingura.")
origins = [x.strip() for x in os.getenv("FRONTEND_ORIGINS", "http://localhost:3000").split(",") if x.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type"],
)


class HealthResponse(BaseModel):
    status: str
    service: str
    version: str


class CourseLevel(BaseModel):
    id: str
    cefr: str
    title: str
    status: str


@app.get("/api/v1/health", response_model=HealthResponse, tags=["system"])
def health() -> HealthResponse:
    return HealthResponse(status="ok", service="lingura-api", version="0.2.0")


@app.get("/api/v1/courses/german/levels", response_model=list[CourseLevel], tags=["courses"])
def german_levels() -> list[CourseLevel]:
    values = [
        ("a0", "A0 / Pre-A1", "Absolute beginner", "in_progress"),
        ("a1", "A1", "Beginner", "planned"),
        ("a2", "A2", "Elementary", "planned"),
        ("b1", "B1", "Intermediate", "planned"),
        ("b2", "B2", "Upper intermediate", "planned"),
        ("c1", "C1", "Advanced", "planned"),
        ("c2", "C2", "Mastery", "planned"),
    ]
    return [CourseLevel(id=v[0], cefr=v[1], title=v[2], status=v[3]) for v in values]


app.include_router(learner_router)
