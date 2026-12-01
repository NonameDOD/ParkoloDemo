import { useMediaQuery } from "../hooks/useMediaQuery.ts";

import { useNavigate } from "react-router";

function AdminUsersPage() {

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
              className="mb-4  w-full shrink-0 cursor-pointer rounded-lg border border-dpd-red bg-dpd-red px-4 py-2 text-white transition-all hover:bg-surface hover:text-dpd-red md:flex-row dark:hover:bg-white"
            >
              Új fiók létrehozása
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
          className="fiokok w-full rounded-lg border border-transparent bg-transparent px-6 py-3 text-left text-text transition-all hover:border-dpd-red hover:bg-surface hover:text-dpd-red hover:text-shadow-none dark:text-white dark:hover:bg-white dark:hover:text-dpd-red"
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
          className="vendegek  w-full rounded-lg border border-dpd-red bg-dpd-red px-6 py-3 text-left text-white text-shadow-md transition-all hover:bg-surface hover:text-dpd-red hover:text-shadow-none dark:hover:bg-white">
          Vendégek
        </button>
      </div>
    </div>
  );
}

export default AdminUsersPage;
