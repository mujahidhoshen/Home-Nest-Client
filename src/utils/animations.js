// Animation utilities
export const animationClasses = {
  fadeIn: "animate-in fade-in duration-300",
  fadeOut: "animate-out fade-out duration-300",
  slideInLeft: "animate-in slide-in-from-left duration-300",
  slideInRight: "animate-in slide-in-from-right duration-300",
  slideInUp: "animate-in slide-in-from-bottom duration-300",
  slideInDown: "animate-in slide-in-from-top duration-300",
  zoomIn: "animate-in zoom-in duration-300",
  bounce: "animate-bounce",
  pulse: "animate-pulse",
  spin: "animate-spin"
};

// Transition utilities
export const transitionClasses = {
  default: "transition-all duration-300",
  fast: "transition-all duration-150",
  slow: "transition-all duration-500",
  color: "transition-colors duration-300",
  opacity: "transition-opacity duration-300",
  transform: "transition-transform duration-300"
};

// Hover effects
export const hoverClasses = {
  lift: "hover:-translate-y-1 hover:shadow-lg",
  scale: "hover:scale-105",
  brightness: "hover:brightness-110",
  opacity: "hover:opacity-80",
  underline: "hover:underline"
};

// Focus utilities
export const focusClasses = {
  outline: "focus:outline-none focus:ring-2 focus:ring-offset-2",
  shadow: "focus:shadow-lg",
  scale: "focus:scale-105"
};
