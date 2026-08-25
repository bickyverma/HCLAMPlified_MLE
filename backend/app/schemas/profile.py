from pydantic import BaseModel, Field


class ProfileResponse(BaseModel):
    id: int
    user_id: int

    goal: str | None = None
    experience_level: str | None = None
    interests: str | None = None
    completed_courses: str | None = None
    available_hours_per_day: int | None = None
    target_timeline: str | None = None
    learning_style: str | None = None

    class Config:
        from_attributes = True


class ProfileUpdateRequest(BaseModel):
    goal: str | None = Field(
        default=None,
        max_length=255,
    )

    experience_level: str | None = Field(
        default=None,
        max_length=50,
    )

    interests: str | None = None

    completed_courses: str | None = None

    available_hours_per_day: int | None = Field(
        default=None,
        ge=1,
        le=24,
    )

    target_timeline: str | None = Field(
        default=None,
        max_length=100,
    )

    learning_style: str | None = Field(
        default=None,
        max_length=100,
    )