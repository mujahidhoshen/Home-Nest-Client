export default function InputField({ label, id, error, className = "", ...props }) {
  return (
    <label className={`block ${className}`} htmlFor={id}>
      <span className="mb-2 block text-sm font-bold text-[var(--hn-ink)]">{label}</span>
      <input id={id} className="input-hn" aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...props} />
      {error ? (
        <span id={`${id}-error`} className="mt-2 block text-sm font-semibold text-red-700">
          {error}
        </span>
      ) : null}
    </label>
  );
}
