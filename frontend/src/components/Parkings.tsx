import { useParkingContext } from "../contexts/ParkingContext";
import Parking from "./Parking";


function Parkings() {
  const {parkingList} = useParkingContext();

  return (
    <div className="parkolo bg-surface flex flex-row flex-wrap justify-center gap-4 p-4">
        {parkingList.map((parking) => {
          return(<Parking key={parking.id} parking={parking}/>);
        })}
    </div>
  )
}

export default Parkings