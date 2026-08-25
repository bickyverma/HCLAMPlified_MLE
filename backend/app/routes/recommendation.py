from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
)

from sqlalchemy.orm import Session

from app.core.dependencies import get_current_user
from app.database.database import get_db

from app.models.user import User
from app.models.profile import LearnerProfile

from app.schemas.recommendation import (
    RecommendationResponse,
    PersonalizedRecommendationRequest,
    PersonalizedRecommendationResponse,
)

from app.services.recommendation import (
    get_recommendations,
)

from app.services.skill_gap import (
    find_skill_gaps,
)

from app.services.ai_context import (
    build_learning_context,
)

from app.services.ai_service import (
    generate_learning_advice,
)


router = APIRouter(
    prefix="/recommendations",
    tags=["Recommendations"],
)


@router.post(
    "/generate",
    response_model=RecommendationResponse,
)
def generate_recommendations(
    goal: str,
    current_skills: list[str],
    current_user: User = Depends(
        get_current_user
    ),
    db: Session = Depends(get_db),
):

    skill_gap = find_skill_gaps(
        db=db,
        goal=goal,
        current_skills=current_skills,
    )

    return get_recommendations(
        db=db,
        goal=goal,
        missing_skills=skill_gap[
            "missing_skills"
        ],
    )


@router.post(
    "/personalized",
    response_model=PersonalizedRecommendationResponse,
)
def personalized_recommendation(
    data: PersonalizedRecommendationRequest,
    current_user: User = Depends(
        get_current_user
    ),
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

    if profile is None:
        raise HTTPException(
            status_code=404,
            detail="Learner profile not found",
        )

    current_skills = []

    if profile.completed_courses:

        current_skills = [
            skill.strip()
            for skill in profile.completed_courses.split(",")
            if skill.strip()
        ]

    goal = profile.goal or ""

    skill_gap = find_skill_gaps(
        db=db,
        goal=goal,
        current_skills=current_skills,
    )

    recommendations = get_recommendations(
        db=db,
        goal=goal,
        missing_skills=skill_gap[
            "missing_skills"
        ],
    )

    learning_context = build_learning_context(
        profile=profile,
        skill_gap=skill_gap,
        recommendations=recommendations,
    )

    answer = generate_learning_advice(
        question=data.question,
        learning_context=learning_context,
    )

    return {
        "answer": answer,
        "goal": goal,
        "missing_skills": skill_gap[
            "missing_skills"
        ],
        "learning_order": skill_gap[
            "learning_order"
        ],
    }