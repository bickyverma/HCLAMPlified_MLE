from fastapi import FastAPI
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware

from app.database.database import init_db

from app.routes.auth import router as auth_router
from app.routes.profile import router as profile_router

from app.routes.skill_gap import (
    router as skill_gap_router
)

from app.routes.recommendation import (
    router as recommendation_router
)
from app.routes.roadmap import (
    router as roadmap_router
)

from app.routes.chat import router as chat_router

from app.routes.learner_skill import (
    router as learner_skill_router
)

from app.routes.assessment import (
    router as assessment_router
)

from app.routes.progress import (
    router as progress_router
)


app = FastAPI(
    title="PathFinder API",
    description="AI-Powered Personalized Learning Path Recommender",
    version="1.0.0",
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

init_db()

app.include_router(auth_router)
app.include_router(profile_router)
app.include_router(skill_gap_router)
app.include_router(recommendation_router)
app.include_router(chat_router)
app.include_router(learner_skill_router)
app.include_router(assessment_router)
app.include_router(progress_router)
app.include_router(roadmap_router)


@app.get("/")
def root():
    return {
        "message": "Welcome to PathFinder API",
        "status": "running",
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "PathFinder Backend",
    }