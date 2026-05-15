import { auth } from "../firebase/firebase.config.js";

const LOCAL_API_URL = "http://localhost:5001";
const PRODUCTION_API_URL = "https://home-nest-server-mu.vercel.app";

function isLocalhostUrl(url) {
  if (!url) return false;

  try {
    const { hostname } = new URL(url);
    return hostname === "localhost" || hostname === "127.0.0.1";
  } catch {
    return false;
  }
}

function getApiUrl() {
  const configuredUrl = import.meta.env.VITE_API_URL?.trim();

  if (import.meta.env.PROD && isLocalhostUrl(configuredUrl)) {
    return PRODUCTION_API_URL;
  }

  return configuredUrl || (import.meta.env.DEV ? LOCAL_API_URL : PRODUCTION_API_URL);
}

const API_URL = getApiUrl().replace(/\/$/, "");

async function request(path, options = {}) {
  const token = await auth.currentUser?.getIdToken();
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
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
  delete: (id) =>
    request(`/api/properties/${id}`, {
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
