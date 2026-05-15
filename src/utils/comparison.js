// Comparison and equality utilities
export const comparison = {
  deepEqual(a, b) {
    if (a === b) return true;

    if (typeof a !== "object" || a === null || typeof b !== "object" || b === null) {
      return false;
    }

    const keysA = Object.keys(a);
    const keysB = Object.keys(b);

    if (keysA.length !== keysB.length) return false;

    for (const key of keysA) {
      if (!keysB.includes(key)) return false;
      if (!comparison.deepEqual(a[key], b[key])) return false;
    }

    return true;
  },

  shallowEqual(a, b) {
    if (a === b) return true;
    
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);

    if (keysA.length !== keysB.length) return false;

    for (const key of keysA) {
      if (a[key] !== b[key]) return false;
    }

    return true;
  },

  arrayEqual(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b)) return false;
    if (a.length !== b.length) return false;
    return a.every((item, index) => comparison.deepEqual(item, b[index]));
  }
};
