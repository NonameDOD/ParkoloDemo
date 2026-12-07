import "../style/LandingPage.css";
import { useNavigate } from "react-router";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <article className="landing-page">
      <div className="landing-content">
        <div className="landing-description">
          <h1 className="landing-title">DPD Parkoló</h1>

          <p className="landing-text">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem
            ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
            tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum
            dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua.
          </p>
        </div>

        <img
          src="src/assets/auto.jpg"
          alt="Auto"
          className="landing-image"
        />
      </div>

      <h2 className="landing-subtitle">Belépés</h2>

      <button
        onClick={() => navigate("/parking")}
        className="landing-login-button"
      >
        Login with Microsoft SSO
      </button>
    </article>
  );
}

export default LandingPage;
