import Button from "./Button.jsx";

export default function ConfirmDialog({ open, title, description, confirmLabel = "Confirm", onConfirm, onClose, loading = false }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-[rgba(21,35,31,0.45)] px-4" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
      <div className="card-hn w-full max-w-md p-6 shadow-2xl">
        <h2 id="confirm-title" className="text-2xl font-extrabold text-[var(--hn-ink)]">
          {title}
        </h2>
        <p className="mt-3 leading-7 text-[var(--hn-muted)]">{description}</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button type="button" variant="secondary" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button type="button" variant="danger" onClick={onConfirm} disabled={loading}>
            {loading ? "Working..." : confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
