"use client";

import { useState } from "react";
import { useApi } from "./use-api";

// State for a paginated list. Changing a filter returns to the first page.
export function useList(path, initialFilters = {}) {
  const [filters, setFilters] = useState(initialFilters);
  const [page, setPage] = useState(1);

  const params = new URLSearchParams(
    Object.entries({ ...filters, page }).filter(([, value]) => value)
  );
  const result = useApi(`${path}${path.includes("?") ? "&" : "?"}${params}`);

  // The last row of a page can disappear after an action, so step back.
  const lastPage = result.meta?.totalPages;
  if (lastPage && page > lastPage && result.meta.page === page) setPage(lastPage);

  return {
    ...result,
    filters,
    hasFilters: Object.values(filters).some(Boolean),
    setFilter(name, value) {
      setFilters((current) => ({ ...current, [name]: value }));
      setPage(1);
    },
    setPage,
  };
}
