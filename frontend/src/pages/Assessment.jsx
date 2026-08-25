import { useState } from "react";

import Navbar from "../components/Navbar";
import api from "../services/api";

function Assessment() {
  const [skillId, setSkillId] = useState(1);
  const [numberOfQuestions, setNumberOfQuestions] =
    useState(5);

  const [assessment, setAssessment] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const startAssessment = async () => {
    setLoading(true);
    setError("");
    setResult(null);
    setAnswers({});

    try {
      const response = await api.post(
        "/assessments/start",
        {
          skill_id: Number(skillId),
          number_of_questions:
            Number(numberOfQuestions),
        }
      );

      setAssessment(response.data);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Unable to start assessment."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (
    questionId,
    answer
  ) => {
    setAnswers((previous) => ({
      ...previous,
      [questionId]: answer,
    }));
  };

  const submitAssessment = async () => {
    if (!assessment) {
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const formattedAnswers =
        Object.entries(answers).map(
          ([questionId, answer]) => ({
            question_id: Number(questionId),
            answer,
          })
        );

      const response = await api.post(
        `/assessments/${assessment.assessment_id}/submit`,
        {
          answers: formattedAnswers,
        }
      );

      setResult(response.data);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Unable to submit assessment."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <Navbar />

      <main>
        <h1>Skill Assessment</h1>

        <p>
          Assess your current knowledge and improve
          your personalized learning path.
        </p>

        {error && <p>{error}</p>}

        {!assessment && !result && (
          <section>
            <h2>Start Assessment</h2>

            <div>
              <label>Skill ID</label>

              <input
                type="number"
                min="1"
                value={skillId}
                onChange={(e) =>
                  setSkillId(e.target.value)
                }
              />
            </div>

            <div>
              <label>
                Number of Questions
              </label>

              <select
                value={numberOfQuestions}
                onChange={(e) =>
                  setNumberOfQuestions(
                    e.target.value
                  )
                }
              >
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="15">15</option>
              </select>
            </div>

            <button
              onClick={startAssessment}
              disabled={loading}
            >
              {loading
                ? "Starting..."
                : "Start Assessment"}
            </button>
          </section>
        )}

        {assessment && !result && (
          <section>
            <h2>
              Assessment Questions
            </h2>

            {assessment.questions?.map(
              (question, index) => (
                <div key={question.id}>
                  <h3>
                    {index + 1}.{" "}
                    {question.question}
                  </h3>

                  {question.options?.map(
                    (option) => (
                      <label
                        key={option}
                        style={{
                          display: "block",
                        }}
                      >
                        <input
                          type="radio"
                          name={`question-${question.id}`}
                          value={option}
                          checked={
                            answers[
                              question.id
                            ] === option
                          }
                          onChange={() =>
                            handleAnswer(
                              question.id,
                              option
                            )
                          }
                        />

                        {" "}

                        {option}
                      </label>
                    )
                  )}
                </div>
              )
            )}

            <button
              onClick={submitAssessment}
              disabled={submitting}
            >
              {submitting
                ? "Submitting..."
                : "Submit Assessment"}
            </button>
          </section>
        )}

        {result && (
          <section>
            <h2>
              Assessment Complete
            </h2>

            <h3>
              Score: {result.score}
            </h3>

            <p>
              Total Questions:{" "}
              {result.total_questions}
            </p>

            <p>
              Proficiency:{" "}
              {result.proficiency}%
            </p>
          </section>
        )}
      </main>
    </div>
  );
}

export default Assessment;