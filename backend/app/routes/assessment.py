from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.dependencies import get_current_user
from app.database.database import get_db
from app.models.user import User
from app.models.assessment import (
    Assessment,
    AssessmentQuestion,
)
from app.schemas.assessment import (
    AssessmentStartRequest,
    AssessmentStartResponse,
    AssessmentSubmitRequest,
    AssessmentResultResponse,
)
from app.services.assessment import (
    calculate_score,
    seed_assessment_questions,
    update_proficiency,
)


router = APIRouter(
    prefix="/assessments",
    tags=["Assessments"],
)


@router.post(
    "/start",
    response_model=AssessmentStartResponse,
)
def start_assessment(
    data: AssessmentStartRequest,
    current_user: User = Depends(
        get_current_user
    ),
    db: Session = Depends(get_db),
):
    seed_assessment_questions(db)

    questions = (
        db.query(AssessmentQuestion)
        .filter(
            AssessmentQuestion.skill_id
            == data.skill_id
        )
        .limit(data.number_of_questions)
        .all()
    )

    if not questions:
        raise HTTPException(
            status_code=404,
            detail="No assessment questions found",
        )

    assessment = Assessment(
        user_id=current_user.id,
        skill_id=data.skill_id,
        score=0,
        total_questions=len(questions),
    )

    db.add(assessment)
    db.commit()
    db.refresh(assessment)

    return {
        "assessment_id": assessment.id,
        "skill_id": data.skill_id,
        "questions": questions,
    }


@router.post(
    "/{assessment_id}/submit",
    response_model=AssessmentResultResponse,
)
def submit_assessment(
    assessment_id: int,
    data: AssessmentSubmitRequest,
    current_user: User = Depends(
        get_current_user
    ),
    db: Session = Depends(get_db),
):
    assessment = (
        db.query(Assessment)
        .filter(
            Assessment.id == assessment_id,
            Assessment.user_id == current_user.id,
        )
        .first()
    )

    if not assessment:
        raise HTTPException(
            status_code=404,
            detail="Assessment not found",
        )

    questions = (
        db.query(AssessmentQuestion)
        .filter(
            AssessmentQuestion.skill_id
            == assessment.skill_id
        )
        .limit(assessment.total_questions)
        .all()
    )

    score = calculate_score(
        questions,
        data.answers,
    )

    assessment.score = score

    update_proficiency(
        db=db,
        user_id=current_user.id,
        skill_id=assessment.skill_id,
        score=score,
    )

    db.commit()

    return {
        "assessment_id": assessment.id,
        "skill_id": assessment.skill_id,
        "score": score,
        "total_questions": assessment.total_questions,
        "proficiency": score,
    }