from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.dependencies import get_current_user
from app.database.database import get_db
from app.models.learner_skill import LearnerSkill
from app.models.user import User
from app.schemas.learner_skill import (
    LearnerSkillCreate,
    LearnerSkillResponse,
)


router = APIRouter(
    prefix="/skills",
    tags=["Learner Skills"],
)


@router.post(
    "/",
    response_model=LearnerSkillResponse,
)
def add_skill(
    data: LearnerSkillCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    existing = (
        db.query(LearnerSkill)
        .filter(
            LearnerSkill.user_id == current_user.id,
            LearnerSkill.skill_id == data.skill_id,
        )
        .first()
    )

    if existing:
        raise HTTPException(
            status_code=400,
            detail="Skill already added",
        )

    learner_skill = LearnerSkill(
        user_id=current_user.id,
        skill_id=data.skill_id,
        proficiency=data.proficiency,
        confidence=data.confidence,
    )

    db.add(learner_skill)
    db.commit()
    db.refresh(learner_skill)

    return learner_skill


@router.get(
    "/me",
    response_model=list[LearnerSkillResponse],
)
def get_my_skills(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return (
        db.query(LearnerSkill)
        .filter(
            LearnerSkill.user_id == current_user.id
        )
        .all()
    )