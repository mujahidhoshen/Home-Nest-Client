import { useEffect, useState } from "react";
import PropertyCard from "../components/property/PropertyCard.jsx";
import Button from "../components/ui/Button.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import InputField from "../components/ui/InputField.jsx";
import LoadingSpinner from "../components/ui/LoadingSpinner.jsx";
import SectionHeader from "../components/ui/SectionHeader.jsx";
import SelectField from "../components/ui/SelectField.jsx";
import { propertyApi } from "../services/api.js";

const sortOptions = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name-asc", label: "Name: A to Z" }
];

export default function AllProperties() {
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError("");

    propertyApi
      .all({ search, sort })
      .then((data) => {
        if (alive) setProperties(data);
      })
      .catch((err) => {
        if (alive) setError(err.message || "Unable to load properties");
      })
      .finally(() => {
        if (alive) setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [search, sort]);

  const handleSearch = (event) => {
    event.preventDefault();
    setSearch(searchInput.trim());
  };

  const clearSearch = () => {
    setSearchInput("");
    setSearch("");
  };

  return (
    <section className="section-pad">
      <div className="app-container">
        <SectionHeader
          eyebrow="All properties"
          title="Browse every available listing."
          description="Search by property name and sort using backend-powered ordering for price, date, or title."
        />

        <div className="surface-hn mt-9 p-4 md:p-5">
          <form className="grid gap-4 lg:grid-cols-[1fr_260px_auto]" onSubmit={handleSearch}>
            <InputField
              id="property-search"
              name="search"
              label="Search by property name"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search Aurelia, Garden, Loft..."
            />
            <SelectField id="property-sort" name="sort" label="Sort listings" options={sortOptions} value={sort} onChange={(event) => setSort(event.target.value)} />
            <div className="flex flex-col gap-3 self-end sm:flex-row lg:flex-col xl:flex-row">
              <Button type="submit">Search</Button>
              <Button type="button" variant="secondary" onClick={clearSearch}>
                Reset
              </Button>
            </div>
          </form>
        </div>

        <div className="mt-8">
          {loading ? (
            <LoadingSpinner label="Loading properties" />
          ) : error ? (
            <EmptyState title="Properties are unavailable" description={error} />
          ) : properties.length ? (
            <>
              <p className="mb-5 text-sm font-bold text-[var(--hn-muted)]">
                Showing {properties.length} {properties.length === 1 ? "property" : "properties"}
                {search ? ` for "${search}"` : ""}
              </p>
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {properties.map((property) => (
                  <PropertyCard key={property._id} property={property} showOwner />
                ))}
              </div>
            </>
          ) : (
            <EmptyState title="No properties matched" description="Try a different search term or reset the filters to see all listings." />
          )}
        </div>
      </div>
    </section>
  );
}
