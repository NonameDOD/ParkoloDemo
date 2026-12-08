import { useParkingContext } from "../contexts/ParkingContext";
import AdminUser from "./AdminUser";


function AdminUsersPage() {
  const {parkingList} = useParkingContext();

  return (
    <tbody>
        {parkingList.map((parking) => {
          return(<AdminUser key={parking.id} parking={parking}/>);
        })}
    </tbody>
  )
}

export default AdminUsersPage