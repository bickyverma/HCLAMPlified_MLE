from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.dependencies import get_current_user
from app.database.database import get_db
from app.models.user import User
from app.schemas.progress import (
    ProgressResponse,
    ProgressUpdateRequest,
)
from app.services.progress import (
    get_user_progress,
    update_learning_progress,
)


router = APIRouter(
    prefix="/progress",
    tags=["Learning Progress"],
)


@router.post(
    "/update",
    response_model=ProgressResponse,
)
def update_progress(
    data: ProgressUpdateRequest,
    current_user: User = Depends(
        get_current_user
    ),
    db: Session = Depends(get_db),
):
    return update_learning_progress(
        db=db,
        user_id=current_user.id,
        resource_type=data.resource_type,
        resource_id=data.resource_id,
        progress_percentage=data.progress_percentage,
        time_spent_minutes=data.time_spent_minutes,
    )


@router.get(
    "/me",
    response_model=list[ProgressResponse],
)
def my_progress(
    current_user: User = Depends(
        get_current_user
    ),
    db: Session = Depends(get_db),
):
    return get_user_progress(
        db=db,
        user_id=current_user.id,
    )