import { useState } from "react";
import DatePicker from "../components/DatePicker.tsx";

function AdminPage() {
  const [datum, setDatum] = useState("");

  return (
    <article className="mx-auto my-8 flex w-full max-w-7xl rounded-xl border border-gray-300 bg-white shadow-lg shadow-black/20">
      <div className="navbar w-56 shrink-0 border-r border-gray-300 p-4">
        <div className="nav flex flex-col gap-2">
          <button className="foglalasok w-full rounded-lg bg-dpd-red px-6 py-3 text-left font-bold text-white">
            Foglalások
          </button>
          <button className="fiokok w-full rounded-lg bg-dpd-red px-6 py-3 text-left font-bold text-white">
            Fiókok
          </button>
          <button className="parkolok w-full rounded-lg bg-dpd-red px-6 py-3 text-left font-bold text-white">
            Parkolók
          </button>
          <button className="vendegek w-full rounded-lg bg-dpd-red px-6 py-3 text-left font-bold text-white">
            Vendégek
          </button>
        </div>
      </div>

      <div className="tartalom flex-1 p-6 md:p-8">
        <div className="max-w-xs">
          <DatePicker value={datum} onChange={setDatum} />
        </div>

        <div className="tablazat mt-6">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-300">
                <th className="px-3 py-2">Rendszám</th>
                <th className="px-3 py-2">Fiók</th>
                <th className="px-3 py-2">Parkoló</th>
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
      </div>
    </article>
  );
}

export default AdminPage;
