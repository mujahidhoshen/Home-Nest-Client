import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import LoadingSpinner from "../components/ui/LoadingSpinner.jsx";
import ReviewStars from "../components/ui/ReviewStars.jsx";
import SectionHeader from "../components/ui/SectionHeader.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { reviewApi } from "../services/api.js";
import { formatDate } from "../utils/formatters.js";

export default function MyRatings() {
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError("");

    reviewApi
      .byUser(user.email)
      .then((data) => {
        if (alive) setReviews(data);
      })
      .catch((err) => {
        if (alive) setError(err.message || "Unable to load your ratings");
      })
      .finally(() => {
        if (alive) setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [user.email]);

  return (
    <section className="section-pad">
      <div className="app-container">
        <SectionHeader
          eyebrow="My ratings"
          title="Your review history, neatly organized."
          description="Every rating submitted from your account appears here with the property thumbnail, score, and review date."
        />

        <div className="mt-9">
          {loading ? (
            <LoadingSpinner label="Loading your ratings" />
          ) : error ? (
            <EmptyState title="Your ratings are unavailable" description={error} />
          ) : reviews.length ? (
            <div className="grid gap-5">
              {reviews.map((review) => (
                <article key={review._id} className="card-hn grid gap-5 overflow-hidden p-4 md:grid-cols-[220px_1fr] md:p-5">
                  <img
                    src={review.propertyThumbnail}
                    alt={review.propertyName}
                    className="aspect-[4/3] w-full rounded-lg object-cover md:h-full"
                    loading="lazy"
                  />
                  <div className="min-w-0">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h2 className="text-xl font-black text-[var(--hn-ink)]">{review.propertyName}</h2>
                        <p className="mt-1 text-sm font-bold text-[var(--hn-muted)]">Reviewed by {review.reviewerName}</p>
                      </div>
                      <ReviewStars rating={review.rating} />
                    </div>
                    <p className="mt-4 leading-7 text-[var(--hn-muted)]">{review.reviewText}</p>
                    <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-sm font-bold text-[var(--hn-muted)]">{formatDate(review.reviewDate || review.createdAt)}</p>
                      <Button as={Link} to={`/properties/${review.propertyId}`} variant="secondary" className="sm:w-fit">
                        View Property
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState
              title="No ratings yet"
              description="Open a property details page to leave your first review."
              action={
                <Button as={Link} to="/properties">
                  Browse Properties
                </Button>
              }
            />
          )}
        </div>
      </div>
    </section>
  );
}
