import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import PropertyForm from "../components/property/PropertyForm.jsx";
import SectionHeader from "../components/ui/SectionHeader.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { propertyApi } from "../services/api.js";

export default function AddProperty() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (payload) => {
    setLoading(true);

    try {
      const result = await propertyApi.create({
        ...payload,
        userEmail: user.email,
        userName: user.displayName || user.email,
        userPhoto: user.photoURL || ""
      });
      toast.success("Property added successfully");
      navigate(`/properties/${result.property?._id || result.insertedId}`);
    } catch (error) {
      toast.error(error.message || "Unable to add property");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section-pad">
      <div className="app-container">
        <SectionHeader
          eyebrow="Owner tools"
          title="Add a polished property listing."
          description="Use a clear name, helpful description, accurate price, and a strong image link to make the listing easy to evaluate."
        />

        <div className="mt-9">
          <PropertyForm currentUser={user} submitLabel="Add Property" loading={loading} onSubmit={handleSubmit} />
        </div>
      </div>
    </section>
  );
}
