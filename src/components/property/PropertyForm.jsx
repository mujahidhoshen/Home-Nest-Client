import { useEffect, useState } from "react";
import Button from "../ui/Button.jsx";
import InputField from "../ui/InputField.jsx";
import SelectField from "../ui/SelectField.jsx";
import TextareaField from "../ui/TextareaField.jsx";

export const propertyCategories = [
  { value: "Rent", label: "Rent" },
  { value: "Sale", label: "Sale" },
  { value: "Commercial", label: "Commercial" },
  { value: "Land", label: "Land" },
  { value: "Vacation", label: "Vacation" },
  { value: "Other", label: "Other" }
];

const emptyValues = {
  propertyName: "",
  description: "",
  category: "Rent",
  price: "",
  location: "",
  imageUrl: "",
  userName: "",
  userEmail: "",
  userPhoto: ""
};

export default function PropertyForm({ initialValues = null, currentUser, submitLabel, loading = false, onSubmit }) {
  const [values, setValues] = useState({ ...emptyValues, ...(initialValues || {}) });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setValues({
      ...emptyValues,
      ...(initialValues || {}),
      userName: initialValues?.userName || currentUser?.displayName || "",
      userEmail: initialValues?.userEmail || currentUser?.email || "",
      userPhoto: initialValues?.userPhoto || currentUser?.photoURL || ""
    });
  }, [currentUser, initialValues]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const validate = () => {
    const nextErrors = {};
    ["propertyName", "description", "category", "price", "location", "imageUrl"].forEach((field) => {
      if (!String(values[field] || "").trim()) nextErrors[field] = "This field is required";
    });

    if (values.price && (Number.isNaN(Number(values.price)) || Number(values.price) < 0)) {
      nextErrors.price = "Enter a valid non-negative price";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    onSubmit({
      ...values,
      price: Number(values.price)
    });
  };

  return (
    <form className="card-hn grid gap-5 p-5 md:p-7" onSubmit={handleSubmit}>
      <div className="grid gap-5 md:grid-cols-2">
        <InputField
          id="propertyName"
          name="propertyName"
          label="Property Name"
          value={values.propertyName}
          onChange={handleChange}
          error={errors.propertyName}
          placeholder="Aurelia Sky Residence"
        />
        <SelectField
          id="category"
          name="category"
          label="Category"
          options={propertyCategories}
          value={values.category}
          onChange={handleChange}
          error={errors.category}
        />
      </div>

      <TextareaField
        id="description"
        name="description"
        label="Description"
        value={values.description}
        onChange={handleChange}
        error={errors.description}
        placeholder="Describe the space, neighborhood, finishes, and ideal use."
      />

      <div className="grid gap-5 md:grid-cols-2">
        <InputField id="price" name="price" label="Price" type="number" min="0" value={values.price} onChange={handleChange} error={errors.price} />
        <InputField id="location" name="location" label="Location" value={values.location} onChange={handleChange} error={errors.location} placeholder="Austin, TX" />
      </div>

      <InputField
        id="imageUrl"
        name="imageUrl"
        label="Image Link"
        type="url"
        value={values.imageUrl}
        onChange={handleChange}
        error={errors.imageUrl}
        placeholder="https://images.unsplash.com/..."
      />

      <div className="grid gap-5 md:grid-cols-2">
        <InputField id="userName" name="userName" label="User Name" value={values.userName} readOnly />
        <InputField id="userEmail" name="userEmail" label="User Email" value={values.userEmail} readOnly />
      </div>

      <Button type="submit" className="mt-2 md:w-fit" disabled={loading}>
        {loading ? "Saving..." : submitLabel}
      </Button>
    </form>
  );
}
