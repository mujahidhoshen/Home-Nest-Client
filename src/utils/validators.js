// Form validation utilities
export const validators = {
  email: (value) => {
    if (!value) return "Email is required";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value) ? "" : "Invalid email address";
  },

  password: (value) => {
    if (!value) return "Password is required";
    if (value.length < 6) return "Password must be at least 6 characters";
    return "";
  },

  name: (value) => {
    if (!value) return "Name is required";
    if (value.length < 2) return "Name must be at least 2 characters";
    if (value.length > 50) return "Name must be less than 50 characters";
    return "";
  },

  phone: (value) => {
    if (!value) return "Phone number is required";
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(value) ? "" : "Invalid phone number";
  },

  price: (value) => {
    if (!value) return "Price is required";
    const num = Number(value);
    if (isNaN(num) || num < 0) return "Price must be a positive number";
    return "";
  },

  address: (value) => {
    if (!value) return "Address is required";
    if (value.length < 5) return "Address must be at least 5 characters";
    return "";
  },

  description: (value) => {
    if (!value) return "Description is required";
    if (value.length < 10) return "Description must be at least 10 characters";
    if (value.length > 5000) return "Description must be less than 5000 characters";
    return "";
  },

  bedrooms: (value) => {
    if (!value) return "Number of bedrooms is required";
    const num = Number(value);
    if (isNaN(num) || num < 0 || num > 20) return "Invalid number of bedrooms";
    return "";
  },

  bathrooms: (value) => {
    if (!value) return "Number of bathrooms is required";
    const num = Number(value);
    if (isNaN(num) || num < 0 || num > 20) return "Invalid number of bathrooms";
    return "";
  },

  category: (value) => {
    if (!value) return "Property category is required";
    const valid = ["rent", "buy", "commercial"];
    return valid.includes(value) ? "" : "Invalid category";
  },

  image: (file) => {
    if (!file) return "Image is required";
    if (!file.type.startsWith("image/")) return "File must be an image";
    if (file.size > 5 * 1024 * 1024) return "Image must be less than 5MB";
    return "";
  },

  url: (value) => {
    if (!value) return "URL is required";
    try {
      new URL(value);
      return "";
    } catch {
      return "Invalid URL";
    }
  },

  number: (value, { min = 0, max = Infinity } = {}) => {
    if (!value) return "This field is required";
    const num = Number(value);
    if (isNaN(num)) return "Must be a valid number";
    if (num < min) return `Must be at least ${min}`;
    if (num > max) return `Must be at most ${max}`;
    return "";
  },

  required: (value, fieldName = "This field") => {
    return value?.trim() ? "" : `${fieldName} is required`;
  }
};

export function validateForm(values, rules) {
  const errors = {};

  for (const [field, rule] of Object.entries(rules)) {
    const value = values[field];
    if (typeof rule === "function") {
      errors[field] = rule(value);
    } else if (Array.isArray(rule)) {
      for (const validator of rule) {
        const error = validator(value);
        if (error) {
          errors[field] = error;
          break;
        }
      }
    }
  }

  return errors;
}

export function hasErrors(errors) {
  return Object.values(errors).some((error) => error);
}
