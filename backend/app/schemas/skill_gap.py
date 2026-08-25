from pydantic import BaseModel


class SkillGapRequest(BaseModel):
    goal: str
    current_skills: list[str]


class SkillGapResponse(BaseModel):
    goal: str
    required_skills: list[str]
    current_skills: list[str]
    missing_skills: list[str]
    learning_order: list[str]