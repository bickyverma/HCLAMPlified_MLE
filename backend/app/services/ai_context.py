def build_learning_context(
    profile,
    skill_gap,
    recommendations,
):
    missing_skills = ", ".join(
        skill_gap.get("missing_skills", [])
    )

    learning_order = ", ".join(
        skill_gap.get("learning_order", [])
    )

    course_names = ", ".join(
        course["title"]
        for course in recommendations.get("courses", [])
    )

    project_names = ", ".join(
        project["title"]
        for project in recommendations.get("projects", [])
    )

    return f"""
LEARNER PROFILE

Goal:
{profile.goal}

Experience Level:
{profile.experience_level}

Interests:
{profile.interests}

Completed Courses:
{profile.completed_courses}

Available Hours Per Day:
{profile.available_hours_per_day}

Target Timeline:
{profile.target_timeline}

Learning Style:
{profile.learning_style}


SKILL ANALYSIS

Missing Skills:
{missing_skills}

Recommended Learning Order:
{learning_order}


RECOMMENDED COURSES

{course_names}


RECOMMENDED PROJECTS

{project_names}
"""





def generate_learning_advice(
    question: str,
    learning_context: str,
) -> str:

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        temperature=0.3,
        messages=[
            {
                "role": "system",
                "content": """
You are PathFinder, an AI-powered personalized
learning advisor.

Use the learner profile, skill gap analysis,
learning order, courses and projects provided
in the context.

Your response must:

1. Directly answer the learner's question.
2. Prioritize missing skills.
3. Respect prerequisite order.
4. Consider available daily study time.
5. Consider the learner's experience level.
6. Recommend practical projects when useful.
7. Do not invent courses, skills or learner progress.
8. Explain why a recommendation is suitable.
""",
            },
            {
                "role": "user",
                "content": f"""
Learner learning context:

{learning_context}

Question:

{question}
""",
            },
        ],
    )

    return response.choices[0].message.content