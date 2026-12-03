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
      className="grid w-full grid-cols-1 gap-4 px-4 py-5 sm:px-8 md:grid-cols-[1.2fr_1fr] md:px-14"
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
    <div className="relative isolate min-h-72 overflow-hidden rounded-2xl bg-white md:min-h-0">
      <img
        src={heroImg}
        className="absolute inset-0 h-full w-full object-cover"
        alt=""
      />
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 flex min-h-72 flex-col items-start justify-center gap-4 px-5 py-8 sm:px-10 md:min-h-0 md:h-full">
        {error && <p className="text-white">{error}</p>}
        {weather && (
          <div className="flex flex-wrap items-center gap-3 pr-14 text-white">
            <img
              src={getWeatherIcon(weather.img)}
              alt=""
              className="absolute right-4 top-4 w-14 sm:w-20"
            />
            <span className="font-title text-5xl sm:text-6xl">{weather.temp}°C</span>
            <span className="font-body text-lg sm:text-xl">{weather.condition}</span>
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
    <div className="flex min-h-64 w-full flex-col gap-2 rounded-2xl bg-white px-5 py-7 sm:px-8 md:min-h-0 md:py-10">
      <h3 className="font-body font-bold text-main">MÉTÉO & CONSEILS ─────</h3>
      <h2 className="font-title text-3xl/9 text-text sm:text-4xl/11">{quote.title}</h2>
      <p className="py-2 font-body text-lg text-text sm:text-xl">{quote.text}</p>
      <span className="flex w-fit max-w-full items-center justify-center rounded-full bg-light-gray px-3 py-2 text-center">
        {quote.advice}
      </span>
    </div>
  );
}
