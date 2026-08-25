from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

from app.core.config import settings


engine = create_engine(
    settings.database_url,
    connect_args={
        "check_same_thread": False
    },
)


SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
)


Base = declarative_base()


def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()


def init_db():

    from app.models.user import User
    from app.models.profile import LearnerProfile
    from app.models.skill import Skill
    from app.models.course import Course
    from app.models.project import Project
    from app.models.prerequisite import SkillPrerequisite
    from app.models.learner_skill import LearnerSkill

    from app.models.assessment import (
        Assessment,
        AssessmentQuestion,
    )

    from app.models.progress import LearningProgress

    from app.models.roadmap import (
        LearningRoadmap,
        RoadmapMilestone,
    )

    Base.metadata.create_all(
        bind=engine
    )