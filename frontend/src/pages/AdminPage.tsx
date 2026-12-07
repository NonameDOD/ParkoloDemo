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
import AdminParkings from "../components/AdminParkings.tsx";

import "../style/AdminShared.css";
import "../style/AdminPage.css";
import { useParkingContext } from "../contexts/ParkingContext.tsx";

function AdminPage() {
  const [datum, setDatum] = useState("");
  const isDesktop = useMediaQuery("(min-width: 768px)");

  return (
    <div className="admin-page">
      <article className="admin-container">
        {isDesktop && <Nav />}

        <div className="admin-content">
          <div className="admin-search-section">
            <div className="admin-date-picker">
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
    <div className="admin-nav">
      <div className="admin-nav-list">
        <button
          onClick={() => navigate("/admin")}
          className="admin-nav-button admin-nav-button-active"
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

  const flipArrow = (key: string) =>
    setArrowsUp((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="admin-parking-table-section">
      <table className="parking-table">
        <thead>
          <tr>
            <th className="parking-th parking-th-first">
              <div className="parking-th-content">
                <PlateIcon className="h-4 w-4" />
                {isDesktop && <span>Rendszám</span>}
                <button
                  onClick={() => {
                    flipArrow("rendszam");
                    setSort("license_plate");
                  }}
                >
                  <ArrowIcon
                    className={arrowsUp["rendszam"] ? "arrow-up" : ""}
                  />
                </button>
              </div>
            </th>

            <th className="parking-th parking-th-center">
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

            <th className="parking-th parking-th-center">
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

            <th className="parking-th parking-th-last">
              <div className="parking-th-content">
                <ParkingIcon className="h-4 w-4" />
                {isDesktop && <span>Státusz</span>}
                <button
                  onClick={() => {
                    flipArrow("statusz");
                    setSort("status");
                  }}
                >
                  <ArrowIcon
                    className={arrowsUp["statusz"] ? "arrow-up" : ""}
                  />
                </button>
              </div>
            </th>
          </tr>
        </thead>

        <AdminParkings />
      </table>
    </div>
  );
}

export default AdminPage;
