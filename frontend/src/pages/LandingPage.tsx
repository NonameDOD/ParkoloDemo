
function LandingPage() {
  return (
    <article className="mx-auto flex w-full max-w-7xl flex-col items-center gap-6 px-4">
      {/* Top row: text on the left, image on the right */}
      <div className="flex w-full flex-col items-center gap-15 md:flex-row md:items-start md:justify-between">
        <div className="md:w-1/2 md:pt-16">
          <h1 className="text-2xl font-bold">DPD Parkoló</h1>
          <p className="mt-2">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem
            ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
            tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum
            dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua.
          </p>
        </div>

        <img
          src="src/assets/auto.jpg"
          alt="Auto"
          className="w-full rounded-[40px] object-cover md:w-1/2"
        />
      </div>

      {/* Below: h2, then button */}
      <h2 className="text-center text-2xl font-bold">Belépés</h2>

      <button className="w-fit rounded-lg border border-dpd-red bg-dpd-red px-3 py-2 text-center font-bold text-white shadow-md shadow-black/25 transition-all hover:bg-white hover:text-dpd-red hover:shadow-lg hover:shadow-black/25">
        Login with Microsoft SSO
      </button>
    </article>
  );
}

export default LandingPage;
