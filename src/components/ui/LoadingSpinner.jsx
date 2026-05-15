export default function LoadingSpinner({ label = "Loading", fullPage = false }) {
  return (
    <div className={`grid place-items-center ${fullPage ? "min-h-[60vh]" : "py-16"}`} role="status" aria-live="polite">
      <div className="text-center">
        <span className="loading loading-spinner loading-lg text-[var(--hn-primary)]" aria-hidden="true" />
        <p className="mt-4 text-sm font-bold text-[var(--hn-muted)]">{label}</p>
      </div>
    </div>
  );
}
