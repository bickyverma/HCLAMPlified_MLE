import json
from pathlib import Path

from sqlalchemy.orm import Session

from app.models.skill import Skill
from app.models.prerequisite import SkillPrerequisite


DATA_DIR = (
    Path(__file__).resolve().parent.parent / "data"
)


def load_career_paths():
    file_path = DATA_DIR / "career_paths.json"

    with open(
        file_path,
        "r",
        encoding="utf-8",
    ) as file:
        return json.load(file)


def get_required_skills(goal: str):
    career_paths = load_career_paths()

    normalized_goal = goal.strip().lower()

    for career, data in career_paths.items():
        if career.lower() == normalized_goal:
            return data["required_skills"]

    return []


def normalize_skills(skills: list[str]):
    return {
        skill.strip().lower()
        for skill in skills
        if skill and skill.strip()
    }


def find_skill_gaps(
    db: Session,
    goal: str,
    current_skills: list[str],
):
    required_skills = get_required_skills(goal)

    if not required_skills:
        return {
            "goal": goal,
            "required_skills": [],
            "current_skills": current_skills,
            "missing_skills": [],
            "learning_order": [],
        }

    current = normalize_skills(current_skills)

    missing = []

    for skill in required_skills:
        if skill.lower() not in current:
            missing.append(skill)

    learning_order = resolve_learning_order(
        db,
        missing,
    )

    return {
        "goal": goal,
        "required_skills": required_skills,
        "current_skills": current_skills,
        "missing_skills": missing,
        "learning_order": learning_order,
    }


def resolve_learning_order(
    db: Session,
    missing_skills: list[str],
):
    ordered = []
    visited = set()

    skill_lookup = {}

    skills = (
        db.query(Skill)
        .filter(Skill.name.in_(missing_skills))
        .all()
    )

    for skill in skills:
        skill_lookup[
            skill.name.lower()
        ] = skill

    def visit(skill_name: str):
        normalized = skill_name.lower()

        if normalized in visited:
            return

        visited.add(normalized)

        skill = skill_lookup.get(normalized)

        if skill is None:
            ordered.append(skill_name)
            return

        prerequisites = (
            db.query(SkillPrerequisite)
            .filter(
                SkillPrerequisite.skill_id
                == skill.id
            )
            .all()
        )

        for relation in prerequisites:
            prerequisite = (
                db.query(Skill)
                .filter(
                    Skill.id
                    == relation.prerequisite_skill_id
                )
                .first()
            )

            if prerequisite:
                if (
                    prerequisite.name.lower()
                    in {
                        item.lower()
                        for item in missing_skills
                    }
                ):
                    visit(prerequisite.name)

        ordered.append(skill.name)

    for skill in missing_skills:
        visit(skill)

    return ordered