import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import api from "../services/api";

function Progress() {
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    try {
      const response = await api.get(
        "/progress/me"
      );

      setProgress(response.data);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Unable to load progress."
      );
    } finally {
      setLoading(false);
    }
  };

  const averageProgress =
    progress.length > 0
      ? Math.round(
          progress.reduce(
            (total, item) =>
              total +
              item.progress_percentage,
            0
          ) / progress.length
        )
      : 0;

  const completedCount = progress.filter(
    (item) =>
      item.status === "completed"
  ).length;

  if (loading) {
    return (
      <div>
        <Navbar />

        <main>
          <h1>Loading Progress...</h1>
        </main>
      </div>
    );
  }

  return (
    <div>
      <Navbar />

      <main>
        <h1>Learning Progress</h1>

        <p>
          Track your learning activity and
          achievements.
        </p>

        {error && <p>{error}</p>}

        <section>
          <h2>Progress Overview</h2>

          <div>
            <h3>Overall Progress</h3>

            <p>{averageProgress}%</p>
          </div>

          <div>
            <h3>Completed</h3>

            <p>{completedCount}</p>
          </div>

          <div>
            <h3>Total Resources</h3>

            <p>{progress.length}</p>
          </div>
        </section>

        <section>
          <h2>Learning Activity</h2>

          {progress.length === 0 ? (
            <p>
              No learning activity recorded yet.
            </p>
          ) : (
            progress.map((item) => (
              <div key={item.id}>
                <h3>
                  {item.resource_type}
                </h3>

                <p>
                  Resource ID:{" "}
                  {item.resource_id}
                </p>

                <p>
                  Progress:{" "}
                  {item.progress_percentage}%
                </p>

                <p>
                  Status: {item.status}
                </p>

                <p>
                  Time spent:{" "}
                  {item.time_spent_minutes} minutes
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
                      width: `${item.progress_percentage}%`,
                      height: "10px",
                      background: "#333",
                    }}
                  />
                </div>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default Progress;