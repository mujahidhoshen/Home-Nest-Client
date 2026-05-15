// Class name utilities for conditional styling
export function classNames(...classes) {
  return classes
    .flat()
    .filter(Boolean)
    .join(" ");
}

// Conditional class helper
export function conditionalClass(condition, className) {
  return condition ? className : "";
}

// Merge Tailwind classes intelligently
export function mergeClasses(...classes) {
  return classes.filter((c) => c && typeof c === "string").join(" ");
}

// Create a styled component inline
export function createStyle(baseClass, variants = {}, condition = {}) {
  let className = baseClass;

  for (const [variant, classList] of Object.entries(variants)) {
    if (condition[variant]) {
      className += ` ${classList}`;
    }
  }

  return className;
}
