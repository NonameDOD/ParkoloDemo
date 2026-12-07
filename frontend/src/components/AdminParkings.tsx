import { useParkingContext } from "../contexts/ParkingContext";
import AdminParking from "./AdminParking";


function AdminParkings() {
  const {parkingList} = useParkingContext();

  return (
    <tbody>
        {parkingList.map((parking) => {
          return(<AdminParking key={parking.id} parking={parking}/>);
        })}
    </tbody>
  )
}

export default AdminParkings