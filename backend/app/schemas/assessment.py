from pydantic import BaseModel, Field


class AssessmentQuestionResponse(BaseModel):
    id: int
    question: str
    option_a: str
    option_b: str
    option_c: str
    option_d: str


class AssessmentStartRequest(BaseModel):
    skill_id: int
    number_of_questions: int = Field(
        default=5,
        ge=3,
        le=20,
    )


class AssessmentStartResponse(BaseModel):
    assessment_id: int
    skill_id: int
    questions: list[AssessmentQuestionResponse]


class AnswerItem(BaseModel):
    question_id: int
    answer: str = Field(
        min_length=1,
        max_length=1,
    )


class AssessmentSubmitRequest(BaseModel):
    answers: list[AnswerItem]


class AssessmentResultResponse(BaseModel):
    assessment_id: int
    skill_id: int
    score: int
    total_questions: int
    proficiency: int