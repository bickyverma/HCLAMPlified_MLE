import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import api from "../services/api";

function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [progress, setProgress] = useState([]);
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const [profileResponse, progressResponse, roadmapResponse] =
        await Promise.allSettled([
          api.get("/profile/me"),
          api.get("/progress/me"),
          api.get("/roadmap/me"),
        ]);

      if (profileResponse.status === "fulfilled") {
        setProfile(profileResponse.value.data);
      }

      if (progressResponse.status === "fulfilled") {
        setProgress(progressResponse.value.data);
      }

      if (roadmapResponse.status === "fulfilled") {
        setRoadmap(roadmapResponse.value.data);
      }
    } catch (error) {
      console.error("Dashboard loading error:", error);
    } finally {
      setLoading(false);
    }
  };

  const completedResources = progress.filter(
    (item) => item.status === "completed"
  ).length;

  const averageProgress =
    progress.length > 0
      ? Math.round(
          progress.reduce(
            (total, item) =>
              total + item.progress_percentage,
            0
          ) / progress.length
        )
      : 0;

  if (loading) {
    return (
      <div>
        <Navbar />
        <main>
          <h1>Loading Dashboard...</h1>
        </main>
      </div>
    );
  }

  return (
    <div>
      <Navbar />

      <main>
        <section>
          <h1>
            Welcome back
            {profile?.name
              ? `, ${profile.name}`
              : ""}
            !
          </h1>

          <p>
            Continue your personalized learning journey
            with PathFinder.
          </p>
        </section>

        <section>
          <h2>Learning Overview</h2>

          <div>
            <h3>Current Goal</h3>

            <p>
              {profile?.goal ||
                "No learning goal set yet"}
            </p>

            <Link to="/profile">
              Update Profile →
            </Link>
          </div>

          <div>
            <h3>Overall Progress</h3>

            <p>{averageProgress}%</p>

            <Link to="/progress">
              View Progress →
            </Link>
          </div>

          <div>
            <h3>Completed Resources</h3>

            <p>{completedResources}</p>

            <Link to="/progress">
              View Learning Activity →
            </Link>
          </div>
        </section>

        <section>
          <h2>Your Learning Roadmap</h2>

          {roadmap ? (
            <div>
              <h3>{roadmap.title}</h3>

              <p>{roadmap.description}</p>

              <p>
                Milestones:{" "}
                {roadmap.milestones?.length || 0}
              </p>

              <Link to="/roadmap">
                View Full Roadmap →
              </Link>
            </div>
          ) : (
            <div>
              <h3>No roadmap yet</h3>

              <p>
                Generate your personalized learning
                roadmap to get started.
              </p>

              <Link to="/roadmap">
                Create Roadmap →
              </Link>
            </div>
          )}
        </section>

        <section>
          <h2>Recommended Actions</h2>

          <div>
            <h3>Skill Assessment</h3>

            <p>
              Assess your knowledge and improve your
              personalized recommendations.
            </p>

            <Link to="/assessment">
              Take Assessment →
            </Link>
          </div>

          <div>
            <h3>AI Learning Assistant</h3>

            <p>
              Ask PathFinder for personalized learning
              guidance.
            </p>

            <Link to="/chat">
              Ask PathFinder AI →
            </Link>
          </div>
        </section>

        {roadmap?.milestones?.length > 0 && (
          <section>
            <h2>Next Milestone</h2>

            {roadmap.milestones
              .filter(
                (milestone) =>
                  milestone.status !== "completed"
              )
              .slice(0, 1)
              .map((milestone) => (
                <div key={milestone.id}>
                  <h3>{milestone.title}</h3>

                  <p>
                    Skill: {milestone.skill_name}
                  </p>

                  <p>
                    Progress:{" "}
                    {milestone.progress_percentage}%
                  </p>

                  <Link to="/roadmap">
                    Continue Learning →
                  </Link>
                </div>
              ))}
          </section>
        )}
      </main>
    </div>
  );
}

export default Dashboard;