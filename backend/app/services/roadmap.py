from sqlalchemy.orm import Session

from app.models.roadmap import (
    LearningRoadmap,
    RoadmapMilestone,
)
from app.services.recommendation import get_recommendations
from app.services.skill_gap import find_skill_gaps


def generate_roadmap(
    db: Session,
    user_id: int,
    goal: str,
    current_skills: list[str],
):
    skill_gap = find_skill_gaps(
        db=db,
        goal=goal,
        current_skills=current_skills,
    )

    learning_order = skill_gap[
        "learning_order"
    ]

    roadmap = LearningRoadmap(
        user_id=user_id,
        title=f"{goal} Learning Roadmap",
        goal=goal,
        description=(
            f"Personalized roadmap for becoming "
            f"a {goal}."
        ),
        status="active",
    )

    db.add(roadmap)
    db.flush()

    for index, skill in enumerate(
        learning_order,
        start=1,
    ):
        milestone = RoadmapMilestone(
            roadmap_id=roadmap.id,
            title=f"Learn {skill}",
            description=(
                f"Build proficiency in {skill} "
                f"before moving to the next stage."
            ),
            skill_name=skill,
            order_number=index,
            progress_percentage=0,
            status="not_started",
        )

        db.add(milestone)

    db.commit()
    db.refresh(roadmap)

    return roadmap


def get_user_roadmap(
    db: Session,
    user_id: int,
):
    roadmap = (
        db.query(LearningRoadmap)
        .filter(
            LearningRoadmap.user_id == user_id,
            LearningRoadmap.status == "active",
        )
        .order_by(
            LearningRoadmap.created_at.desc()
        )
        .first()
    )

    if not roadmap:
        return None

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

    return roadmap, milestones