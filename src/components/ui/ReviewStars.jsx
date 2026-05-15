export default function ReviewStars({ rating = 0, label = true }) {
  const safeRating = Math.max(0, Math.min(5, Number(rating) || 0));

  return (
    <div className="flex items-center gap-2" aria-label={`${safeRating} out of 5 stars`}>
      <div className="flex text-lg leading-none text-[var(--hn-accent)]" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, index) => (
          <span key={index}>{index < safeRating ? "★" : "☆"}</span>
        ))}
      </div>
      {label ? <span className="text-sm font-bold text-[var(--hn-muted)]">{safeRating}/5</span> : null}
    </div>
  );
}
