// Custom hook for managing document title
import { useEffect } from "react";

export function useDocumentTitle(title) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title ? `${title} - HomeNest` : "HomeNest";

    return () => {
      document.title = previousTitle;
    };
  }, [title]);
}
