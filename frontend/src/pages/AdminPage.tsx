import { useState } from "react";
import DatePicker from "../components/DatePicker.tsx";
import SearchBar from "../components/SearchBar.tsx";
import { useMediaQuery } from "../hooks/useMediaQuery.ts";
import {
  PlateIcon,
  UserIcon,
  ParkingIcon,
  ArrowIcon,
} from "../components/svgIcons/Icons.tsx";
import { useNavigate } from "react-router";

function AdminPage() {
  const [datum, setDatum] = useState("");
  const isDesktop = useMediaQuery("(min-width: 768px)");

  return (
    <div className="h-full p-8">
      <article className="mx-auto flex h-full w-full max-w-7xl overflow-hidden rounded-xl border border-border bg-surface shadow-lg shadow-black/20">
        {isDesktop && <Nav />}
        {/* Right side: content area with date picker, search bar, and table */}
        <div className="tartalom @container min-w-0 flex-1 overflow-y-auto p-6 md:p-8">
          <div className="flex w-full flex-col gap-2.5 @xl:flex-row @xl:items-stretch">
            <div className="w-full @xl:w-90 @xl:shrink-0">
              <DatePicker value={datum} onChange={setDatum} />
            </div>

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
        <button onClick={() => navigate("/admin")}
        className="foglalasok w-full rounded-lg border border-dpd-red bg-dpd-red px-6 py-3 text-left text-white text-shadow-md transition-all hover:bg-surface hover:text-dpd-red hover:text-shadow-none dark:hover:bg-white">
          Foglalások
        </button>
        <button onClick={() => navigate("/admin/users")} className="fiokok w-full rounded-lg border border-transparent bg-transparent px-6 py-3 text-left text-text transition-all hover:border-dpd-red hover:bg-surface hover:text-dpd-red hover:text-shadow-none dark:text-white dark:hover:bg-white dark:hover:text-dpd-red">
          Fiókok
        </button>
        <button onClick={() => navigate("/admin/parking")} className="parkolok w-full rounded-lg border border-transparent bg-transparent px-6 py-3 text-left text-text transition-all hover:border-dpd-red hover:bg-surface hover:text-dpd-red hover:text-shadow-none dark:text-white dark:hover:bg-white dark:hover:text-dpd-red">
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
  const [arrowsUp, setArrowsUp] = useState<Record<string, boolean>>({});

  const isDesktop = useMediaQuery("(min-width: 768px)");

  const flipArrow = (key: string) =>
    setArrowsUp((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="tablazat mt-6">
      <table className="w-full border-separate border-spacing-0 text-left">
        <thead>
          <tr>
            <th className="w-1/3 border-y border-border px-3 py-2 first:rounded-l-lg first:border-l last:rounded-r-lg last:border-r">
              <div className="flex items-center justify-start gap-2">
                <PlateIcon className="h-4 w-4 shrink-0 text-text-muted" />
                {isDesktop && <span className="text-text">Rendszám</span>}
                <button
                  type="button"
                  onClick={() => flipArrow("rendszam")}
                  aria-label="Rendszám"
                  className="cursor-pointer rounded p-1 text-text-muted transition-colors hover:text-dpd-red"
                >
                  <ArrowIcon
                    className={`h-4 w-4 transition-transform ${arrowsUp["rendszam"] ? "rotate-180" : ""}`}
                  />
                </button>
              </div>
            </th>

            <th className="w-1/3 border-y border-border px-3 py-2 first:rounded-l-lg first:border-l last:rounded-r-lg last:border-r">
              <div className="flex items-center justify-center gap-2">
                <UserIcon className="h-4 w-4 shrink-0 text-text-muted" />
                {isDesktop && <span className="text-text">Fiók</span>}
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

            <th className="w-1/3 border-y border-border px-3 py-2 first:rounded-l-lg first:border-l last:rounded-r-lg last:border-r">
              <div className="flex items-center justify-end gap-2">
                <ParkingIcon className="h-4 w-4 shrink-0 text-text-muted" />
                {isDesktop && <span className="text-text">Parkoló</span>}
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
            <td colSpan={3} className="px-3 py-2">
              ide jönnek az adatok
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default AdminPage;
