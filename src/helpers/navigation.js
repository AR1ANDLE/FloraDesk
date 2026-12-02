import { useState } from "react";

export function toProduct() {
  window.location.href = "#products";
}

export default function usePagination(items, itemsPerPage) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(items.length / itemsPerPage));
  const start = (currentPage - 1) * itemsPerPage;
  const currentItems = items.slice(start, start + itemsPerPage);

  const goToNextPage = () =>
    setCurrentPage((prev) => Math.min(totalPages, prev + 1));
  const goToPrevPage = () => setCurrentPage((prev) => Math.max(1, prev - 1));
  const goToPage = (page) => setCurrentPage(page);

  return {
    currentPage,
    totalPages,
    currentItems,
    goToNextPage,
    goToPrevPage,
    goToPage,
  };
}
