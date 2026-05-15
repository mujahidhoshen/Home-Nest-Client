import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import PropertyCard from "../components/property/PropertyCard.jsx";
import Button from "../components/ui/Button.jsx";
import ConfirmDialog from "../components/ui/ConfirmDialog.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import LoadingSpinner from "../components/ui/LoadingSpinner.jsx";
import SectionHeader from "../components/ui/SectionHeader.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { propertyApi } from "../services/api.js";

export default function MyProperties() {
  const { user } = useAuth();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  const loadProperties = () => {
    setLoading(true);
    setError("");

    propertyApi
      .byUser(user.email)
      .then(setProperties)
      .catch((err) => setError(err.message || "Unable to load your properties"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadProperties();
  }, [user.email]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);

    try {
      await propertyApi.delete(deleteTarget._id, user.email);
      setProperties((current) => current.filter((property) => property._id !== deleteTarget._id));
      toast.success("Property deleted successfully");
      setDeleteTarget(null);
    } catch (err) {
      toast.error(err.message || "Unable to delete property");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <section className="section-pad">
      <div className="app-container">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="My properties"
            title="Manage the spaces you have listed."
            description="Update, delete, or inspect listings connected to your authenticated email address."
          />
          <Button as={Link} to="/add-property" className="md:w-fit">
            Add Property
          </Button>
        </div>

        <div className="mt-9">
          {loading ? (
            <LoadingSpinner label="Loading your properties" />
          ) : error ? (
            <EmptyState title="Your properties are unavailable" description={error} />
          ) : properties.length ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {properties.map((property) => (
                <PropertyCard
                  key={property._id}
                  property={property}
                  showDate
                  actions={
                    <div className="grid gap-3">
                      <Button as={Link} to={`/properties/${property._id}`} variant="secondary">
                        View Details
                      </Button>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <Button as={Link} to={`/update-property/${property._id}`} variant="secondary">
                          Update
                        </Button>
                        <Button type="button" variant="danger" onClick={() => setDeleteTarget(property)}>
                          Delete
                        </Button>
                      </div>
                    </div>
                  }
                />
              ))}
            </div>
          ) : (
            <EmptyState
              title="You have not listed a property yet"
              description="Create your first listing to make it available in HomeNest search and featured sections."
              action={
                <Button as={Link} to="/add-property">
                  Add Property
                </Button>
              }
            />
          )}
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete this property?"
        description={`This will permanently remove "${deleteTarget?.propertyName || "this listing"}" and its reviews from HomeNest.`}
        confirmLabel="Delete Property"
        loading={deleting}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </section>
  );
}
