import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import PropertyCard from "../components/property/PropertyCard.jsx";
import Button from "../components/ui/Button.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import LoadingSpinner from "../components/ui/LoadingSpinner.jsx";
import SectionHeader from "../components/ui/SectionHeader.jsx";
import { propertyApi } from "../services/api.js";

const slides = [
  {
    title: "Find a place that fits the life you are building.",
    copy: "Browse refined homes, city apartments, land, and commercial spaces with clear details and calm decision-making.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=80"
  },
  {
    title: "List properties with clarity and polish.",
    copy: "Owners can publish listings, update information, and manage their portfolio from a focused private dashboard.",
    image: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1800&q=80"
  },
  {
    title: "Review real spaces with real context.",
    copy: "Authenticated users can rate properties, leave helpful feedback, and track every review in one place.",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=80"
  }
];

const strengths = [
  ["Curated details", "Every card highlights the essentials first: location, price, category, and owner context."],
  ["Private owner tools", "Authenticated sellers and landlords can add, update, and delete their own listings."],
  ["Trusted feedback", "Ratings and reviews bring community insight into the property discovery process."]
];

const categories = [
  {
    name: "City Rentals",
    image: "https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Family Homes",
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Commercial Spaces",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80"
  }
];

const steps = [
  ["Search", "Filter by name and sort listings using backend-powered queries."],
  ["Inspect", "Open protected details with full photos, owner information, and listing context."],
  ["Review", "Share ratings after login and keep a personal history of your feedback."]
];

export default function Home() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;

    propertyApi
      .featured()
      .then((data) => {
        if (alive) setProperties(data);
      })
      .catch((err) => {
        if (alive) setError(err.message || "Unable to load featured properties");
      })
      .finally(() => {
        if (alive) setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, []);

  return (
    <>
      <section className="relative">
        <Swiper
          modules={[Autoplay, Pagination, EffectFade]}
          effect="fade"
          loop
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          className="hero-swiper h-[76vh] min-h-[560px]"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.title}>
              <div className="relative h-full">
                <img src={slide.image} alt="" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,35,30,0.78),rgba(15,35,30,0.38),rgba(15,35,30,0.12))]" />
                <div className="app-container absolute inset-x-0 top-1/2 -translate-y-1/2">
                  <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-3xl text-white">
                    <p className="mb-4 text-sm font-extrabold uppercase text-white/80">Premium real estate discovery</p>
                    <h1 className="text-4xl font-black leading-tight md:text-6xl">{slide.title}</h1>
                    <p className="mt-5 max-w-2xl text-lg leading-8 text-white/80">{slide.copy}</p>
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                      <Button as={Link} to="/properties">
                        Browse Properties
                      </Button>
                      <Button as={Link} to="/add-property" variant="secondary">
                        Add Property
                      </Button>
                    </div>
                  </motion.div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section className="section-pad">
        <div className="app-container">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              eyebrow="Featured listings"
              title="Fresh spaces, newest first."
              description="Six recently published properties from the database, designed for fast scanning and confident next steps."
            />
            <Button as={Link} to="/properties" variant="secondary" className="md:w-fit">
              View all
            </Button>
          </div>

          <div className="mt-10">
            {loading ? (
              <LoadingSpinner label="Loading featured properties" />
            ) : error ? (
              <EmptyState title="Featured properties are unavailable" description={error} />
            ) : properties.length ? (
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {properties.map((property) => (
                  <PropertyCard key={property._id} property={property} />
                ))}
              </div>
            ) : (
              <EmptyState
                title="No featured properties yet"
                description="Add the first property to start building the HomeNest marketplace."
                action={
                  <Button as={Link} to="/add-property">
                    Add Property
                  </Button>
                }
              />
            )}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="app-container grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeader
            eyebrow="Why choose us"
            title="A quieter, clearer way to move through listings."
            description="HomeNest keeps the interface focused on real information, not noise. Owners get simple controls; browsers get useful context."
          />
          <div className="grid gap-4 sm:grid-cols-3">
            {strengths.map(([title, description]) => (
              <div key={title} className="surface-hn p-5">
                <h3 className="text-lg font-extrabold text-[var(--hn-ink)]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--hn-muted)]">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="app-container">
          <SectionHeader
            eyebrow="Explore by intent"
            title="Start with the kind of space you need."
            description="Balanced collection tiles help visitors move into relevant listings without overwhelming the homepage."
            align="center"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {categories.map((category) => (
              <Link key={category.name} to="/properties" className="card-hn group block overflow-hidden text-white no-underline">
                <div className="relative aspect-[5/4]">
                  <img src={category.image} alt={category.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,20,18,0.08),rgba(10,20,18,0.72))]" />
                  <h3 className="absolute bottom-5 left-5 right-5 text-2xl font-black">{category.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#172b25] py-16 text-white">
        <div className="app-container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-extrabold uppercase text-[#d4a25f]">How it works</p>
            <h2 className="mt-3 text-3xl font-black leading-tight md:text-4xl">Simple flows for every real estate role.</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {steps.map(([title, description], index) => (
              <div key={title} className="rounded-lg border border-white/10 bg-white/[0.07] p-5">
                <span className="text-sm font-black text-[#d4a25f]">0{index + 1}</span>
                <h3 className="mt-4 text-xl font-extrabold">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/70">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
