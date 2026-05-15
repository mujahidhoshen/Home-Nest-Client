import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { formatDate, formatPrice } from "../../utils/formatters.js";
import Button from "../ui/Button.jsx";

const fallbackImage = "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=80";

export default function PropertyCard({
  property,
  showDescription = true,
  showOwner = false,
  showDate = false,
  actions = null
}) {
  const id = property?._id;
  const category = property?.category || "Property";

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="card-hn group flex h-full flex-col overflow-hidden"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--hn-soft)]">
        <img
          src={property?.imageUrl || fallbackImage}
          alt={property?.propertyName || "Property listing"}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
          loading="lazy"
        />
        <span className="absolute left-4 top-4 rounded-md bg-white/90 px-3 py-1 text-xs font-extrabold uppercase text-[var(--hn-primary-dark)] shadow-sm">
          {category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="line-clamp-2 text-xl font-extrabold leading-snug text-[var(--hn-ink)]">{property?.propertyName}</h3>
            <p className="mt-2 text-sm font-bold text-[var(--hn-muted)]">{property?.location}</p>
          </div>
          <p className="shrink-0 text-right text-lg font-black text-[var(--hn-primary-dark)]">{formatPrice(property?.price, category)}</p>
        </div>

        {showDescription ? <p className="line-clamp-3 mt-4 leading-7 text-[var(--hn-muted)]">{property?.description}</p> : null}

        <div className="mt-5 grid gap-2 text-sm text-[var(--hn-muted)]">
          {showOwner ? (
            <p>
              <span className="font-bold text-[var(--hn-ink)]">Posted by:</span> {property?.userName || "Property owner"}
            </p>
          ) : null}
          {showDate ? (
            <p>
              <span className="font-bold text-[var(--hn-ink)]">Posted:</span> {formatDate(property?.postedDate || property?.createdAt)}
            </p>
          ) : null}
        </div>

        <div className="mt-auto pt-6">
          {actions ? (
            actions
          ) : (
            <Button as={Link} to={`/properties/${id}`} className="w-full">
              View Details
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
