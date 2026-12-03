import { getDB, DB_STORE_NAME } from "../helpers/db";

export default async function addPlant(formData) {
  const newPlant = {
    ...formData,
    id: crypto.randomUUID(),
    quantity: Number(formData.quantity),
    price: Number(formData.price),
  };

  const db = await getDB();
  await db.put(DB_STORE_NAME, newPlant);
}
