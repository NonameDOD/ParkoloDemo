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
import AdminUsers from "../components/AdminUsers.tsx";
import { useParkingContext } from "../contexts/ParkingContext.tsx";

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

          {modalOpen && <UjFiokModal onClose={() => setModalOpen(false)} />}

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
        <button onClick={() => navigate("/admin")} className="admin-nav-button">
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
  const [arrowsUp, setArrowsUp] = useState<Record<string, boolean>>({});
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const { setSort, sortBy, sortAscending } = useParkingContext();
  const [modalOpen, setModalOpen] = useState(false);

  const flipArrow = (key: string) =>
    setArrowsUp((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="admin-parking-table-section">
      <table className="parking-table">
        <thead>
          <tr>
            <th className="user-th user-th-first">
              <div className="parking-th-content">
                <UserIcon className="h-4 w-4" />
                {isDesktop && <span>Fiók</span>}
                <button
                  onClick={() => {
                    flipArrow("fiok");
                    setSort("name");
                  }}
                >
                  <ArrowIcon className={arrowsUp["fiok"] ? "arrow-up" : ""} />
                </button>
              </div>
            </th>

            <th className="user-th user-th-center">
              <div className="parking-th-content">
                <ParkingIcon className="h-4 w-4" />
                {isDesktop && <span>Parkoló</span>}
                <button
                  onClick={() => {
                    flipArrow("parkolo");
                    setSort("parking_space");
                  }}
                >
                  <ArrowIcon
                    className={arrowsUp["parkolo"] ? "arrow-up" : ""}
                  />
                </button>
              </div>
            </th>
            <th className="user-th user-th-center"></th>
            <th className="user-th user-th-last">
              {isDesktop && (
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="admin-users-create-button"
                >
                  Új fiók létrehozása
                </button>
              )}
            </th>
          </tr>
        </thead>

        <AdminUsers />
      </table>
      {modalOpen && <UjFiokModal onClose={() => setModalOpen(false)} />}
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
    <div className="admin-modal-overlay" onMouseDown={onClose}>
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
            <input type="text" className="admin-modal-input" />
          </label>

          <label className="admin-modal-label">
            <span>Rendszám</span>
            <input type="text" className="admin-modal-input" />
          </label>

          <label className="admin-modal-label">
            <span>E-mail</span>
            <input type="email" className="admin-modal-input" />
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

export default AdminUsersPage;
