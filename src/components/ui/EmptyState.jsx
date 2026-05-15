export default function EmptyState({ title, description, action }) {
  return (
    <div className="surface-hn grid place-items-center px-6 py-14 text-center">
      <div className="max-w-md">
        <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-lg bg-[rgba(23,107,85,0.1)] text-xl font-black text-[var(--hn-primary)]">
          HN
        </div>
        <h3 className="text-2xl font-extrabold text-[var(--hn-ink)]">{title}</h3>
        {description ? <p className="mt-3 leading-7 text-[var(--hn-muted)]">{description}</p> : null}
        {action ? <div className="mt-6">{action}</div> : null}
      </div>
    </div>
  );
}
