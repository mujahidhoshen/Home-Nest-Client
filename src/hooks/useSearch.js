// Custom hook for managing search and filtering
import { useState, useCallback } from "react";

export function useSearch(items = [], searchFn) {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState(items);

  const handleSearch = useCallback(
    (term) => {
      setSearchTerm(term);
      if (!term) {
        setResults(items);
      } else {
        const filtered = searchFn ? searchFn(items, term) : items.filter((item) =>
          item.toString().toLowerCase().includes(term.toLowerCase())
        );
        setResults(filtered);
      }
    },
    [items, searchFn]
  );

  const clearSearch = useCallback(() => {
    setSearchTerm("");
    setResults(items);
  }, [items]);

  return {
    searchTerm,
    results,
    handleSearch,
    clearSearch,
    hasResults: results.length > 0
  };
}
