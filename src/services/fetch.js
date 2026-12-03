import { useEffect, useState } from "react";
import { getDB, DB_STORE_NAME } from "../helpers/db";

export default function usePlants() {
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function getPlants() {
      try {
        const db = await getDB();
        const count = await db.count(DB_STORE_NAME);

        if (count === 0) {
          const response = await fetch("/data/data.json");
          if (!response.ok) {
            throw new Error("Impossible de charger les plantes.");
          }
          const data = await response.json();
          const transaction = db.transaction(DB_STORE_NAME, "readwrite");

          await Promise.all([
            ...data.plants.map((plant) => transaction.store.put(plant)),
            transaction.done,
          ]);
        }
        setPlants(await db.getAll(DB_STORE_NAME));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    getPlants();
  }, []);

  return { plants, loading, error, setPlants };
}
