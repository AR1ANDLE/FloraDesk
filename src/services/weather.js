import axios from "axios";
import { fetchWeatherApi } from "openmeteo";
import { useState, useEffect } from "react";

export function useCities() {
  const [cities, setCities] = useState([]);

  useEffect(() => {
    async function fetchCities() {
      const response = await fetch("/src/data/cities.json");
      const data = await response.json();
      setCities(data.cities.data);
    }
    fetchCities();
  }, []);

  return { cities };
}

export async function getCoordination(city) {
  try {
    const response = await axios.get(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&countryCode=MA&format=json`,
    );
    const { longitude, latitude } = response.data.results[0];
    return { longitude, latitude };
  } catch {
    return false;
  }
}

export async function fetchWeather(latitude, longitude) {
  const params = {
    latitude,
    longitude,
    current: ["temperature_2m", "weather_code"],
  };
  const responses = await fetchWeatherApi(
    "https://api.open-meteo.com/v1/forecast",
    params,
  );
  const current = responses[0].current();
  return {
    temp: current.variables(0).value().toFixed(2),
    code: current.variables(1).value(),
  };
}

export async function weatherCodes(code) {
  let weather = {
    condition: "Unknown",
    img: "not-available",
  };

  if (code === 0 || code === 1) {
    weather.condition = "Sunny";
    weather.img = "clear-day";
  } else if (code === 2 || code === 3) {
    weather.condition = "Cloudy";
    weather.img = "cloudy";
  } else if (code === 45 || code === 48) {
    weather.condition = "Fog";
    weather.img = "fog";
  } else if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    weather.condition = "Rain";
    weather.img = "rain";
  } else if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    weather.condition = "Snow";
    weather.img = "snow";
  } else if (code >= 95) {
    weather.condition = "Thunderstorm";
    weather.img = "extreme-thunderstorms";
  }

  return weather;
}
