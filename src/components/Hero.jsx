import { toProduct } from "../helpers/navigation";
export default function Hero() {
  return (
    <section className="w-full flex justify-center py-6">
      <div className="relative isolate w-11/12 h-100 rounded-2xl overflow-hidden">
        <img
          src="/src/assets/hero.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover blur-[2px] scale-105"
        />

        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 flex flex-col justify-center items-start h-full px-8 sm:px-14">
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
            className="mt-7 px-6 py-3 rounded-full bg-dark text-white font-medium hover:bg-dark-hover transition-colors cursor-pointer"
            onClick={toProduct}
          >
            Explorer les Produits →
          </button>
        </div>
      </div>
    </section>
  );
}
