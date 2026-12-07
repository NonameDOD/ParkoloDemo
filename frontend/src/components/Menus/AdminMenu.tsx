import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import "../../style/AdminMenu.css";

const NAV_ITEMS = ["Foglalások", "Fiókok", "Parkolók", "Vendégek"];

const itemActive = "nav-item nav-item--active";

const itemInactive = "nav-item nav-item--inactive";

export default function AdminMenu() {
  const navigate = useNavigate();

  const [open, setOpen] = useState(false); // profile menu
  const menuRef = useRef<HTMLDivElement>(null);

  const [navOpen, setNavOpen] = useState(false); // nav dropdown
  const navRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(NAV_ITEMS[0]);

  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (menuRef.current && !menuRef.current.contains(target)) {
        setOpen(false);
      }
      if (navRef.current && !navRef.current.contains(target)) {
        setNavOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="admin-header">
      {/* Nav dropdown */}
      <div className="menu-wrapper" ref={navRef}>
        <button
          type="button"
          onClick={() => setNavOpen((prev) => !prev)}
          aria-label="Opening navigation menu"
          aria-haspopup="menu"
          aria-expanded={navOpen}
          className="nav-toggle"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {navOpen && (
          <div role="menu" className="dropdown dropdown--nav">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                role="menuitem"
                onClick={() => {
                  setActive(item);
                  setNavOpen(false);
                }}
                className={item === active ? itemActive : itemInactive}
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Profile menu */}
      <div className="menu-wrapper" ref={menuRef}>
        <button onClick={() => setOpen((prev) => !prev)}>
          <img
            src="/profile.png"
            alt="ProfilePicture"
            className="profile-img"
          />
        </button>

        {open && (
          <div className="dropdown dropdown--profile">
            <button
              role="switch"
              aria-checked={dark}
              onClick={() => setDark((prev) => !prev)}
              className="theme-switch"
            >
              Themes
              <span
                className={`switch-track ${dark ? "switch-track--on" : ""}`}
              >
                <span
                  className={`switch-thumb ${dark ? "switch-thumb--on" : ""}`}
                />
              </span>
            </button>
            <button onClick={() => navigate("/")} className="logout-btn">
              Kijelentkezés
            </button>
          </div>
        )}
      </div>
    </header>
  );
}