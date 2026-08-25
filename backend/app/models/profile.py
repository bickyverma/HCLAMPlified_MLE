from sqlalchemy import ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.database import Base


class LearnerProfile(Base):
    __tablename__ = "learner_profiles"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True,
    )

    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"),
        unique=True,
        nullable=False,
    )

    goal: Mapped[str | None] = mapped_column(
        String(255),
        nullable=True,
    )

    experience_level: Mapped[str | None] = mapped_column(
        String(50),
        nullable=True,
    )

    interests: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )

    completed_courses: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )

    available_hours_per_day: Mapped[int | None] = mapped_column(
        Integer,
        nullable=True,
    )

    target_timeline: Mapped[str | None] = mapped_column(
        String(100),
        nullable=True,
    )

    learning_style: Mapped[str | None] = mapped_column(
        String(100),
        nullable=True,
    )

    user: Mapped["User"] = relationship(
        "User",
        back_populates="profile",
    )