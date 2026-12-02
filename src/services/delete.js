import Swal from "sweetalert2";

export default function deletePlant(plants, plant, setPlants) {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      const updatedPlants = plants.filter((item) => item.id !== plant.id);

      setPlants(updatedPlants);

      Swal.fire({
        title: "Deleted!",
        text: "The plant has been deleted.",
        icon: "success",
      });
    }
  });
}
