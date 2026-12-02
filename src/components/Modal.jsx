import { X } from "lucide-react";
import usePlants from "../services/fetch";
import { validateFields, validateForm } from "../services/validation";

const inputClass =
  "w-full p-3 rounded-xl border border-main/30 bg-white font-body text-text outline-none focus:border-main placeholder:text-soft-gray";
const labelClass = "font-body text-sm font-medium text-text";

export default function Modal({ onClose = () => {}, onSubmit = () => {} }) {
  // get options
  const { plants } = usePlants();
  const expositions = Array.from(
    new Set(plants.map((plant) => plant.exposition)),
  );
  const categories = Array.from(new Set(plants.map((plant) => plant.category)));
  const watering = Array.from(new Set(plants.map((plant) => plant.watering)));

  function handleSubmit(e) {
    e.preventDefault();
    const formData = Object.fromEntries(new FormData(e.currentTarget));
    if (validateForm(formData)) {
      onSubmit(formData);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
        className="flex max-h-full w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-main/20 bg-white"
      >
        <header className="flex items-start justify-between gap-4 border-b border-main/20 px-6 py-5">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-main">
              FloraDesk / Inventaire
            </p>
            <h2
              id="modal-title"
              className="font-title text-3xl font-bold text-text"
            >
              Ajouter une plante
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-light text-main hover:bg-muted"
          >
            <X size={18} />
          </button>
        </header>

        <div className="grid grid-cols-1 gap-5 overflow-y-auto px-6 py-6 sm:grid-cols-2">
          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="name" className={labelClass}>
              Nom
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Ex : Monstera"
              className={inputClass}
              onChange={validateFields}
            />
          </div>

          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="scientificName" className={labelClass}>
              Nom scientifique
            </label>
            <input
              type="text"
              id="scientificName"
              name="scientificName"
              placeholder="Ex : Monstera deliciosa"
              className={`${inputClass} italic`}
              onChange={validateFields}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="category" className={labelClass}>
              Catégorie
            </label>
            <select
              name="category"
              id="category"
              onChange={validateFields}
              className="w-full p-3 rounded-xl border border-main/30 bg-white font-body text-text outline-none focus:border-main cursor-pointer"
            >
              {categories.map((category) => {
                return (
                  <option key={category} value={category}>
                    {category}
                  </option>
                );
              })}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="exposition" className={labelClass}>
              Exposition
            </label>
            <select
              onChange={validateFields}
              name="exposition"
              id="exposition"
              className="w-full p-3 rounded-xl border border-main/30 bg-white font-body text-text outline-none focus:border-main cursor-pointer"
            >
              {expositions.map((exposition) => {
                return (
                  <option key={exposition} value={exposition}>
                    {exposition}
                  </option>
                );
              })}
            </select>
          </div>

          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="watering" className={labelClass}>
              Arrosage
            </label>
            <select
              name="watering"
              id="watering"
              onChange={validateFields}
              className="w-full p-3 rounded-xl border border-main/30 bg-white font-body text-text outline-none focus:border-main cursor-pointer"
            >
              {watering.map((water) => {
                return (
                  <option key={water} value={water}>
                    {water}
                  </option>
                );
              })}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="quantity" className={labelClass}>
              Quantité en stock
            </label>
            <input
              onChange={validateFields}
              type="number"
              min="0"
              id="quantity"
              name="quantity"
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="price" className={labelClass}>
              Prix unitaire (DH)
            </label>
            <input
              type="number"
              min="0"
              onChange={validateFields}
              step="0.01"
              id="price"
              name="price"
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="image" className={labelClass}>
              Image (URL) -- Optionel
            </label>
            <input
              type="text"
              onChange={validateFields}
              id="image"
              name="image"
              placeholder="https://..."
              className={inputClass}
            />
          </div>
        </div>

        <footer className="flex flex-col-reverse gap-3 border-t border-main/20 bg-light/40 px-6 py-4 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-main/30 bg-white px-6 py-3 font-body text-sm font-medium text-text hover:bg-light"
          >
            Annuler
          </button>
          <button
            type="submit"
            className="rounded-full bg-main px-6 py-3 font-body text-sm font-medium text-white hover:bg-dark"
          >
            Enregistrer la plante
          </button>
        </footer>
      </form>
    </div>
  );
}
