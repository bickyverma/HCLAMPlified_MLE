from pydantic import BaseModel, Field


class ProgressUpdateRequest(BaseModel):
    resource_type: str
    resource_id: int

    progress_percentage: int = Field(
        ge=0,
        le=100,
    )

    time_spent_minutes: int = Field(
        default=0,
        ge=0,
    )


class ProgressResponse(BaseModel):
    id: int
    resource_type: str
    resource_id: int
    progress_percentage: int
    status: str
    time_spent_minutes: int

    class Config:
        from_attributes = True