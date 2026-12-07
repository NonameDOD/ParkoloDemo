import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import SearchBar from "../components/SearchBar.tsx";
import { useMediaQuery } from "../hooks/useMediaQuery.ts";
import {
  UserIcon,
  ParkingIcon,
  ArrowIcon,
} from "../components/svgIcons/Icons.tsx";
import { useNavigate } from "react-router";

import "../style/AdminShared.css";
import "../style/AdminUsersPage.css";

function AdminUsersPage() {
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
              className="admin-users-mobile-create"
            >
              Új fiók létrehozása
            </button>
          )}

          {modalOpen && (
            <UjFiokModal onClose={() => setModalOpen(false)} />
          )}

          <div className="admin-users-search">
            <SearchBar />
          </div>

          <Tablazat />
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
          className="admin-nav-button admin-nav-button-active"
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
          className="admin-nav-button"
        >
          Vendégek
        </button>
      </div>
    </div>
  );
}

function Tablazat() {
  const [modalOpen, setModalOpen] = useState(false);
  const [arrowsUp, setArrowsUp] = useState<Record<string, boolean>>({});
  const isDesktop = useMediaQuery("(min-width: 768px)");

  const flipArrow = (key: string) =>
    setArrowsUp((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="admin-users-table-section">
      <table className="admin-table">
        <thead>
          <tr>
            <th className="admin-table-header">
              <div className="admin-table-header-content">
                <UserIcon className="admin-table-icon" />

                <span className="admin-table-title">Fiók</span>

                <button
                  type="button"
                  onClick={() => flipArrow("fiok")}
                  aria-label="Fiók rendezése"
                  className="admin-sort-button"
                >
                  <ArrowIcon
                    className={`admin-sort-arrow ${
                      arrowsUp["fiok"] ? "admin-sort-arrow-up" : ""
                    }`}
                  />
                </button>
              </div>
            </th>

            <th className="admin-table-header">
              <div className="admin-table-header-content">
                <ParkingIcon className="admin-table-icon" />

                <span className="admin-table-title">Parkolók</span>

                <button
                  type="button"
                  onClick={() => flipArrow("parkolo")}
                  aria-label="Parkoló rendezése"
                  className="admin-sort-button"
                >
                  <ArrowIcon
                    className={`admin-sort-arrow ${
                      arrowsUp["parkolo"] ? "admin-sort-arrow-up" : ""
                    }`}
                  />
                </button>
              </div>
            </th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td colSpan={2} className="admin-users-empty-cell">
              ide jönnek az adatok
            </td>
          </tr>
        </tbody>
      </table>

      {isDesktop && (
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="admin-users-create-button"
        >
          Új fiók létrehozása
        </button>
      )}

      {modalOpen && (
        <UjFiokModal onClose={() => setModalOpen(false)} />
      )}
    </div>
  );
}

function UjFiokModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);

    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return createPortal(
    <div
      className="admin-modal-overlay"
      onMouseDown={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="uj-fiok-title"
        onMouseDown={(e) => e.stopPropagation()}
        className="admin-modal"
      >
        <div className="admin-modal-header">
          <h2 id="uj-fiok-title" className="admin-modal-title">
            Új fiók létrehozása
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
            <span>Név</span>
            <input
              type="text"
              className="admin-modal-input"
            />
          </label>

          <label className="admin-modal-label">
            <span>Rendszám</span>
            <input
              type="text"
              className="admin-modal-input"
            />
          </label>

          <label className="admin-modal-label">
            <span>E-mail</span>
            <input
              type="email"
              className="admin-modal-input"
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

          <button
            type="button"
            className="admin-modal-submit"
          >
            Létrehozás
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default AdminUsersPage;
