// Constants for the application
export const APP_NAME = "HomeNest";
export const APP_VERSION = "1.0.0";

// API Configuration
export const API_CONFIG = {
  TIMEOUT: 30000,
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000
};

// Property Categories
export const PROPERTY_CATEGORIES = {
  RENT: "rent",
  BUY: "buy",
  COMMERCIAL: "commercial"
};

export const CATEGORY_LABELS = {
  rent: "Rent",
  buy: "Buy",
  commercial: "Commercial"
};

// Property Amenities
export const AMENITIES = [
  "WiFi",
  "Parking",
  "Pool",
  "Gym",
  "Security",
  "Air Conditioning",
  "Heating",
  "Elevator",
  "Furnished",
  "Pets Allowed",
  "Balcony",
  "Garden"
];

// Sort Options
export const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "popular", label: "Most Popular" }
];

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 12,
  MAX_PAGE_SIZE: 100
};

// Validation Rules
export const VALIDATION_RULES = {
  MIN_PASSWORD_LENGTH: 6,
  MIN_NAME_LENGTH: 2,
  MAX_NAME_LENGTH: 50,
  MIN_DESCRIPTION_LENGTH: 10,
  MAX_DESCRIPTION_LENGTH: 5000,
  MAX_PRICE: 999999999,
  MAX_BEDROOMS: 20,
  MAX_BATHROOMS: 20,
  MAX_IMAGE_SIZE: 5 * 1024 * 1024 // 5MB
};

// Status Codes
export const STATUS_CODES = {
  SUCCESS: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  SERVER_ERROR: 500
};

// Routes
export const ROUTES = {
  HOME: "/",
  PROPERTIES: "/properties",
  PROPERTY_DETAILS: "/properties/:id",
  ADD_PROPERTY: "/add-property",
  MY_PROPERTIES: "/my-properties",
  UPDATE_PROPERTY: "/properties/:id/update",
  MY_RATINGS: "/my-ratings",
  LOGIN: "/login",
  REGISTER: "/register",
  NOT_FOUND: "*"
};

// Toast Messages
export const TOAST_MESSAGES = {
  SUCCESS: "Operation successful!",
  ERROR: "Something went wrong. Please try again.",
  LOGIN_SUCCESS: "Welcome back!",
  LOGOUT_SUCCESS: "You have been logged out.",
  PROPERTY_CREATED: "Property created successfully!",
  PROPERTY_UPDATED: "Property updated successfully!",
  PROPERTY_DELETED: "Property deleted successfully!",
  REVIEW_CREATED: "Review submitted successfully!",
  COPY_SUCCESS: "Copied to clipboard!"
};

// Timeouts (in ms)
export const TIMEOUTS = {
  DEBOUNCE: 300,
  THROTTLE: 500,
  TOAST: 3000
};

// Breakpoints (Tailwind)
export const BREAKPOINTS = {
  SM: "640px",
  MD: "768px",
  LG: "1024px",
  XL: "1280px",
  XXL: "1536px"
};
