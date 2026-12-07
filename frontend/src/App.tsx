import { createBrowserRouter, RouterProvider } from "react-router";

import MainLayout from "./layouts/MainLayout";
import ParkingProvider from "./contexts/ParkingContext";
import ParkingsPage from "./pages/ParkingsPage";
import LandingPage from "./pages/LandingPage";
import LandingLayout from "./layouts/LandingLayout";
import AdminPage from "./pages/AdminPage";
import AdminUsersPage from "./pages/AdminUsersPage";
import AdminLayout from "./layouts/AdminLayout";
import AdminParkingPage from "./pages/AdminParkingPage";
import AdminGuestPage from "./pages/AdminGuestPage";

const router = createBrowserRouter([
  {
    element: <LandingLayout />,  
    children: [
      { path: "/", element: <LandingPage /> },
    ],
  },
  {
    element: <MainLayout />,
    children: [
      { path: "/parking", element: <ParkingsPage /> },
    ],
  },
  {
    element: <AdminLayout />,  
    children: [
      { path: "/admin", element: <AdminPage/> },
      { path: "/admin/users", element: <AdminUsersPage/> },
      { path: "/admin/parking", element: <AdminParkingPage/> },
      { path: "/admin/guests", element: <AdminGuestPage/> }
    ],
  },
]);

function App() {
  return (
    <ParkingProvider>
      <RouterProvider router={router} />
    </ParkingProvider>
  );
}

export default App;
