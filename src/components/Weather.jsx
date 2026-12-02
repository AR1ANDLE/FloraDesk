import { useState, useEffect } from "react";
import heroImg from "../assets/hero.png";
import {
  fetchWeather,
  getCoordination,
  useCities,
  weatherCodes,
} from "../services/weather";
import { getWeatherIcon } from "../helpers/weatherIcons";
import { WEATHER_QUOTES } from "../services/weather";

export default function WeatherSection() {
  const { cities } = useCities();
  const [city, setCity] = useState(localStorage.getItem("city") || "");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadWeather() {
      try {
        setError(null);
        const { latitude, longitude } = await getCoordination(city);
        const { temp, code } = await fetchWeather(latitude, longitude);
        if (!cancelled) setWeather({ temp, ...weatherCodes(code) });
      } catch {
        if (!cancelled) {
          setWeather(null);
          setError("Ville introuvable");
        }
      }
    }

    loadWeather();
    return () => {
      cancelled = true;
    };
  }, [city]);

  const names = cities
    .map((item) => item.names.fr)
    .sort((a, b) => a.localeCompare(b));

  return (
    <section
      className="w-full flex justify-between items-center px-14 h-100 gap-5"
      id="weather"
    >
      <WeatherWidget
        city={city}
        onCityChange={setCity}
        names={names}
        weather={weather}
        error={error}
      />
      <WeatherQuote condition={weather?.condition} />
    </section>
  );
}

function WeatherWidget({ city, onCityChange, names, weather, error }) {
  const [query, setQuery] = useState(city);

  function handleChange(e) {
    const value = e.target.value;
    setQuery(value);
    const match = names.find(
      (n) => n.toLowerCase() === value.trim().toLowerCase(),
    );
    if (match) {
      onCityChange(match);
      localStorage.setItem("city", match);
    }
  }

  return (
    <div className="w-8/12 h-11/12 bg-white rounded-2xl relative isolate overflow-hidden">
      <img
        src={heroImg}
        className="absolute inset-0 w-full h-full object-cover blur-[2px] scale-150"
        alt=""
      />
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 flex flex-col justify-center items-start h-full px-8 sm:px-14 gap-4">
        {error && <p className="text-white">{error}</p>}
        {weather && (
          <div className="text-white flex items-center gap-4">
            <img
              src={getWeatherIcon(weather.img)}
              alt=""
              className="absolute top-0 left-75"
            />
            <span className="text-6xl font-title">{weather.temp}°C</span>
            <span className="text-xl font-body">{weather.condition}</span>
          </div>
        )}
        <input
          list="cities-list"
          value={query}
          onChange={handleChange}
          onFocus={(e) => e.target.select()}
          onBlur={() => setQuery(city)}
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

function WeatherQuote({ condition = "Unknown" }) {
  const quote = WEATHER_QUOTES[condition] ?? WEATHER_QUOTES.Unknown;

  return (
    <div className="bg-white h-11/12 w-full rounded-2xl flex flex-col px-5 py-10 gap-2">
      <h3 className="text-main font-body font-bold">MÉTÉO & CONSEILS ─────</h3>
      <h2 className="text-text font-title text-4xl/11 w-8/12">{quote.title}</h2>
      <p className="text-text font-body text-xl w-8/12 py-3">{quote.text}</p>
      <span className="py-2 bg-light-gray px-1 rounded-full w-6/12 flex items-center justify-center">
        {quote.advice}
      </span>
    </div>
  );
}
