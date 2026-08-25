from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.dependencies import get_current_user
from app.database.database import get_db
from app.models.profile import LearnerProfile
from app.models.user import User
from app.schemas.roadmap import RoadmapResponse
from app.services.roadmap import (
    generate_roadmap,
    get_user_roadmap,
)
from app.models.roadmap import RoadmapMilestone


router = APIRouter(
    prefix="/roadmap",
    tags=["Learning Roadmap"],
)


@router.post(
    "/generate",
    response_model=RoadmapResponse,
)
def create_roadmap(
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

    if not profile:
        raise HTTPException(
            status_code=404,
            detail="Learner profile not found",
        )

    goal = profile.goal or ""

    if not goal:
        raise HTTPException(
            status_code=400,
            detail="Learning goal is required",
        )

    current_skills = []

    if profile.completed_courses:
        current_skills = [
            skill.strip()
            for skill in profile.completed_courses.split(",")
            if skill.strip()
        ]

    roadmap = generate_roadmap(
        db=db,
        user_id=current_user.id,
        goal=goal,
        current_skills=current_skills,
    )

    milestones = (
        db.query(RoadmapMilestone)
        .filter(
            RoadmapMilestone.roadmap_id
            == roadmap.id
        )
        .order_by(
            RoadmapMilestone.order_number
        )
        .all()
    )

    return {
        "id": roadmap.id,
        "title": roadmap.title,
        "goal": roadmap.goal,
        "description": roadmap.description,
        "status": roadmap.status,
        "milestones": milestones,
    }


@router.get(
    "/me",
    response_model=RoadmapResponse,
)
def get_my_roadmap(
    current_user: User = Depends(
        get_current_user
    ),
    db: Session = Depends(get_db),
):
    result = get_user_roadmap(
        db=db,
        user_id=current_user.id,
    )

    if not result:
        raise HTTPException(
            status_code=404,
            detail="No active roadmap found",
        )

    roadmap, milestones = result

    return {
        "id": roadmap.id,
        "title": roadmap.title,
        "goal": roadmap.goal,
        "description": roadmap.description,
        "status": roadmap.status,
        "milestones": milestones,
    }