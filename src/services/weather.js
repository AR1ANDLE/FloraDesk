import axios from "axios";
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
