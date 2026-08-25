import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import api from "../services/api";

function Skills() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadSkills();
  }, []);

  const loadSkills = async () => {
    try {
      const response = await api.get("/skills/me");

      setSkills(response.data);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Unable to load skills."
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div>
        <Navbar />

        <main>
          <h1>Loading Skills...</h1>
        </main>
      </div>
    );
  }

  return (
    <div>
      <Navbar />

      <main>
        <h1>My Skills</h1>

        <p>
          Track your current skills and proficiency.
        </p>

        {error && <p>{error}</p>}

        {skills.length === 0 ? (
          <section>
            <h2>No skills added yet</h2>

            <p>
              Complete an assessment or add skills to
              start building your learner profile.
            </p>
          </section>
        ) : (
          <section>
            {skills.map((skill) => (
              <div key={skill.id}>
                <h3>
                  Skill ID: {skill.skill_id}
                </h3>

                <p>
                  Proficiency:{" "}
                  {skill.proficiency}%
                </p>

                <p>
                  Confidence:{" "}
                  {skill.confidence}%
                </p>

                <p>
                  Verified:{" "}
                  {skill.is_verified
                    ? "Yes"
                    : "No"}
                </p>

                <div>
                  <div
                    style={{
                      width: "100%",
                      height: "10px",
                      background: "#ddd",
                    }}
                  >
                    <div
                      style={{
                        width: `${skill.proficiency}%`,
                        height: "10px",
                        background: "#333",
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}

export default Skills;