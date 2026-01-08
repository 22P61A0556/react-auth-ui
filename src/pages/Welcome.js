import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Auth.css";

function Welcome() {
  const navigate = useNavigate();
  const [name, setName] = useState("");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      navigate("/");
    } else {
      setName(user.firstName);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="auth-container">
      <div className="auth-card fade-in welcome-card">
        <h2 className="welcome-title typewriter">
          Welcome, <span className="gradient-text">{name}</span>
        </h2>

        <p className="welcome-text">
          Successfully logged in ✨
        </p>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Welcome;
