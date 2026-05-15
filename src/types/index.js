// TypeScript-style type definitions for the application
export const PropertyTypes = {
  RENT: "rent",
  BUY: "buy",
  COMMERCIAL: "commercial"
};

export const PropertyStatus = {
  ACTIVE: "active",
  PENDING: "pending",
  SOLD: "sold",
  RENTED: "rented",
  INACTIVE: "inactive"
};

export const UserRole = {
  ADMIN: "admin",
  SELLER: "seller",
  BUYER: "buyer",
  GUEST: "guest"
};

export const ReviewRating = {
  ONE_STAR: 1,
  TWO_STARS: 2,
  THREE_STARS: 3,
  FOUR_STARS: 4,
  FIVE_STARS: 5
};

export const SortOrder = {
  ASC: "asc",
  DESC: "desc"
};

export const FilterType = {
  PRICE_RANGE: "priceRange",
  CATEGORY: "category",
  LOCATION: "location",
  BEDROOMS: "bedrooms",
  BATHROOMS: "bathrooms",
  AMENITIES: "amenities"
};

// Type validation helpers
export function isValidPropertyType(type) {
  return Object.values(PropertyTypes).includes(type);
}

export function isValidRating(rating) {
  return rating >= 1 && rating <= 5;
}

export function isValidRole(role) {
  return Object.values(UserRole).includes(role);
}
