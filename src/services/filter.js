export function filterPlants(plants, { searchTerm, category }) {
  if (category === "All") category = false;
  if (!searchTerm) {
    return plants.filter((plant) => {
      return category ? plant.category === category : true;
    });
  }
  return plants.filter((plant) => {
    return (
      plant.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (category ? plant.category === category : true)
    );
  });
}
