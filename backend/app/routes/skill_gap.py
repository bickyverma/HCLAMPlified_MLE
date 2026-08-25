from fastapi import APIRouter, Depends

from app.core.dependencies import get_current_user
from app.database.database import get_db
from app.models.user import User
from app.schemas.skill_gap import (
    SkillGapRequest,
    SkillGapResponse,
)
from app.services.skill_gap import find_skill_gaps


router = APIRouter(
    prefix="/skill-gap",
    tags=["Skill Gap Analysis"],
)


@router.post(
    "/analyze",
    response_model=SkillGapResponse,
)
def analyze_skill_gap(
    data: SkillGapRequest,
    current_user: User = Depends(
        get_current_user
    ),
    db=Depends(get_db),
):
    return find_skill_gaps(
        db=db,
        goal=data.goal,
        current_skills=data.current_skills,
    )