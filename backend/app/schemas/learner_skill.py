from pydantic import BaseModel, Field


class LearnerSkillCreate(BaseModel):
    skill_id: int

    proficiency: int = Field(
        default=0,
        ge=0,
        le=100,
    )

    confidence: int = Field(
        default=0,
        ge=0,
        le=100,
    )


class LearnerSkillResponse(BaseModel):
    id: int
    skill_id: int
    proficiency: int
    confidence: int
    is_verified: bool

    class Config:
        from_attributes = True