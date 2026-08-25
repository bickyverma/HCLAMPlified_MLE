from pydantic import BaseModel


class MilestoneResponse(BaseModel):
    id: int
    title: str
    description: str | None = None
    skill_name: str
    order_number: int
    progress_percentage: int
    status: str

    class Config:
        from_attributes = True


class RoadmapResponse(BaseModel):
    id: int
    title: str
    goal: str
    description: str | None = None
    status: str
    milestones: list[MilestoneResponse] = []