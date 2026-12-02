export function sort(plants, option) {
  const sorted = [...plants];
  if (option === "price-asc") {
    return sorted.sort((plant, item) => plant.price - item.price);
  }
  if (option === "price-desc") {
    return sorted.sort((plant, item) => item.price - plant.price);
  }
  if (option === "name-asc") {
    return sorted.sort((plant, item) => plant.name.localeCompare(item.name));
  }
  if (option === "name-desc") {
    return sorted.sort((plant, item) => item.name.localeCompare(plant.name));
  }
  if (option === "stock-asc") {
    return sorted.sort((plant, item) => plant.quantity - item.quantity);
  }
  if (option === "stock-desc") {
    return sorted.sort((plant, item) => item.quantity - plant.quantity);
  }
}
