from sqlalchemy.orm import Session

from app.models.learner_skill import LearnerSkill


def get_adaptive_level(
    db: Session,
    user_id: int,
    skill_id: int,
) -> str:

    learner_skill = (
        db.query(LearnerSkill)
        .filter(
            LearnerSkill.user_id == user_id,
            LearnerSkill.skill_id == skill_id,
        )
        .first()
    )

    if not learner_skill:
        return "Beginner"

    proficiency = learner_skill.proficiency

    if proficiency < 40:
        return "Beginner"

    if proficiency < 70:
        return "Intermediate"

    return "Advanced"


def get_adaptive_strategy(
    proficiency: int,
) -> dict:

    if proficiency < 40:

        return {
            "level": "Beginner",
            "strategy": "Build fundamentals first.",
            "recommended_type": "course",
        }

    if proficiency < 70:

        return {
            "level": "Intermediate",
            "strategy": "Strengthen concepts with practical projects.",
            "recommended_type": "course_and_project",
        }

    return {
        "level": "Advanced",
        "strategy": "Focus on advanced projects and real-world applications.",
        "recommended_type": "project",
    }