export default function SectionHeader({ eyebrow, title, description, align = "left", className = "" }) {
  const alignment = align === "center" ? "mx-auto text-center" : "";

  return (
    <div className={`max-w-3xl ${alignment} ${className}`}>
      {eyebrow ? <p className="mb-3 text-sm font-extrabold uppercase text-[var(--hn-accent)]">{eyebrow}</p> : null}
      <h2 className="text-3xl font-extrabold leading-tight text-[var(--hn-ink)] md:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-7 text-[var(--hn-muted)] md:text-lg">{description}</p> : null}
    </div>
  );
}
