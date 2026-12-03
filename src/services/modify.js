import { getDB, DB_STORE_NAME } from "../helpers/db";

export default async function modifyPlant(plant) {
  const db = await getDB();
  await db.put(DB_STORE_NAME, plant);
  return plant;
}
