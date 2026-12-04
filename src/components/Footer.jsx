import logo from "../assets/logo.png";

const NAV_LINKS = [
  { label: "Accueil", href: "#" },
  { label: "Produits", href: "#products" },
  { label: "Météo", href: "#weather" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-dark text-white">
      <div className="mx-auto grid w-11/12 grid-cols-1 gap-8 py-10 sm:grid-cols-2 md:grid-cols-3 md:py-14">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <img src={logo} className="h-9" alt="" />
            <h2 className="font-body text-2xl font-bold">FloraDesk</h2>
          </div>
          <p className="max-w-xs font-body text-sm leading-relaxed text-white/70">
            Gérez l'inventaire de votre pépinière et adaptez l'entretien de vos
            plantes à la météo du jour.
          </p>
        </div>

        <nav aria-label="Navigation du pied de page">
          <h3 className="mb-4 font-body text-sm font-semibold uppercase tracking-[0.2em] text-muted">
            Navigation
          </h3>
          <ul className="flex flex-col gap-2 font-body text-sm">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="text-white/80 transition-colors hover:text-white focus-visible:text-white focus-visible:underline"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="mb-4 font-body text-sm font-semibold uppercase tracking-[0.2em] text-muted">
            Données
          </h3>
          <p className="font-body text-sm leading-relaxed text-white/70">
            Météo fournie par{" "}
            <a
              href="https://open-meteo.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline underline-offset-2 hover:text-muted"
            >
              Open-Meteo
              <span className="sr-only"> (ouvre un nouvel onglet)</span>
            </a>
            . Icônes par Lucide et Meteocons.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto w-11/12 py-4 text-center font-body text-xs text-white/60 sm:text-left">
          © {year} FloraDesk — Projet pédagogique YouCode.
        </p>
      </div>
    </footer>
  );
}
