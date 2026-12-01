export default function Header() {
  fetchCities();
  return (
    <header className="flex w-full  px-4 md:px-12 lg:px-25 justify-between items-center">
      <div className="flex h-12 items-center justify-center gap-3">
        <img src="/src/assets/logo.png" className="h-9/12" alt="" />
        <h2 className="text-2xl text-main font-bold font-body">FloraDesk</h2>
      </div>
      <nav className="flex gap-10 text-md font-body">
        <a href="#">Acceuil</a>
        <a href="#">Produit</a>
        <a href="#">Meteo</a>
      </nav>
    </header>
  );
}

async function fetchCities() {
  const response = await fetch(
    "https://github.com/mehdibo/morocco-cities/blob/master/cities.json",
  );
  const data = await response.json();

  console.log(data);
}
