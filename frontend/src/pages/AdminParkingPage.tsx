import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import SearchBar from "../components/SearchBar.tsx";
import { useMediaQuery } from "../hooks/useMediaQuery.ts";
import { useNavigate } from "react-router";

import "../style/AdminShared.css";
import "../style/AdminParkingPage.css";

function AdminParkingPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 768px)");

  return (
    <div className="admin-page">
      <article className="admin-container">
        {isDesktop && <Nav />}

        <div className="admin-content">
          {!isDesktop && (
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="admin-parking-create-button admin-parking-mobile-button"
            >
              Új parkoló létrehozása
            </button>
          )}

          <div className="admin-parking-search">
            <SearchBar />
          </div>

          {isDesktop && (
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="admin-parking-create-button"
            >
              Új parkoló létrehozása
            </button>
          )}

          {modalOpen && <UjParkoloModal onClose={() => setModalOpen(false)} />}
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
        <button onClick={() => navigate("/admin")} className="admin-nav-button">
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
          className="admin-nav-button admin-nav-button-active"
        >
          Parkolók
        </button>

        <button
          onClick={() => navigate("/admin/guests")}
          className="admin-nav-button"
        >
          Vendégek
        </button>
      </div>
    </div>
  );
}

function UjParkoloModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);

    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return createPortal(
    <div className="admin-modal-overlay" onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="uj-parkolo-title"
        onMouseDown={(e) => e.stopPropagation()}
        className="admin-modal"
      >
        <div className="admin-modal-header">
          <h2 id="uj-parkolo-title" className="admin-modal-title">
            Új parkoló létrehozása
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Bezárás"
            className="admin-modal-close"
          >
            &#10005;
          </button>
        </div>

        <div className="admin-modal-fields">
          <label className="admin-modal-label">
            <span>Parkoló neve</span>
            <input
              type="text"
              className="admin-modal-input"
              placeholder="Parkoló neve"
            />
          </label>
        </div>

        <div className="admin-modal-actions">
          <button
            type="button"
            onClick={onClose}
            className="admin-modal-cancel"
          >
            Mégse
          </button>

          <button type="button" className="admin-modal-submit">
            Létrehozás
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default AdminParkingPage;
