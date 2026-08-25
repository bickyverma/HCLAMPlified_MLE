from openai import OpenAI

from app.core.config import settings


client = OpenAI(
    api_key=settings.openai_api_key,
)


SYSTEM_PROMPT = """
You are PathFinder, an AI-powered personalized learning assistant.

Your responsibilities:

1. Answer general educational and programming questions clearly.
2. Help learners understand concepts step by step.
3. Give personalized learning advice when learner information is provided.
4. Never invent learner progress, skills, courses, or achievements.
5. Recommend learning resources only when they are relevant.
6. Prefer practical examples and projects.
7. Explain why a recommendation is suitable for the learner.
8. Consider the learner's goal, current skills, skill gaps,
   and learning order when personalized information is provided.
9. If the question is outside educational or career-learning topics,
   politely explain that PathFinder focuses on learning and career guidance.
"""


def ask_ai(
    question: str,
    learner_context: str | None = None,
) -> str:

    context = ""

    if learner_context:
        context = f"""
Learner information:

{learner_context}

Use this information only when relevant.
Do not assume information that is not provided.
"""

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        temperature=0.3,
        messages=[
            {
                "role": "system",
                "content": SYSTEM_PROMPT,
            },
            {
                "role": "user",
                "content": f"""
{context}

Learner question:

{question}
""",
            },
        ],
    )

    return response.choices[0].message.content


def generate_learning_advice(
    question: str,
    learning_context: str,
) -> str:

    return ask_ai(
        question=question,
        learner_context=learning_context,
    )