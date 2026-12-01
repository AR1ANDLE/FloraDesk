import axios from "axios";
import { fetchWeatherApi } from "openmeteo";
import { useState, useEffect } from "react";
import citiesData from "../data/cities.json";

export function useCities() {
  const [cities, setCities] = useState([]);
  useEffect(() => {
    setCities(citiesData.cities.data);
  }, []);
  return { cities };
}

export async function getCoordination(city) {
  const response = await axios.get(
    "https://geocoding-api.open-meteo.com/v1/search",
    {
      params: { name: city, countryCode: "MA", format: "json", language: "fr" },
    },
  );
  const result = response.data.results?.[0];
  if (!result) throw new Error("City not found");
  return { latitude: result.latitude, longitude: result.longitude };
}

export async function fetchWeather(latitude, longitude) {
  const responses = await fetchWeatherApi(
    "https://api.open-meteo.com/v1/forecast",
    { latitude, longitude, current: ["temperature_2m", "weather_code"] },
  );
  const current = responses[0].current();
  return {
    temp: Number(current.variables(0).value().toFixed(1)),
    code: current.variables(1).value(),
  };
}

export function weatherCodes(code) {
  if (code === 0 || code === 1) return { condition: "Sunny", img: "clear-day" };
  if (code === 2 || code === 3) return { condition: "Cloudy", img: "cloudy" };
  if (code === 45 || code === 48) return { condition: "Fog", img: "fog" };
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82))
    return { condition: "Rain", img: "rain" };
  if ((code >= 71 && code <= 77) || code === 85 || code === 86)
    return { condition: "Snow", img: "snow" };
  if (code >= 95)
    return { condition: "Thunderstorm", img: "extreme-thunderstorms" };
  return { condition: "Unknown", img: "not-available" };
}
