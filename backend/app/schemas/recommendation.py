from pydantic import BaseModel, Field


class CourseRecommendation(BaseModel):
    id: int
    title: str
    description: str | None = None
    skill: str
    level: str
    duration_hours: int | None = None
    resource_url: str | None = None
    is_free: bool
    score: float


class ProjectRecommendation(BaseModel):
    id: int
    title: str
    description: str | None = None
    domain: str
    difficulty: str
    required_skills: str
    estimated_hours: int | None = None
    score: float


class RecommendationResponse(BaseModel):
    goal: str
    missing_skills: list[str]
    courses: list[CourseRecommendation]
    projects: list[ProjectRecommendation]


class PersonalizedRecommendationRequest(BaseModel):
    question: str = Field(
        min_length=1,
        max_length=2000,
    )


class PersonalizedRecommendationResponse(BaseModel):
    answer: str
    goal: str
    missing_skills: list[str]
    learning_order: list[str]