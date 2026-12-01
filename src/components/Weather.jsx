export default function WeatherSection() {
  return (
    <section
      className="w-full flex justify-between items-center px-14 h-100 gap-5"
      id="weather"
    >
      <WeatherWidget></WeatherWidget>
      <WeatherQuote></WeatherQuote>
    </section>
  );
}

function WeatherWidget() {
  return (
    <div className="w-8/12 h-11/12 bg-white rounded-2xl relative isolate overflow-hidden">
      <img
        src="/src/assets/weather.png"
        className="absolute inset-0 w-full h-full object-cover blur-[2px] scale-150"
        alt=""
      />
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 flex flex-col justify-center items-start h-full px-8 sm:px-14">
        <h1>Hello from weather</h1>
      </div>
    </div>
  );
}

function WeatherQuote() {
  return (
    <div className="bg-white h-11/12 w-full rounded-2xl flex flex-col px-5 py-10 gap-2">
      <h3 className="text-main font-body font-bold">MÉTÉO & CONSEILS ─────</h3>
      <h2 className="text-text font-title text-4xl/11 w-8/12">
        Une météo au service de vos plantes
      </h2>
      <p className="text-text font-body text-xl w-8/12 py-3">
        Adaptez votre entretien selon les conditions climatiques du jour et
        anticipez les besoins en eau de votre pépinière.
      </p>
      <span className="py-2 bg-light-gray px-1 rounded-full w-6/12 flex items-center justify-center">
        Conseil : arrosage habituel recommandé
      </span>
    </div>
  );
}
