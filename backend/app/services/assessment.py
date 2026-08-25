import json
from pathlib import Path

from sqlalchemy.orm import Session

from app.models.assessment import (
    Assessment,
    AssessmentQuestion,

)
from app.models.learner_skill import LearnerSkill

from app.models.skill import Skill


DATA_DIR = (
    Path(__file__).resolve().parent.parent / "data"
)


def load_questions():
    file_path = DATA_DIR / "assessment_questions.json"

    with open(
        file_path,
        "r",
        encoding="utf-8",
    ) as file:
        return json.load(file)


def seed_assessment_questions(db: Session):
    questions = load_questions()

    for item in questions:
        skill = (
            db.query(Skill)
            .filter(Skill.name == item["skill"])
            .first()
        )

        if not skill:
            continue

        existing = (
            db.query(AssessmentQuestion)
            .filter(
                AssessmentQuestion.question
                == item["question"]
            )
            .first()
        )

        if existing:
            continue

        question = AssessmentQuestion(
            skill_id=skill.id,
            question=item["question"],
            option_a=item["option_a"],
            option_b=item["option_b"],
            option_c=item["option_c"],
            option_d=item["option_d"],
            correct_answer=item["correct_answer"],
        )

        db.add(question)

    db.commit()


def calculate_score(
    questions,
    answers,
):
    answer_map = {
        answer.question_id: answer.answer.upper()
        for answer in answers
    }

    correct = 0

    for question in questions:
        user_answer = answer_map.get(question.id)

        if (
            user_answer
            == question.correct_answer.upper()
        ):
            correct += 1

    total = len(questions)

    score = (
        round((correct / total) * 100)
        if total
        else 0
    )

    return score


def update_proficiency(
    db: Session,
    user_id: int,
    skill_id: int,
    score: int,
):
    learner_skill = (
        db.query(LearnerSkill)
        .filter(
            LearnerSkill.user_id == user_id,
            LearnerSkill.skill_id == skill_id,
        )
        .first()
    )

    if learner_skill:
        learner_skill.proficiency = score
        learner_skill.is_verified = True

    else:
        learner_skill = LearnerSkill(
            user_id=user_id,
            skill_id=skill_id,
            proficiency=score,
            confidence=score,
            is_verified=True,
        )

        db.add(learner_skill)

    return learner_skill