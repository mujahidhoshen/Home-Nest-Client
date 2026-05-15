// Array manipulation utilities
export const arrayUtils = {
  chunk(array, size) {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size));
    }
    return chunks;
  },

  flatten(array, depth = Infinity) {
    let result = [];
    for (const item of array) {
      if (Array.isArray(item) && depth > 0) {
        result = result.concat(arrayUtils.flatten(item, depth - 1));
      } else {
        result.push(item);
      }
    }
    return result;
  },

  unique(array) {
    return [...new Set(array)];
  },

  intersection(a, b) {
    return a.filter((item) => b.includes(item));
  },

  difference(a, b) {
    return a.filter((item) => !b.includes(item));
  },

  shuffle(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  },

  sample(array, size = 1) {
    return arrayUtils.shuffle(array).slice(0, size);
  },

  last(array) {
    return array[array.length - 1];
  },

  first(array) {
    return array[0];
  }
};
