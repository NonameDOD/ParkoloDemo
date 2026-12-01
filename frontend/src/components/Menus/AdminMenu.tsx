import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";

const NAV_ITEMS = ["Foglalások", "Fiókok", "Parkolók", "Vendégek"];

const itemActive =
  "w-full rounded-lg border border-dpd-red bg-dpd-red px-6 py-3 text-left text-white text-shadow-md transition-all hover:bg-surface hover:text-dpd-red hover:text-shadow-none dark:hover:bg-white";

const itemInactive =
  "w-full rounded-lg border border-transparent bg-transparent px-6 py-3 text-left text-text transition-all hover:border-dpd-red hover:bg-surface hover:text-dpd-red hover:text-shadow-none dark:text-white dark:hover:bg-white dark:hover:text-dpd-red";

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
    <header className="bg-surface sticky top-0 z-30 flex shrink-0 items-center justify-between px-3 py-3 sm:px-4 sm:py-4">
      {/* Nav dropdown */}
      <div className="relative" ref={navRef}>
        <button
          type="button"
          onClick={() => setNavOpen((prev) => !prev)}
          aria-label="Opening navigation menu"
          aria-haspopup="menu"
          aria-expanded={navOpen}
          className="rounded-lg border border-dpd-red bg-dpd-red p-2 text-white transition-colors hover:bg-surface hover:text-dpd-red"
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
          <div
            role="menu"
            className="absolute left-0 mt-2 flex w-56 flex-col gap-2 rounded-lg border border-border bg-surface p-2 shadow-lg"
          >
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
      <div className="relative" ref={menuRef}>
        <button onClick={() => setOpen((prev) => !prev)}>
          <img
            src="/profile.png"
            alt="ProfilePicture"
            className="h-9 w-9 rounded-full object-cover sm:h-12 sm:w-12"
          />
        </button>

        {open && (
          <div className="absolute right-0 mt-2 flex w-40 flex-col gap-2 rounded-lg border border-border bg-surface p-2 shadow-lg">
            <button
              role="switch"
              aria-checked={dark}
              onClick={() => setDark((prev) => !prev)}
              className="flex items-center justify-between rounded-lg px-3 py-2 text-left text-text hover:bg-surface-alt"
            >
              Themes
              <span
                className={`relative h-5 w-9 rounded-full transition-colors ${
                  dark ? "bg-dpd-red" : "bg-dpd-mid-grey"
                }`}
              >
                <span
                  className={`absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white transition-transform ${
                    dark ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </span>
            </button>
            <button
              onClick={() => navigate("/")}
              className="rounded-lg border border-dpd-red bg-dpd-red px-3 py-2 text-left text-white transition-colors hover:bg-white hover:text-dpd-red"
            >
              Kijelentkezés
            </button>
          </div>
        )}
      </div>
    </header>
  );
}