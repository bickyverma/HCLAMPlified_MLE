import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    navigate("/login");
  };

  return (
    <nav>
      <Link to="/dashboard">
        <strong>PathFinder</strong>
      </Link>

      <Link to="/dashboard">Dashboard</Link>
      <Link to="/profile">Profile</Link>
      <Link to="/skills">Skills</Link>
      <Link to="/roadmap">Roadmap</Link>
      <Link to="/assessment">Assessment</Link>
      <Link to="/progress">Progress</Link>
      <Link to="/chat">AI Assistant</Link>

      <button onClick={handleLogout}>
        Logout
      </button>
    </nav>
  );
}

export default Navbar;