import { useNavigate } from "react-router";
import "../../style/LandingMenu.css";

export default function LandingMenu() {
  const navigate = useNavigate();

  return (
    <header className="landing-header">
      <img src="/logo.png" alt="Logo" className="landing-logo" />
      <div className="landing-actions">
        <button
          type="button"
          onClick={() => navigate("/parking")}
          className="login-btn"
        >
          Bejelentkezés
        </button>
      </div>
    </header>
  );
}