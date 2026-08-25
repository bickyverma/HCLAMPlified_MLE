import { useState } from "react";

import Navbar from "../components/Navbar";
import api from "../services/api";

function Chat() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const askQuestion = async (e) => {
    e.preventDefault();

    if (!question.trim()) {
      return;
    }

    const userQuestion = question.trim();

    setQuestion("");
    setError("");

    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        content: userQuestion,
      },
    ]);

    setLoading(true);

    try {
      const response = await api.post(
        "/chat/ask",
        {
          question: userQuestion,
        }
      );

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content:
            response.data.answer ||
            response.data.message ||
            "No response received.",
        },
      ]);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Unable to get an AI response."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />

      <main>
        <h1>PathFinder AI Assistant</h1>

        <p>
          Ask questions about programming,
          learning, careers, or your personalized
          learning path.
        </p>

        <section>
          {messages.length === 0 && (
            <div>
              <h3>Try asking:</h3>

              <p>
                "What should I learn next?"
              </p>

              <p>
                "Explain recursion in Java."
              </p>

              <p>
                "How can I become a Full Stack Developer?"
              </p>
            </div>
          )}

          {messages.map(
            (message, index) => (
              <div key={index}>
                <strong>
                  {message.role === "user"
                    ? "You"
                    : "PathFinder AI"}
                </strong>

                <p>
                  {message.content}
                </p>
              </div>
            )
          )}

          {loading && (
            <p>
              PathFinder AI is thinking...
            </p>
          )}

          {error && <p>{error}</p>}
        </section>

        <form onSubmit={askQuestion}>
          <input
            type="text"
            value={question}
            onChange={(e) =>
              setQuestion(e.target.value)
            }
            placeholder="Ask PathFinder anything..."
            disabled={loading}
          />

          <button
            type="submit"
            disabled={
              loading || !question.trim()
            }
          >
            {loading
              ? "Thinking..."
              : "Ask AI"}
          </button>
        </form>
      </main>
    </div>
  );
}

export default Chat;