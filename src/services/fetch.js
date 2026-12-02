import { useEffect, useState } from "react";

export default function usePlants() {
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function getPlants() {
      try {
        const response = await fetch("../../public/data/data.json");

        if (!response.ok) {
          throw new Error("Impossible de charger les plantes.");
        }

        const data = await response.json();
        setPlants(data.plants);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    getPlants();
  }, []);

  return { plants, loading, error };
}
