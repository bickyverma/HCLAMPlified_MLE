import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";

function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    goal: "",
    experience_level: "",
    interests: "",
    completed_courses: "",
    available_hours_per_day: 0,
    target_timeline: "",
    learning_style: "",
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const response = await api.get("/profile/me");

      setProfile(response.data);

      setForm({
        goal: response.data.goal || "",
        experience_level:
          response.data.experience_level || "",
        interests: response.data.interests || "",
        completed_courses:
          response.data.completed_courses || "",
        available_hours_per_day:
          response.data.available_hours_per_day || 0,
        target_timeline:
          response.data.target_timeline || "",
        learning_style:
          response.data.learning_style || "",
      });
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Unable to load profile."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]:
        name === "available_hours_per_day"
          ? Number(value)
          : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setMessage("");
    setError("");

    try {
      const response = await api.put(
        "/profile/me",
        form
      );

      setProfile(response.data);
      setMessage("Profile updated successfully.");
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Unable to update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div>
        <Navbar />
        <main>
          <h1>Loading Profile...</h1>
        </main>
      </div>
    );
  }

  return (
    <div>
      <Navbar />

      <main>
        <h1>Learner Profile</h1>

        <p>
          Tell PathFinder about your goals and learning
          preferences.
        </p>

        {message && <p>{message}</p>}
        {error && <p>{error}</p>}

        <form onSubmit={handleSubmit}>
          <div>
            <label>Learning Goal</label>

            <input
              type="text"
              name="goal"
              value={form.goal}
              onChange={handleChange}
              placeholder="Full Stack Developer"
              required
            />
          </div>

          <div>
            <label>Experience Level</label>

            <select
              name="experience_level"
              value={form.experience_level}
              onChange={handleChange}
            >
              <option value="">
                Select level
              </option>

              <option value="Beginner">
                Beginner
              </option>

              <option value="Intermediate">
                Intermediate
              </option>

              <option value="Advanced">
                Advanced
              </option>
            </select>
          </div>

          <div>
            <label>Interests</label>

            <input
              type="text"
              name="interests"
              value={form.interests}
              onChange={handleChange}
              placeholder="Web Development, AI"
            />
          </div>

          <div>
            <label>Completed Courses</label>

            <input
              type="text"
              name="completed_courses"
              value={form.completed_courses}
              onChange={handleChange}
              placeholder="HTML, CSS, Java"
            />
          </div>

          <div>
            <label>
              Available Hours Per Day
            </label>

            <input
              type="number"
              name="available_hours_per_day"
              min="0"
              max="24"
              value={
                form.available_hours_per_day
              }
              onChange={handleChange}
            />
          </div>

          <div>
            <label>Target Timeline</label>

            <input
              type="text"
              name="target_timeline"
              value={form.target_timeline}
              onChange={handleChange}
              placeholder="6 months"
            />
          </div>

          <div>
            <label>Learning Style</label>

            <select
              name="learning_style"
              value={form.learning_style}
              onChange={handleChange}
            >
              <option value="">
                Select learning style
              </option>

              <option value="Project Based">
                Project Based
              </option>

              <option value="Theory Based">
                Theory Based
              </option>

              <option value="Mixed">
                Mixed
              </option>
            </select>
          </div>

          <button
            type="submit"
            disabled={saving}
          >
            {saving
              ? "Saving..."
              : "Save Profile"}
          </button>
        </form>

        {profile && (
          <section>
            <h2>Your Learning Preferences</h2>

            <p>
              Goal: {profile.goal}
            </p>

            <p>
              Experience:{" "}
              {profile.experience_level}
            </p>

            <p>
              Timeline:{" "}
              {profile.target_timeline}
            </p>
          </section>
        )}
      </main>
    </div>
  );
}

export default Profile;