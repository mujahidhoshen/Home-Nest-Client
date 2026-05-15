const variants = {
  primary: "btn-primary-hn",
  secondary: "btn-secondary-hn",
  danger: "btn-danger-hn",
  ghost: "border border-transparent bg-transparent text-[var(--hn-ink)] hover:bg-[rgba(23,107,85,0.08)]"
};

const sizes = {
  md: "",
  sm: "min-h-0 px-3 py-2 text-sm",
  lg: "px-5 py-4"
};

export function buttonClasses({ variant = "primary", size = "md", className = "" } = {}) {
  return `btn-hn ${variants[variant] || variants.primary} ${sizes[size] || ""} ${className}`.trim();
}

export default function Button({ as: Component = "button", variant = "primary", size = "md", className = "", ...props }) {
  return <Component className={buttonClasses({ variant, size, className })} {...props} />;
}
