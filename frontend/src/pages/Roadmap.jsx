import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import api from "../services/api";

function Roadmap() {
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadRoadmap();
  }, []);

  const loadRoadmap = async () => {
    try {
      const response = await api.get("/roadmap/me");

      setRoadmap(response.data);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Unable to load your roadmap."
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
          <h1>Loading Roadmap...</h1>
        </main>
      </div>
    );
  }

  return (
    <div>
      <Navbar />

      <main>
        <h1>My Learning Roadmap</h1>

        {error && <p>{error}</p>}

        {!roadmap ? (
          <section>
            <h2>No Roadmap Found</h2>

            <p>
              Your personalized learning roadmap is not
              available yet.
            </p>
          </section>
        ) : (
          <>
            <section>
              <h2>{roadmap.title}</h2>

              <p>{roadmap.description}</p>

              <p>
                Goal: <strong>{roadmap.goal}</strong>
              </p>

              <p>
                Status:{" "}
                <strong>{roadmap.status}</strong>
              </p>
            </section>

            <section>
              <h2>Learning Milestones</h2>

              {roadmap.milestones?.length === 0 ? (
                <p>No milestones available.</p>
              ) : (
                roadmap.milestones?.map(
                  (milestone) => (
                    <div
                      key={milestone.id}
                    >
                      <h3>
                        {milestone.order_number}.{" "}
                        {milestone.title}
                      </h3>

                      <p>
                        Skill:{" "}
                        {milestone.skill_name}
                      </p>

                      <p>
                        Status:{" "}
                        {milestone.status}
                      </p>

                      <p>
                        Progress:{" "}
                        {milestone.progress_percentage}%
                      </p>

                      <div
                        style={{
                          width: "100%",
                          height: "10px",
                          background: "#ddd",
                        }}
                      >
                        <div
                          style={{
                            width: `${milestone.progress_percentage}%`,
                            height: "10px",
                            background: "#333",
                          }}
                        />
                      </div>
                    </div>
                  )
                )
              )}
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default Roadmap;