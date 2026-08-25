from sqlalchemy.orm import Session

from app.models.course import Course
from app.models.project import Project


LEVEL_SCORE = {
    "Beginner": 3,
    "Intermediate": 2,
    "Advanced": 1,
}


def calculate_course_score(
    course: Course,
    target_skill: str,
) -> float:
    score = 0.0

    # Exact skill match
    if course.skill_name.lower() == target_skill.lower():
        score += 60

    # Level preference
    score += LEVEL_SCORE.get(
        course.level,
        1,
    ) * 5

    # Free resource bonus
    if course.is_free:
        score += 10

    # Shorter courses get a small preference
    if course.duration_hours:
        if course.duration_hours <= 20:
            score += 10
        elif course.duration_hours <= 40:
            score += 5

    return score


def calculate_project_score(
    project: Project,
    missing_skills: list[str],
) -> float:
    score = 0.0

    required_skills = {
        skill.strip().lower()
        for skill in project.required_skills.split(",")
    }

    missing = {
        skill.lower()
        for skill in missing_skills
    }

    matching_skills = required_skills.intersection(
        missing
    )

    score += len(matching_skills) * 20

    if project.difficulty == "Beginner":
        score += 10
    elif project.difficulty == "Intermediate":
        score += 7
    else:
        score += 3

    if project.estimated_hours:
        if project.estimated_hours <= 30:
            score += 5

    return score


def get_recommendations(
    db: Session,
    goal: str,
    missing_skills: list[str],
):
    courses = db.query(Course).all()
    projects = db.query(Project).all()

    course_results = []

    for skill in missing_skills:
        for course in courses:
            if (
                course.skill_name.lower()
                == skill.lower()
            ):
                score = calculate_course_score(
                    course,
                    skill,
                )

                course_results.append(
                    {
                        "id": course.id,
                        "title": course.title,
                        "description": course.description,
                        "skill": course.skill_name,
                        "level": course.level,
                        "duration_hours": course.duration_hours,
                        "resource_url": course.resource_url,
                        "is_free": course.is_free,
                        "score": score,
                    }
                )

    course_results.sort(
        key=lambda item: item["score"],
        reverse=True,
    )

    project_results = []

    for project in projects:
        score = calculate_project_score(
            project,
            missing_skills,
        )

        if score > 0:
            project_results.append(
                {
                    "id": project.id,
                    "title": project.title,
                    "description": project.description,
                    "domain": project.domain,
                    "difficulty": project.difficulty,
                    "required_skills": project.required_skills,
                    "estimated_hours": project.estimated_hours,
                    "score": score,
                }
            )

    project_results.sort(
        key=lambda item: item["score"],
        reverse=True,
    )

    return {
        "goal": goal,
        "missing_skills": missing_skills,
        "courses": course_results,
        "projects": project_results,
    }