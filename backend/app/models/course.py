from sqlalchemy import Boolean, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.database.database import Base


class Course(Base):
    __tablename__ = "courses"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True,
    )

    title: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )

    description: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )

    domain: Mapped[str] = mapped_column(
        String(100),
        nullable=False,
    )

    skill_name: Mapped[str] = mapped_column(
        String(100),
        nullable=False,
    )

    level: Mapped[str] = mapped_column(
        String(50),
        default="Beginner",
        nullable=False,
    )

    duration_hours: Mapped[int | None] = mapped_column(
        Integer,
        nullable=True,
    )

    resource_url: Mapped[str | None] = mapped_column(
        String(500),
        nullable=True,
    )

    is_free: Mapped[bool] = mapped_column(
        Boolean,
        default=True,
        nullable=False,
    )