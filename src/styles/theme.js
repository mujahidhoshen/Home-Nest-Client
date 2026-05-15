// Tailwind CSS configuration utilities
export const colors = {
  primary: "hsl(var(--primary, 346 77% 50%))",
  secondary: "hsl(var(--secondary, 37 92% 50%))",
  accent: "hsl(var(--accent, 257 80% 60%))",
  neutral: "hsl(var(--neutral, 229 13% 43%))",
  success: "#10b981",
  error: "#ef4444",
  warning: "#f59e0b",
  info: "#3b82f6"
};

export const spacing = {
  xs: "0.25rem",
  sm: "0.5rem",
  md: "1rem",
  lg: "1.5rem",
  xl: "2rem",
  "2xl": "2.5rem",
  "3xl": "3rem"
};

export const shadows = {
  sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
  md: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
  lg: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
  xl: "0 20px 25px -5px rgb(0 0 0 / 0.1)"
};

export const borderRadius = {
  none: "0",
  sm: "0.125rem",
  md: "0.375rem",
  lg: "0.5rem",
  xl: "0.75rem",
  full: "9999px"
};

// Responsive utility helpers
export const responsive = {
  mobile: "@media (max-width: 640px)",
  tablet: "@media (min-width: 641px) and (max-width: 1024px)",
  desktop: "@media (min-width: 1025px)"
};

// Animation configurations
export const animations = {
  fadeIn: {
    duration: 0.3,
    timingFunction: "ease-in"
  },
  slideIn: {
    duration: 0.4,
    timingFunction: "ease-out"
  },
  bounceIn: {
    duration: 0.6,
    timingFunction: "cubic-bezier(0.68, -0.55, 0.265, 1.55)"
  }
};
