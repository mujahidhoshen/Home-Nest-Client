// Custom hook for managing filter state
import { useState, useCallback } from "react";

export function useFilter(items = [], filterFn) {
  const [filters, setFilters] = useState({});
  const [results, setResults] = useState(items);

  const applyFilter = useCallback(
    (filterKey, filterValue) => {
      const newFilters = { ...filters, [filterKey]: filterValue };
      setFilters(newFilters);

      if (filterFn) {
        const filtered = filterFn(items, newFilters);
        setResults(filtered);
      }
    },
    [items, filters, filterFn]
  );

  const removeFilter = useCallback(
    (filterKey) => {
      const newFilters = { ...filters };
      delete newFilters[filterKey];
      setFilters(newFilters);

      if (filterFn) {
        const filtered = filterFn(items, newFilters);
        setResults(filtered);
      }
    },
    [items, filters, filterFn]
  );

  const clearFilters = useCallback(() => {
    setFilters({});
    setResults(items);
  }, [items]);

  return {
    filters,
    results,
    applyFilter,
    removeFilter,
    clearFilters,
    hasActiveFilters: Object.keys(filters).length > 0
  };
}
