import { useNavigate } from "react-router";

export default function LandingMenu() {
  const navigate = useNavigate();

  return (
    <header className="bg-surface  sticky top-0 z-30 flex items-center justify-between px-3 py-3 sm:px-4 sm:py-4">
      <img src="/logo.png" alt="Logo" className="h-9 w-auto sm:h-12" />
      <div className="relative">
        <button
          type="button"
          onClick={() => navigate("/parking")}
          className="w-fit cursor-pointer rounded-lg border border-dpd-red bg-dpd-red px-3 py-2 text-center text-white shadow-md shadow-black/25 transition-all hover:bg-white hover:text-dpd-red hover:shadow-lg hover:shadow-black/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dpd-red"
        >
          Bejelentkezés
        </button>
      </div>
    </header>
  );
}
