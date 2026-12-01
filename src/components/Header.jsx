export default function Header() {
  return (
    <header className="flex w-full  px-4 md:px-12 lg:px-25 justify-between items-center">
      <div className="flex h-12 items-center justify-center gap-3">
        <img src="/src/assets/logo.png" className="h-9/12" alt="" />
        <h2 className="text-2xl text-main font-bold font-body">FloraDesk</h2>
      </div>
      <nav className="flex gap-10 text-md font-body">
        <a href="#">Acceuil</a>
        <a href="#products">Produit</a>
        <a href="#weather">Meteo</a>
      </nav>
    </header>
  );
}
