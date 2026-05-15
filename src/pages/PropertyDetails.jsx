import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Button from "../components/ui/Button.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import LoadingSpinner from "../components/ui/LoadingSpinner.jsx";
import ReviewStars from "../components/ui/ReviewStars.jsx";
import SelectField from "../components/ui/SelectField.jsx";
import TextareaField from "../components/ui/TextareaField.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { propertyApi, reviewApi } from "../services/api.js";
import { formatDate, formatPrice, initials } from "../utils/formatters.js";

const ratingOptions = [
  { value: "5", label: "5 stars" },
  { value: "4", label: "4 stars" },
  { value: "3", label: "3 stars" },
  { value: "2", label: "2 stars" },
  { value: "1", label: "1 star" }
];

export default function PropertyDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [property, setProperty] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewLoading, setReviewLoading] = useState(false);
  const [error, setError] = useState("");
  const [reviewError, setReviewError] = useState("");
  const [form, setForm] = useState({ rating: "5", reviewText: "" });

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError("");
    setReviewError("");
    setProperty(null);
    setReviews([]);

    async function loadDetails() {
      try {
        const propertyData = await propertyApi.byId(id);
        if (!alive) return;
        setProperty(propertyData);

        try {
          const reviewData = await reviewApi.byProperty(id);
          if (alive) setReviews(reviewData);
        } catch (err) {
          if (alive) setReviewError(err.message || "Unable to load reviews");
        }
      } catch (err) {
        if (alive) setError(err.message || "Unable to load property details");
      } finally {
        if (alive) setLoading(false);
      }
    }

    loadDetails();

    return () => {
      alive = false;
    };
  }, [id]);

  const averageRating = useMemo(() => {
    if (!reviews.length) return 0;
    return Math.round((reviews.reduce((sum, review) => sum + Number(review.rating || 0), 0) / reviews.length) * 10) / 10;
  }, [reviews]);

  const isOwner = property?.userEmail?.toLowerCase() === user.email?.toLowerCase();

  const handleReviewSubmit = async (event) => {
    event.preventDefault();
    if (!form.reviewText.trim()) {
      toast.error("Please write a short review");
      return;
    }

    if (form.reviewText.trim().length > 500) {
      toast.error("Reviews must be 500 characters or fewer");
      return;
    }

    setReviewLoading(true);
    try {
      const result = await reviewApi.create({
        propertyId: property._id,
        rating: Number(form.rating),
        reviewText: form.reviewText.trim()
      });

      setReviews((current) => [result.review, ...current]);
      setForm({ rating: "5", reviewText: "" });
      toast.success("Review submitted successfully");
    } catch (err) {
      toast.error(err.message || "Unable to submit review");
    } finally {
      setReviewLoading(false);
    }
  };

  if (loading) return <LoadingSpinner label="Loading property details" fullPage />;

  if (error || !property) {
    return (
      <section className="section-pad">
        <div className="app-container">
          <EmptyState title="Property details are unavailable" description={error || "This property could not be found."} />
        </div>
      </section>
    );
  }

  return (
    <section className="section-pad">
      <div className="app-container">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="card-hn overflow-hidden">
            <img src={property.imageUrl} alt={property.propertyName} className="aspect-[16/10] w-full object-cover" />
          </div>

          <aside className="card-hn p-6 md:p-7">
            <span className="rounded-md bg-[rgba(23,107,85,0.1)] px-3 py-1 text-sm font-extrabold uppercase text-[var(--hn-primary-dark)]">
              {property.category}
            </span>
            <h1 className="mt-5 text-3xl font-black leading-tight text-[var(--hn-ink)] md:text-4xl">{property.propertyName}</h1>
            <p className="mt-3 text-lg font-bold text-[var(--hn-muted)]">{property.location}</p>
            <p className="mt-5 text-3xl font-black text-[var(--hn-primary-dark)]">{formatPrice(property.price, property.category)}</p>

            <div className="mt-6 grid gap-3 border-y border-[var(--hn-line)] py-5 text-sm text-[var(--hn-muted)]">
              <p>
                <span className="font-bold text-[var(--hn-ink)]">Posted:</span> {formatDate(property.postedDate || property.createdAt)}
              </p>
              <p>
                <span className="font-bold text-[var(--hn-ink)]">Updated:</span> {formatDate(property.updatedAt)}
              </p>
              <div className="flex items-center gap-3 pt-2">
                {property.userPhoto ? (
                  <img src={property.userPhoto} alt={property.userName || "Property owner"} className="h-12 w-12 rounded-lg object-cover" />
                ) : (
                  <span className="grid h-12 w-12 place-items-center rounded-lg bg-[var(--hn-soft)] font-black text-[var(--hn-primary)]">
                    {initials(property.userName || property.userEmail)}
                  </span>
                )}
                <div className="min-w-0">
                  <p className="truncate font-extrabold text-[var(--hn-ink)]">{property.userName || "Property owner"}</p>
                  <p className="truncate text-sm text-[var(--hn-muted)]">{property.userEmail}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              {isOwner ? (
                <Button as={Link} to={`/update-property/${property._id}`}>
                  Update Property
                </Button>
              ) : null}
              <Button as={Link} to="/properties" variant="secondary">
                Back to Listings
              </Button>
            </div>
          </aside>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
          <article className="card-hn p-6 md:p-7">
            <p className="text-sm font-extrabold uppercase text-[var(--hn-accent)]">Property overview</p>
            <h2 className="mt-3 text-2xl font-black text-[var(--hn-ink)]">Description</h2>
            <p className="mt-4 whitespace-pre-line leading-8 text-[var(--hn-muted)]">{property.description}</p>
          </article>

          <aside className="surface-hn p-6">
            <p className="text-sm font-extrabold uppercase text-[var(--hn-accent)]">Community score</p>
            <div className="mt-4 flex items-center justify-between gap-4">
              <ReviewStars rating={Math.round(averageRating)} />
              <span className="text-sm font-bold text-[var(--hn-muted)]">{reviews.length} reviews</span>
            </div>
          </aside>
        </div>

        <section className="mt-12">
          <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
            <form className="card-hn h-fit p-6 md:p-7" onSubmit={handleReviewSubmit}>
              <p className="text-sm font-extrabold uppercase text-[var(--hn-accent)]">Ratings & Reviews</p>
              <h2 className="mt-3 text-2xl font-black text-[var(--hn-ink)]">Leave thoughtful feedback.</h2>
              <p className="mt-3 leading-7 text-[var(--hn-muted)]">Reviews help future visitors understand the property beyond the listing facts.</p>

              <div className="mt-6 grid gap-5">
                <SelectField
                  id="rating"
                  name="rating"
                  label="Rating"
                  options={ratingOptions}
                  value={form.rating}
                  onChange={(event) => setForm((current) => ({ ...current, rating: event.target.value }))}
                />
                <TextareaField
                  id="reviewText"
                  name="reviewText"
                  label="Review"
                  value={form.reviewText}
                  onChange={(event) => setForm((current) => ({ ...current, reviewText: event.target.value }))}
                  maxLength={500}
                  placeholder="Share a concise note about the property, location, or listing quality."
                />
                <Button type="submit" disabled={reviewLoading}>
                  {reviewLoading ? "Submitting..." : "Submit Review"}
                </Button>
              </div>
            </form>

            <div className="grid gap-4">
              {reviews.length ? (
                reviews.map((review) => (
                  <article key={review._id} className="surface-hn p-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="font-extrabold text-[var(--hn-ink)]">{review.reviewerName}</h3>
                        <p className="mt-1 text-sm text-[var(--hn-muted)]">{formatDate(review.reviewDate || review.createdAt)}</p>
                      </div>
                      <ReviewStars rating={review.rating} />
                    </div>
                    <p className="mt-4 leading-7 text-[var(--hn-muted)]">{review.reviewText}</p>
                  </article>
                ))
              ) : reviewError ? (
                <EmptyState title="Reviews are unavailable" description={reviewError} />
              ) : (
                <EmptyState title="No reviews yet" description="Be the first to leave a helpful rating for this property." />
              )}
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
