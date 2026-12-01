import { Outlet } from "react-router";
  import LandingMenu from "../components/Menus/LandingMenu";

function LandingLayout() {
  return (
    <div className="Main">
      <LandingMenu/>
      <Outlet />
      <footer className="bg-surface fixed inset-x-0 bottom-0 p-4">
        <img src="/logo.png" alt="Logo" className="h-12 mx-auto" />
      </footer>
    </div>
  );
}

export default LandingLayout;