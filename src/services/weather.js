import axios from "axios";
import { fetchWeatherApi } from "openmeteo";
import { useState, useEffect } from "react";
import citiesData from "../../public/data/cities.json";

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

export const WEATHER_QUOTES = {
  Sunny: {
    title: "Du soleil pour vos plantes",
    text: "Journée ensoleillée : arrosez tôt le matin ou en fin de journée pour limiter l'évaporation, et protégez les jeunes plants du soleil de midi.",
    advice: "Conseil : arrosage renforcé recommandé",
  },
  Cloudy: {
    title: "Un ciel couvert, idéal pour jardiner",
    text: "Les températures douces sont parfaites pour rempoter, tailler ou planter. Gardez un arrosage modéré, la terre séchera moins vite.",
    advice: "Conseil : arrosage habituel recommandé",
  },
  Fog: {
    title: "Brume matinale, humidité en hausse",
    text: "L'air humide favorise les maladies fongiques. Aérez vos serres, évitez d'arroser le feuillage et surveillez l'apparition de moisissures.",
    advice: "Conseil : arrosage réduit recommandé",
  },
  Rain: {
    title: "La pluie travaille pour vous",
    text: "Profitez de la pluie pour économiser l'eau. Vérifiez le drainage des pots et abritez les variétés sensibles à l'excès d'humidité.",
    advice: "Conseil : pas d'arrosage nécessaire",
  },
  Snow: {
    title: "Protégez vos plantes du froid",
    text: "Couvrez les plants fragiles avec un voile d'hivernage, rentrez les pots sensibles et dégagez la neige lourde des serres et des branches.",
    advice: "Conseil : arrosage suspendu, protection du gel",
  },
  Thunderstorm: {
    title: "Orage en vue, restez prudent",
    text: "Mettez à l'abri pots légers et plants fragiles, fixez les tuteurs et les filets. Attendez la fin de l'orage avant d'intervenir dans la pépinière.",
    advice: "Conseil : pas d'arrosage, sécurisez les cultures",
  },
  Unknown: {
    title: "Une météo au service de vos plantes",
    text: "Adaptez votre entretien selon les conditions climatiques du jour et anticipez les besoins en eau de votre pépinière.",
    advice: "Conseil : arrosage habituel recommandé",
  },
};
