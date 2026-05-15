import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import PropertyForm from "../components/property/PropertyForm.jsx";
import Button from "../components/ui/Button.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import LoadingSpinner from "../components/ui/LoadingSpinner.jsx";
import SectionHeader from "../components/ui/SectionHeader.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { propertyApi } from "../services/api.js";

export default function UpdateProperty() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    setLoading(true);

    propertyApi
      .byId(id)
      .then((data) => {
        if (alive) setProperty(data);
      })
      .catch((err) => {
        if (alive) setError(err.message || "Unable to load property");
      })
      .finally(() => {
        if (alive) setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [id]);

  const handleSubmit = async (payload) => {
    setSaving(true);

    try {
      await propertyApi.update(id, {
        ...payload,
        userEmail: user.email
      });
      toast.success("Property updated successfully");
      navigate(`/properties/${id}`);
    } catch (err) {
      toast.error(err.message || "Unable to update property");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner label="Loading property editor" fullPage />;

  if (error) {
    return (
      <section className="section-pad">
        <div className="app-container">
          <EmptyState title="Unable to open editor" description={error} />
        </div>
      </section>
    );
  }

  if (property?.userEmail?.toLowerCase() !== user.email?.toLowerCase()) {
    return (
      <section className="section-pad">
        <div className="app-container">
          <EmptyState
            title="This listing belongs to another owner"
            description="Only the original property owner can update this listing."
            action={
              <Button as={Link} to={`/properties/${id}`}>
                View Details
              </Button>
            }
          />
        </div>
      </section>
    );
  }

  return (
    <section className="section-pad">
      <div className="app-container">
        <SectionHeader
          eyebrow="Edit listing"
          title={`Update ${property.propertyName}`}
          description="Keep the listing accurate with current pricing, description, category, location, and imagery."
        />

        <div className="mt-9">
          <PropertyForm initialValues={property} currentUser={user} submitLabel="Update Property" loading={saving} onSubmit={handleSubmit} />
        </div>
      </div>
    </section>
  );
}
