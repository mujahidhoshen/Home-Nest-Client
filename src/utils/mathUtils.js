// Math and calculation utilities
export const mathUtils = {
  roundTo(value, decimals = 2) {
    return Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
  },

  percentage(part, whole) {
    return (part / whole) * 100;
  },

  percentageChange(oldValue, newValue) {
    return ((newValue - oldValue) / oldValue) * 100;
  },

  clamp(value, min, max) {
    return Math.max(min, Math.min(value, max));
  },

  lerp(a, b, t) {
    return a + (b - a) * t;
  },

  random(min = 0, max = 1) {
    return Math.random() * (max - min) + min;
  },

  randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },

  distance(x1, y1, x2, y2) {
    return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
  }
};
