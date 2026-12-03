import Swal from "sweetalert2";
import { getDB, DB_STORE_NAME } from "../helpers/db";

export default async function deletePlant(plant, setPlants) {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then(async (result) => {
    if (result.isConfirmed) {
      const db = await getDB();
      await db.delete(DB_STORE_NAME, plant.id);
      setPlants(await db.getAll(DB_STORE_NAME));
      Swal.fire({
        title: "Deleted!",
        text: "The plant has been deleted.",
        icon: "success",
      });
    }
  });
}
