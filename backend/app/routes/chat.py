from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.dependencies import get_current_user
from app.database.database import get_db
from app.models.profile import LearnerProfile
from app.models.user import User
from app.schemas.chat import ChatRequest, ChatResponse
from app.services.ai_service import ask_ai


router = APIRouter(
    prefix="/chat",
    tags=["AI Assistant"],
)


@router.post(
    "/ask",
    response_model=ChatResponse,
)
def ask_question(
    data: ChatRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    profile = (
        db.query(LearnerProfile)
        .filter(
            LearnerProfile.user_id
            == current_user.id
        )
        .first()
    )

    learner_context = None

    if profile:
        learner_context = f"""
Goal: {profile.goal}
Experience Level: {profile.experience_level}
Interests: {profile.interests}
Completed Courses: {profile.completed_courses}
Available Hours Per Day: {profile.available_hours_per_day}
Target Timeline: {profile.target_timeline}
Learning Style: {profile.learning_style}
"""

    answer = ask_ai(
        question=data.question,
        learner_context=learner_context,
    )

    mode = (
        "personalized"
        if learner_context
        else "general"
    )

    return {
        "answer": answer,
        "mode": mode,
    }