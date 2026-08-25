import json
from pathlib import Path

from app.database.database import SessionLocal
from app.models.skill import Skill
from app.models.course import Course
from app.models.project import Project
from app.models.prerequisite import SkillPrerequisite


DATA_DIR = Path(__file__).resolve().parent


def load_json(filename: str):
    file_path = DATA_DIR / filename

    with open(file_path, "r", encoding="utf-8") as file:
        return json.load(file)


def seed_skills(db):
    skills_data = load_json("skills.json")

    skill_map = {}

    for item in skills_data:
        existing_skill = (
            db.query(Skill)
            .filter(Skill.name == item["name"])
            .first()
        )

        if existing_skill:
            skill_map[item["name"]] = existing_skill.id
            continue

        skill = Skill(
            name=item["name"],
            domain=item["domain"],
            description=item.get("description"),
            level=item.get("level", "Beginner"),
        )

        db.add(skill)
        db.flush()

        skill_map[item["name"]] = skill.id

    return skill_map


def seed_courses(db):
    courses_data = load_json("courses.json")

    for item in courses_data:
        existing_course = (
            db.query(Course)
            .filter(Course.title == item["title"])
            .first()
        )

        if existing_course:
            continue

        course = Course(
            title=item["title"],
            description=item.get("description"),
            domain=item["domain"],
            skill_name=item["skill_name"],
            level=item.get("level", "Beginner"),
            duration_hours=item.get("duration_hours"),
            resource_url=item.get("resource_url"),
            is_free=item.get("is_free", True),
        )

        db.add(course)


def seed_projects(db):
    projects_data = load_json("projects.json")

    for item in projects_data:
        existing_project = (
            db.query(Project)
            .filter(Project.title == item["title"])
            .first()
        )

        if existing_project:
            continue

        project = Project(
            title=item["title"],
            description=item.get("description"),
            domain=item["domain"],
            difficulty=item.get("difficulty", "Beginner"),
            required_skills=item["required_skills"],
            estimated_hours=item.get("estimated_hours"),
        )

        db.add(project)


def seed_prerequisites(db, skill_map):
    prerequisites_data = load_json("prerequisites.json")

    for item in prerequisites_data:
        skill_id = skill_map.get(item["skill"])
        prerequisite_skill_id = skill_map.get(
            item["prerequisite"]
        )

        if not skill_id or not prerequisite_skill_id:
            continue

        existing_relation = (
            db.query(SkillPrerequisite)
            .filter(
                SkillPrerequisite.skill_id == skill_id,
                SkillPrerequisite.prerequisite_skill_id
                == prerequisite_skill_id,
            )
            .first()
        )

        if existing_relation:
            continue

        relation = SkillPrerequisite(
            skill_id=skill_id,
            prerequisite_skill_id=prerequisite_skill_id,
        )

        db.add(relation)


def seed_database():
    db = SessionLocal()

    try:
        skill_map = seed_skills(db)

        seed_courses(db)
        seed_projects(db)
        seed_prerequisites(
            db,
            skill_map,
        )

        db.commit()

        print("Knowledge base seeded successfully.")

    except Exception:
        db.rollback()
        raise

    finally:
        db.close()


if __name__ == "__main__":
    seed_database()