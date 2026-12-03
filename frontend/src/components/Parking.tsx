import type { ParkingType } from "../data";
import { useParkingContext } from "../contexts/ParkoloContext";

interface ParkingProps {
    parking: ParkingType
}

function Parking({ parking }: ParkingProps) {
  const { setStatus } = useParkingContext();
  if (parking.status == "inactive") {
    return null;
  }
  return (
    <div className="parkoloKartya shadow-lg border border-border flex flex-col items-center gap-3 p-4 m-2 rounded-xl w-full sm:w-64">
      <h1 className="text-dpd-primary">{parking.slot}</h1>
      <p className="text-dpd-primary">{parking.status}</p>
      <button
        className="foglalas bg-dpd-red text-white px-6 py-3 rounded-lg"
        disabled={parking.status === "occupied"}
        onClick={() => setStatus(parking.id, "occupied")}
      >
        {parking.status === "occupied" ? "Foglalt" : "Lefoglalás"}
      </button>
    </div>
  )
}

export default Parking