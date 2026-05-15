const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");

async function request(path, options = {}) {
  const headers = {
    "Content-Type": "application/json",
    ...options.headers
  };

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers
  });

  const contentType = response.headers.get("content-type");
  const data = contentType?.includes("application/json") ? await response.json() : null;

  if (!response.ok) {
    throw new Error(data?.message || "Something went wrong");
  }

  return data;
}

export const propertyApi = {
  featured: () => request("/api/properties/featured"),
  all: ({ search = "", sort = "newest" } = {}) =>
    request(`/api/properties?search=${encodeURIComponent(search)}&sort=${encodeURIComponent(sort)}`),
  byId: (id) => request(`/api/properties/${id}`),
  byUser: (email) => request(`/api/properties/user/${encodeURIComponent(email)}`),
  create: (property) =>
    request("/api/properties", {
      method: "POST",
      body: JSON.stringify(property)
    }),
  update: (id, property) =>
    request(`/api/properties/${id}`, {
      method: "PUT",
      body: JSON.stringify(property)
    }),
  delete: (id, userEmail) =>
    request(`/api/properties/${id}?userEmail=${encodeURIComponent(userEmail)}`, {
      method: "DELETE"
    })
};

export const reviewApi = {
  byProperty: (propertyId) => request(`/api/reviews/property/${propertyId}`),
  byUser: (email) => request(`/api/reviews/user/${encodeURIComponent(email)}`),
  create: (review) =>
    request("/api/reviews", {
      method: "POST",
      body: JSON.stringify(review)
    })
};
