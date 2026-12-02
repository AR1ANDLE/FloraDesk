import { X } from "lucide-react";
import { validateFields, validateForm } from "../services/validation";
import Swal from "sweetalert2";

const inputClass =
  "w-full p-3 rounded-xl border border-main/30 bg-white font-body text-text outline-none focus:border-main placeholder:text-soft-gray";

const selectClass =
  "w-full p-3 rounded-xl border border-main/30 bg-white font-body text-text outline-none focus:border-main cursor-pointer";

const labelClass = "font-body text-sm font-medium text-text";

const DISABLED = "bg-gray-100 text-gray-500 !cursor-not-allowed opacity-70";

// Toast
const Toast = Swal.mixin({
  toast: true,
  position: "bottom-end",
  iconColor: "green",
  customClass: {
    popup: "colored-toast",
  },
  showConfirmButton: false,
  timer: 1500,
  timerProgressBar: true,
});

export default function Modal({
  plant = null,
  categories = [],
  expositions = [],
  watering = [],
  onClose = () => {},
  onSubmit = () => {},
}) {
  const isEditing = Boolean(plant);

  function handleSubmit(e) {
    e.preventDefault();

    const formData = Object.fromEntries(new FormData(e.currentTarget));

    if (isEditing) {
      formData.category = plant.category;
      formData.exposition = plant.exposition;
      formData.watering = plant.watering;
    }

    if (validateForm(formData)) {
      onSubmit(formData, plant);
      (async () => {
        await Toast.fire({
          icon: "success",
          title: "Success",
        });
      })();
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <form
        key={plant?.id ?? "new"}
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
              {isEditing ? "Modifier une plante" : "Ajouter une plante"}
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
              defaultValue={plant?.name ?? ""}
              className={`${inputClass} ${isEditing ? DISABLED : ""}`}
              onChange={validateFields}
              required
              readOnly={isEditing}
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
              defaultValue={plant?.scientificName ?? ""}
              className={`${inputClass} italic ${isEditing ? DISABLED : ""}`}
              onChange={validateFields}
              required
              readOnly={isEditing}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="category" className={labelClass}>
              Catégorie
            </label>

            <select
              name="category"
              id="category"
              className={`${selectClass}`}
              onChange={validateFields}
              defaultValue={plant?.category ?? ""}
              required
            >
              <option value="" disabled>
                Choisir une catégorie
              </option>

              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="exposition" className={labelClass}>
              Exposition
            </label>

            <select
              name="exposition"
              id="exposition"
              className={`${selectClass} ${isEditing ? DISABLED : ""}`}
              onChange={validateFields}
              defaultValue={plant?.exposition ?? ""}
              required
              disabled={isEditing}
            >
              <option value="" disabled>
                Choisir une exposition
              </option>

              {expositions.map((exposition) => (
                <option key={exposition} value={exposition}>
                  {exposition}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="watering" className={labelClass}>
              Arrosage
            </label>

            <select
              name="watering"
              id="watering"
              className={`${selectClass} ${isEditing ? DISABLED : ""}`}
              onChange={validateFields}
              defaultValue={plant?.watering ?? ""}
              required
              disabled={isEditing}
            >
              <option value="" disabled>
                Choisir un niveau d'arrosage
              </option>

              {watering.map((water) => (
                <option key={water} value={water}>
                  {water}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="quantity" className={labelClass}>
              Quantité en stock
            </label>

            <input
              type="number"
              min="0"
              step="1"
              id="quantity"
              name="quantity"
              placeholder="Ex : 25"
              defaultValue={plant?.quantity ?? ""}
              className={inputClass}
              onChange={validateFields}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="price" className={labelClass}>
              Prix unitaire (DH)
            </label>

            <input
              type="number"
              min="0"
              step="0.01"
              id="price"
              name="price"
              placeholder="Ex : 49.50"
              defaultValue={plant?.price ?? ""}
              className={inputClass}
              onChange={validateFields}
              required
            />
          </div>

          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="image" className={labelClass}>
              Image (URL) — Optionnel
            </label>

            <input
              type="url"
              id="image"
              name="image"
              placeholder="https://..."
              defaultValue={plant?.image ?? ""}
              className={`${inputClass} ${isEditing ? DISABLED : ""}`}
              onChange={validateFields}
              readOnly={isEditing}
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
            {isEditing
              ? "Enregistrer les modifications"
              : "Enregistrer la plante"}
          </button>
        </footer>
      </form>
    </div>
  );
}
