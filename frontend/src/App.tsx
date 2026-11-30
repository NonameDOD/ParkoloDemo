import { createBrowserRouter, RouterProvider } from "react-router";

import MainLayout from "./layouts/MainLayout";
import ParkoloProvider from "./contexts/ParkoloContext";
import ParkolokPage from "./pages/ParkolokPage";
import LandingPage from "./pages/LandingPage";
import LandingLayout from "./layouts/LandingLayout";
import AdminPage from "./pages/AdminPage";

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
      { path: "/parkolok", element: <ParkolokPage /> },
      { path: "/admin", element: <AdminPage/> },
    ],
  },
]);

function App() {
  return (
    <ParkoloProvider>
      <RouterProvider router={router} />
    </ParkoloProvider>
  );
}

export default App;
