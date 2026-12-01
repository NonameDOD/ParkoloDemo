import { Outlet } from "react-router";
import FelhasznaloMenu from "../components/Menus/FelhasznaloMenu";
import AdminMenu from "../components/Menus/AdminMenu";
import { useMediaQuery } from "../hooks/useMediaQuery";


function MainLayout() {
  const isDesktop = useMediaQuery("(min-width: 768px)");

  return (
    <div className="Main flex h-dvh flex-col bg-surface text-text">
      {isDesktop ? <FelhasznaloMenu /> : <AdminMenu />}

      <main className="min-h-0 flex-1 overflow-y-auto">
        <Outlet />
      </main>

      <footer className="shrink-0 bg-footer p-4">
        <img src="/logo.png" alt="Logo" className="mx-auto h-12" />
      </footer>
    </div>
  );
}

export default MainLayout;