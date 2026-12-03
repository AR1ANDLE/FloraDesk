import logo from "../assets/logo.png";

export default function Header() {
  return (
    <header className="flex w-full flex-col gap-3 px-4 py-3 sm:flex-row sm:justify-between sm:items-center md:px-12 lg:px-25">
      <div className="flex h-12 items-center justify-center gap-3">
        <img src={logo} className="h-9/12" alt="" />
        <h2 className="text-2xl text-main font-bold font-body">FloraDesk</h2>
      </div>
      <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-body sm:gap-6 sm:text-base md:gap-10">
        <a href="#">Acceuil</a>
        <a href="#products">Produit</a>
        <a href="#weather">Meteo</a>
      </nav>
    </header>
  );
}
