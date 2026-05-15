// Color manipulation utilities
export const colorUtils = {
  hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16)
        }
      : null;
  },

  rgbToHex(r, g, b) {
    return "#" + [r, g, b].map((x) => x.toString(16).padStart(2, "0")).join("");
  },

  luminance(hex) {
    const rgb = colorUtils.hexToRgb(hex);
    if (!rgb) return 0;
    const { r, g, b } = rgb;
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  },

  isDark(hex) {
    return colorUtils.luminance(hex) < 0.5;
  },

  isLight(hex) {
    return colorUtils.luminance(hex) >= 0.5;
  },

  lighten(hex, percent) {
    const rgb = colorUtils.hexToRgb(hex);
    if (!rgb) return hex;
    const factor = 1 + percent / 100;
    return colorUtils.rgbToHex(
      Math.min(255, Math.round(rgb.r * factor)),
      Math.min(255, Math.round(rgb.g * factor)),
      Math.min(255, Math.round(rgb.b * factor))
    );
  },

  darken(hex, percent) {
    return colorUtils.lighten(hex, -percent);
  }
};
