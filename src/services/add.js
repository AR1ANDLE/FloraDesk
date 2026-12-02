export default function addPlant(plants, formData) {
  const newPlant = {
    ...formData,
    id: crypto.randomUUID(),
    quantity: Number(formData.quantity),
    price: Number(formData.price),
  };

  return [...plants, newPlant];
}
