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

function AdminUsersPage() {
  const [modalOpen, setModalOpen] = useState(false);

  const isDesktop = useMediaQuery("(min-width: 768px)");

  return (
    <div className="h-full p-8">
      <article className="mx-auto flex h-full w-full max-w-7xl overflow-hidden rounded-xl border border-border bg-surface shadow-lg shadow-black/20">
        {isDesktop && <Nav />}

        {/* Right side: content area with date picker, search bar, and table */}
        <div className="tartalom @container min-w-0 flex-1 overflow-y-auto p-6 md:p-8">
          {!isDesktop && (
            <button
              type="submit"
              onClick={() => setModalOpen(true)}
              className="mb-4  w-full shrink-0 cursor-pointer rounded-lg border border-dpd-red bg-dpd-red px-4 py-2 text-white transition-all hover:bg-surface hover:text-dpd-red md:flex-row dark:hover:bg-white"
            >
              Új fiók létrehozása
            </button>
          )}
          {modalOpen && <UjFiokModal onClose={() => setModalOpen(false)} />}
          <div className="flex w-full flex-col gap-2.5 @md:flex-row @md:items-stretch">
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
    <div className="navbar w-56 shrink-0 overflow-y-auto border-r border-border p-4">
      <div className="nav flex flex-col gap-2">
        <button
          onClick={() => navigate("/admin")}
          className="foglalasok w-full rounded-lg border border-transparent bg-transparent px-6 py-3 text-left text-text transition-all hover:border-dpd-red hover:bg-surface hover:text-dpd-red hover:text-shadow-none dark:text-white dark:hover:bg-white dark:hover:text-dpd-red"
        >
          Foglalások
        </button>
        <button
          onClick={() => navigate("/admin/users")}
          className="fiokok  w-full rounded-lg border border-dpd-red bg-dpd-red px-6 py-3 text-left text-white text-shadow-md transition-all hover:bg-surface hover:text-dpd-red hover:text-shadow-none dark:hover:bg-white"
        >
          Fiókok
        </button>
        <button 
          onClick={() => navigate("/admin/parking")}
          className="parkolok w-full rounded-lg border border-transparent bg-transparent px-6 py-3 text-left text-text transition-all hover:border-dpd-red hover:bg-surface hover:text-dpd-red hover:text-shadow-none dark:text-white dark:hover:bg-white dark:hover:text-dpd-red">
          Parkolók
        </button>
        <button 
          onClick={() => navigate("/admin/guests")}
          className="vendegek w-full rounded-lg border border-transparent bg-transparent px-6 py-3 text-left text-text transition-all hover:border-dpd-red hover:bg-surface hover:text-dpd-red hover:text-shadow-none dark:text-white dark:hover:bg-white dark:hover:text-dpd-red">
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
    <div className="tablazat mt-6 flex flex-col gap-4 md:flex-row md:items-start">
      <table className="w-full flex-1 min-w-0 border-separate border-spacing-0 text-left">
        <thead>
          <tr>
            <th className="border-y border-border px-3 py-2 first:rounded-l-lg first:border-l last:rounded-r-lg last:border-r">
              <div className="flex items-center gap-2">
                <UserIcon className="h-4 w-4 shrink-0 text-text-muted" />
                <span className="text-text">Fiók</span>
                <button
                  type="button"
                  onClick={() => flipArrow("fiok")}
                  aria-label="Fiók"
                  className="cursor-pointer rounded p-1 text-text-muted transition-colors hover:text-dpd-red"
                >
                  <ArrowIcon
                    className={`h-4 w-4 transition-transform ${arrowsUp["fiok"] ? "rotate-180" : ""}`}
                  />
                </button>
              </div>
            </th>
            <th className="border-y border-border px-3 py-2 first:rounded-l-lg first:border-l last:rounded-r-lg last:border-r">
              <div className="flex items-center gap-2">
                <ParkingIcon className="h-4 w-4 shrink-0 text-text-muted" />
                <span className="text-text">Parkolók</span>
                <button
                  type="button"
                  onClick={() => flipArrow("parkolo")}
                  aria-label="Parkoló"
                  className="cursor-pointer rounded p-1 text-text-muted transition-colors hover:text-dpd-red"
                >
                  <ArrowIcon
                    className={`h-4 w-4 transition-transform ${arrowsUp["parkolo"] ? "rotate-180" : ""}`}
                  />
                </button>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colSpan={2} className="px-3 py-2">
              ide jönnek az adatok
            </td>
          </tr>
        </tbody>
      </table>
      {isDesktop && (
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="shrink-0 cursor-pointer rounded-lg border border-transparent text-white bg-dpd-red px-4 py-2 transition-all hover:border-dpd-red hover:bg-surface hover:text-dpd-red hover:text-shadow-none dark:text-white dark:hover:bg-white dark:hover:text-dpd-red"
        >
          Új fiók létrehozása
        </button>
      )}

      {modalOpen && <UjFiokModal onClose={() => setModalOpen(false)} />}
    </div>
  );
}

function UjFiokModal({ onClose }: { onClose: () => void }) {
  // Escape closes the window
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onMouseDown={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="uj-fiok-title"
        onMouseDown={(e) => e.stopPropagation()}
        className="max-h-full w-full max-w-md overflow-y-auto rounded-xl border border-border bg-surface p-6 text-text shadow-lg shadow-black/25"
      >
        <div className="flex items-center justify-between">
          <h2 id="uj-fiok-title" className="text-2xl font-bold">
            Új fiók létrehozása
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Bezárás"
            className="cursor-pointer rounded p-1 text-xl leading-none text-text-muted transition-colors hover:text-dpd-red"
          >
            &#10005;
          </button>
        </div>

        <div className="mt-6 flex flex-col gap-4">
          <label className="flex flex-col gap-1">
            <span className="text-sm text-text-muted">Név</span>
            <input
              type="text"
              className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-text outline-none transition-colors focus:border-dpd-red"
            />
          </label>
          
          <label className="flex flex-col gap-1">
            <span className="text-sm text-text-muted">Rendszám</span>
            <input
              type="text"
              className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-text outline-none transition-colors focus:border-dpd-red"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm text-text-muted">E-mail</span>
            <input
              type="email"
              className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-text outline-none transition-colors focus:border-dpd-red"
            />
          </label>
        </div>

        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg border border-border bg-transparent px-4 py-2 text-text transition-all hover:border-dpd-red hover:text-dpd-red"
          >
            Mégse
          </button>
          <button
            type="button"
            className="cursor-pointer rounded-lg border border-dpd-red bg-dpd-red px-4 py-2 text-white transition-all hover:bg-surface hover:text-dpd-red dark:hover:bg-white"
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
