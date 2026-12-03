import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import defaultImage from "../assets/images.jpeg";

import usePagination from "../helpers/navigation";
import { filterPlants } from "../services/filter";
import { sort } from "../services/sort";
import addPlant from "../services/add";

import Modal from "./Modal";
import deletePlant from "../services/delete";

const ITEMS_PER_PAGE = 9;

export default function ProductSection({
  plants = [],
  setPlants,
  loading,
  error,
  getPlants,
  setLoading,
}) {
  // MOdal stats to switch between adding and editing
  const [selectedPlant, setSelectedPlant] = useState(null);
  const [displayModal, setDisplayModal] = useState(false);
  const [categories, setCategories] = useState([]);
  const [expositions, setExpositions] = useState([]);
  const [watering, setWatering] = useState([]);
  const [criticalStock, setCriticalStock] = useState(null);

  const [filters, setFilters] = useState({
    searchTerm: "",
    category: null,
  });

  const [sortBy, setSortBy] = useState("");

  // Get unique options from the inventory

  useEffect(() => {
    setCategories(Array.from(new Set(plants.map((plant) => plant.category))));
    setExpositions(
      Array.from(new Set(plants.map((plant) => plant.exposition))),
    );
    setWatering(Array.from(new Set(plants.map((plant) => plant.watering))));
    setCriticalStock(plants.filter((plant) => plant.quantity <= 5).length);
  }, [plants]);

  // Filter plants
  const filteredResults = filterPlants(plants, filters);

  // Sort filtered plants
  const filteredPlants = sortBy
    ? sort(filteredResults, sortBy)
    : filteredResults;

  // Pagination
  const {
    currentPage,
    totalPages,
    currentItems,
    goToNextPage,
    goToPrevPage,
    goToPage,
  } = usePagination(filteredPlants, ITEMS_PER_PAGE);

  // Handle adding or modifying a new plant
  function handleSave(formData, existingPlant) {
    setLoading(true);
    if (existingPlant) {
      setPlants((prev) =>
        prev.map((plant) =>
          plant.id === existingPlant.id
            ? {
                ...plant,
                ...formData,
                quantity: Number(formData.quantity),
                price: Number(formData.price),
              }
            : plant,
        ),
      );
    } else {
      setPlants(async () => {
        await addPlant(formData);
        return await getPlants();
      });
    }

    setFilters({
      searchTerm: "",
      category: null,
    });

    setSortBy("");
    goToPage(1);

    setDisplayModal(false);
    setSelectedPlant(null);
  }

  // Search plants
  function handleSearch(e) {
    setFilters((prev) => ({
      ...prev,
      searchTerm: e.target.value,
    }));

    goToPage(1);
  }

  // Filter by category
  function handleCategory(e) {
    setFilters((prev) => ({
      ...prev,
      category: e.target.value === "All" ? null : e.target.value,
    }));

    goToPage(1);
  }

  // Sort plants
  function handleSort(e) {
    setSortBy(e.target.value);
    goToPage(1);
  }

  // Reset filters and sorting
  function resetFilters() {
    setFilters({
      searchTerm: "",
      category: null,
    });

    setSortBy("");
    goToPage(1);
  }

  return (
    <section className="w-full py-16 bg-background" id="products">
      <div className="w-11/12 mx-auto">
        {/* Section Header */}
        <header className="flex flex-col md:flex-row justify-between md:items-end gap-5 mb-10">
          <div>
            <p className="uppercase tracking-[0.2em] text-sm text-main mb-3">
              FloraDesk / Inventaire
            </p>

            <h2 className="font-title text-4xl md:text-5xl text-text">
              Notre collection
            </h2>

            <p className="font-body text-text/60 mt-3">
              Découvrez et gérez les plantes de votre pépinière.
            </p>
          </div>

          <button
            type="button"
            className="bg-main text-white px-6 py-3 rounded-full
            hover:bg-dark transition-colors w-fit cursor-pointer"
            onClick={() => setDisplayModal(true)}
          >
            + Ajouter une plante
          </button>
        </header>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-8">
          {/* Filters Sidebar */}
          <aside className="h-fit bg-white rounded-2xl p-6 border border-main/20">
            <h3 className="font-title text-3xl font-bold text-main mb-6">
              Recherche
            </h3>

            {/* Search Input */}
            <div className="flex flex-col gap-2 mb-6">
              <label
                htmlFor="search"
                className="font-body text-sm font-medium text-text"
              >
                Nom de la plante
              </label>

              <input
                type="text"
                id="search"
                value={filters.searchTerm}
                placeholder="Rechercher..."
                className="w-full p-3 rounded-xl border border-main/30
                outline-none focus:border-main transition-colors"
                onChange={handleSearch}
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-col gap-2 mb-6">
              <label
                htmlFor="category-filter"
                className="font-body text-sm font-medium text-text"
              >
                Catégorie
              </label>

              <select
                id="category-filter"
                value={filters.category ?? "All"}
                className="w-full p-3 rounded-xl border border-main/30
                bg-white outline-none focus:border-main"
                onChange={handleCategory}
              >
                <option value="All">Toutes les catégories</option>

                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Sorting */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="sort"
                className="font-body text-sm font-medium text-text"
              >
                Trier par
              </label>

              <select
                id="sort"
                value={sortBy}
                className="w-full p-3 rounded-xl border border-main/30
                bg-white outline-none focus:border-main"
                onChange={handleSort}
              >
                <option value="">Par défaut</option>
                <option value="name-asc">Nom : A - Z</option>
                <option value="name-desc">Nom : Z - A</option>
                <option value="price-asc">Prix croissant</option>
                <option value="price-desc">Prix décroissant</option>
                <option value="stock-asc">Stock croissant</option>
                <option value="stock-desc">Stock décroissant</option>
              </select>
            </div>

            {/* Reset */}
            <button
              type="button"
              className="w-full text-main text-sm underline mt-6"
              onClick={resetFilters}
            >
              Réinitialiser les filtres
            </button>
          </aside>

          {/* Products */}
          <div>
            {/* Inventory Information */}
            <div className="flex justify-between items-center mb-6">
              <p className="font-body text-sm text-text/60">
                Affichage de{" "}
                <span className="font-semibold text-main">
                  {filteredPlants.length} plantes
                </span>
              </p>

              <p className="font-body text-sm text-text/60">
                {criticalStock} stocks critiques
              </p>
            </div>

            {/* Loading / Error / Empty / Products */}
            {loading ? (
              <p className="text-center py-12 text-text/60">
                Chargement des plantes...
              </p>
            ) : error ? (
              <p className="text-center py-12 text-red-600">{error}</p>
            ) : plants.length === 0 ? (
              <p className="text-center py-12 text-text/60">
                Aucune plante disponible.
              </p>
            ) : filteredPlants.length === 0 ? (
              <p className="text-center py-12 text-text/60">
                Aucune plante ne correspond à votre recherche.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {currentItems.map((plant) => (
                  <Card
                    key={plant.id}
                    plant={plant}
                    onModify={() => {
                      setSelectedPlant(plant);
                      setDisplayModal(true);
                    }}
                    onDelete={() => {
                      deletePlant(plants, plant, setPlants);
                    }}
                  />
                ))}
              </div>
            )}

            {/* Pagination */}
            {!loading && !error && totalPages > 1 && (
              <nav
                aria-label="Pagination"
                className="flex items-center justify-center gap-2
                font-body text-text mt-10"
              >
                <button
                  type="button"
                  onClick={goToPrevPage}
                  disabled={currentPage === 1}
                  aria-label="Previous page"
                  className="flex cursor-pointer h-10 items-center gap-1
                  rounded-full bg-main px-4 text-sm font-medium text-white
                  disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowLeft size={18} />
                  Previous
                </button>

                <div className="flex items-center gap-1 rounded-full bg-black/5 p-1">
                  {Array.from({ length: totalPages }, (_, i) => {
                    const page = i + 1;
                    const isActive = page === currentPage;

                    return (
                      <button
                        type="button"
                        key={page}
                        onClick={() => goToPage(page)}
                        aria-current={isActive ? "page" : undefined}
                        className={`h-8 min-w-8 cursor-pointer rounded-full
                        px-3 text-sm font-medium transition
                        ${
                          isActive
                            ? "bg-main text-white shadow"
                            : "hover:bg-black/10"
                        }`}
                      >
                        {page}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={goToNextPage}
                  disabled={currentPage === totalPages}
                  aria-label="Next page"
                  className="flex cursor-pointer h-10 items-center gap-1
                  rounded-full bg-main px-4 text-sm font-medium text-white
                  disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <ArrowRight size={18} />
                </button>
              </nav>
            )}
          </div>
        </div>
      </div>

      {/* Add Plant Modal */}
      {displayModal && (
        <Modal
          plant={selectedPlant}
          categories={categories}
          expositions={expositions}
          watering={watering}
          onClose={() => setDisplayModal(false)}
          onSubmit={handleSave}
        />
      )}
    </section>
  );
}

// Plant Card
function Card({ plant, onModify, onDelete }) {
  const isCritical = plant.quantity <= 5;

  return (
    <article
      className="group bg-white rounded-2xl p-3
      border border-main/20 hover:border-main/60
      hover:shadow-lg transition-all duration-300"
    >
      <div className="relative w-full h-52 overflow-hidden rounded-xl">
        <img
          src={plant.image ? plant.image : defaultImage}
          alt={plant.name}
          className="w-full h-full object-cover
          group-hover:scale-105 transition-transform duration-500"
        />

        {isCritical && (
          <span
            className="absolute top-3 left-3 bg-red-600
            text-white text-xs px-3 py-1.5 rounded-full"
          >
            Stock critique
          </span>
        )}
      </div>

      <div className="py-3">
        <div className="flex justify-between items-start gap-2 mb-3">
          <h3 className="font-title text-2xl font-bold text-text">
            {plant.name}
          </h3>

          <span
            className="font-body text-xs bg-dark text-white
            px-3 py-1.5 rounded-full whitespace-nowrap"
          >
            {plant.category}
          </span>
        </div>

        <div
          className="flex justify-between items-center
          border-b border-main/20 py-2 text-sm"
        >
          <span className="text-text/60">Stock disponible</span>

          <span
            className={`font-semibold ${
              isCritical ? "text-red-600" : "text-main"
            }`}
          >
            {plant.quantity} unités
          </span>
        </div>

        <div
          className="flex justify-between items-center
          border-b border-main/20 py-2 text-sm"
        >
          <span className="text-text/60">Prix unitaire</span>

          <span className="font-semibold text-text">{plant.price} DH</span>
        </div>

        <div className="flex gap-2 mt-4">
          <button
            type="button"
            className="flex-1 py-2 rounded-full
            bg-main text-white text-sm hover:bg-dark
            transition-colors cursor-pointer"
            onClick={onModify}
          >
            Modifier
          </button>

          <button
            type="button"
            className="flex-1 py-2 rounded-full cursor-pointer
            bg-red-100 text-red-700 text-sm hover:bg-red-200"
            onClick={onDelete}
          >
            Supprimer
          </button>
        </div>
      </div>
    </article>
  );
}
