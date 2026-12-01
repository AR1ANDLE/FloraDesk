import { useState } from "react";
import { fetchWeather, getCoordination, useCities } from "../services/weather";
import { useEffect } from "react";

export default function WeatherSection() {
  const { cities = [] } = useCities();
  const [city, setCity] = useState("agadir");

  useEffect(() => {
    async function load() {
      const { longitude, latitude } = await getCoordination(city);
      const weather = await fetchWeather(longitude, latitude);
      console.log(weather);
    }
    load();
  });

  const names = [...cities]
    .map((item) => item.names.fr)
    .sort((a, b) => a.localeCompare(b));

  return (
    <section
      className="w-full flex justify-between items-center px-14 h-100 gap-5"
      id="weather"
    >
      <WeatherWidget city={city} onCityChange={setCity} names={names} />
      <WeatherQuote />
    </section>
  );
}

function WeatherWidget({ city, onCityChange, names }) {
  const [query, setQuery] = useState(city);

  function handleChange(e) {
    getCoordination(e.target.value);
    const value = e.target.value;
    setQuery(value);

    const match = names.find(
      (n) => n.toLowerCase() === value.trim().toLowerCase(),
    );
    if (match) onCityChange(match);
  }

  function handleBlur() {
    setQuery(city);
  }

  return (
    <div className="w-8/12 h-11/12 bg-white rounded-2xl relative isolate overflow-hidden">
      <img
        src="/src/assets/weather.png"
        className="absolute inset-0 w-full h-full object-cover blur-[2px] scale-150"
        alt=""
      />
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 flex flex-col justify-center items-start h-full px-8 sm:px-14 gap-4">
        <div className="bg-gray w-9/12 h-6/12"></div>
        <input
          list="cities-list"
          value={query}
          onChange={handleChange}
          onFocus={(e) => e.target.select()}
          onBlur={handleBlur}
          placeholder="Rechercher une ville..."
          className="bg-white border-none rounded-2xl w-full px-4 py-2 font-body"
        />
        <datalist id="cities-list">
          {names.map((name) => (
            <option key={name} value={name} />
          ))}
        </datalist>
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
