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

export async function getCoordination(city = "casablanca") {
  const response = await axios.get(
    `https://geocoding-api.open-meteo.com/v1/search?name=${city}&countryCode=MA&format=json`,
  );
  const { longitude, latitude } = response.data.results[0];
  return { longitude, latitude };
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
