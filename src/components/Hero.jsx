import { toProduct } from "../helpers/navigation";
import heroImage from "../assets/hero.png";

export default function Hero() {
  return (
    <section className="flex w-full justify-center px-4 py-4 sm:px-0 sm:py-6">
      <div className="relative isolate h-80 w-full overflow-hidden rounded-2xl sm:h-100 sm:w-11/12">
        <img
          src={heroImage}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 flex h-full flex-col items-start justify-center px-5 sm:px-14">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] text-white/80 uppercase">
            FloraDesk / Gestion de pépinière
          </p>

          <h1 className="font-title text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mt-5 max-w-2xl">
            Bienvenue dans
            <span className="block italic">votre pépinière</span>
          </h1>

          <p className="text-white/85 text-sm sm:text-base mt-5 max-w-lg leading-relaxed">
            Gérez votre inventaire, consultez la météo et faites grandir votre
            jardin.
          </p>

          <button
            className="mt-7 cursor-pointer rounded-full bg-dark px-6 py-3 font-medium text-white hover:bg-dark-hover"
            onClick={toProduct}
          >
            Explorer les Produits →
          </button>
        </div>
      </div>
    </section>
  );
}
