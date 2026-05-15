// Custom hook for detecting scroll position
import { useState, useEffect } from "react";

export function useScroll() {
  const [scroll, setScroll] = useState({ x: 0, y: 0 });

  useEffect(() => {
    function handleScroll() {
      setScroll({
        x: window.scrollX || window.pageXOffset,
        y: window.scrollY || window.pageYOffset
      });
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return scroll;
}
