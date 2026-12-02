export function filterPlants(plants, { searchTerm, categorie }) {
  if (categorie === "All") categorie = false;
  if (!searchTerm) {
    return plants.filter((plant) => {
      return categorie ? plant.categorie === categorie : true;
    });
  }
  return plants.filter((plant) => {
    return (
      plant.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (categorie ? plant.categorie === categorie : true)
    );
  });
}
