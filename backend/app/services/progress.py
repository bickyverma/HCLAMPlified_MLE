from sqlalchemy.orm import Session

from app.models.progress import LearningProgress


def get_progress_status(progress: int) -> str:

    if progress <= 0:
        return "not_started"

    if progress < 100:
        return "in_progress"

    return "completed"


def update_learning_progress(
    db: Session,
    user_id: int,
    resource_type: str,
    resource_id: int,
    progress_percentage: int,
    time_spent_minutes: int,
):
    progress = (
        db.query(LearningProgress)
        .filter(
            LearningProgress.user_id == user_id,
            LearningProgress.resource_type
            == resource_type,
            LearningProgress.resource_id
            == resource_id,
        )
        .first()
    )

    status = get_progress_status(
        progress_percentage
    )

    if progress:

        progress.progress_percentage = (
            progress_percentage
        )

        progress.status = status

        progress.time_spent_minutes += (
            time_spent_minutes
        )

    else:

        progress = LearningProgress(
            user_id=user_id,
            resource_type=resource_type,
            resource_id=resource_id,
            progress_percentage=progress_percentage,
            status=status,
            time_spent_minutes=time_spent_minutes,
        )

        db.add(progress)

    db.commit()
    db.refresh(progress)

    return progress


def get_user_progress(
    db: Session,
    user_id: int,
):
    return (
        db.query(LearningProgress)
        .filter(
            LearningProgress.user_id == user_id
        )
        .order_by(
            LearningProgress.last_activity.desc()
        )
        .all()
    )