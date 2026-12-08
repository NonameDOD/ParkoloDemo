import type { AdminParkingProps } from "./AdminParking";

function AdminUser({ parking }: AdminParkingProps) {
  return (
    <tr className="group">
      <td className="text-left px-1 border-l border-y border-transparent rounded-l-lg group-hover:border-dpd-red">
        <button className="transition-colors hover:text-dpd-red">
          {parking.user?.name ?? "No user assigned"}
        </button>
      </td>

      <td className="text-center border-y border-transparent group-hover:border-dpd-red">
        <button className="transition-colors hover:text-dpd-red">
          {parking.parking_space}
        </button>
      </td>

      <td className="text-center border-y border-transparent group-hover:border-dpd-red">
        <button className="transition-colors hover:text-dpd-red">
          Adatok szerkesztése
        </button>
      </td>

      <td className="text-right border-r border-y border-transparent rounded-r-lg group-hover:border-dpd-red">
        <button className="py-2 w-36 transition-colors hover:text-dpd-red">
          Parkolás szerkesztése
        </button>
      </td>
      
    </tr>
  );
}

export default AdminUser;
