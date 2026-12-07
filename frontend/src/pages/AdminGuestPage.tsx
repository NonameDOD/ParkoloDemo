
import { useMediaQuery } from "../hooks/useMediaQuery.ts";
import { useNavigate } from "react-router";

import "../style/AdminShared.css";
import "../style/AdminGuestPage.css";

function AdminGuestsPage() {
  const isDesktop = useMediaQuery("(min-width: 768px)");

  return (
    <div className="admin-page">
      <article className="admin-container">
        {isDesktop && <Nav />}

        <div className="admin-content">
          {!isDesktop && (
            <button
              type="button"
              className="admin-guests-mobile-button"
            >
              Új vendég létrehozása
            </button>
          )}
        </div>
      </article>
    </div>
  );
}

function Nav() {
  const navigate = useNavigate();

  return (
    <div className="admin-nav">
      <div className="admin-nav-list">
        <button
          onClick={() => navigate("/admin")}
          className="admin-nav-button"
        >
          Foglalások
        </button>

        <button
          onClick={() => navigate("/admin/users")}
          className="admin-nav-button"
        >
          Fiókok
        </button>

        <button
          onClick={() => navigate("/admin/parking")}
          className="admin-nav-button"
        >
          Parkolók
        </button>

        <button
          onClick={() => navigate("/admin/guests")}
          className="admin-nav-button admin-nav-button-active"
        >
          Vendégek
        </button>
      </div>
    </div>
  );
}

export default AdminGuestsPage;
