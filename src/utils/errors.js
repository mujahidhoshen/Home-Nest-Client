// Error class for API errors
export class APIError extends Error {
  constructor(message, statusCode, data) {
    super(message);
    this.name = "APIError";
    this.statusCode = statusCode;
    this.data = data;
  }
}

// Error class for validation errors
export class ValidationError extends Error {
  constructor(message, errors) {
    super(message);
    this.name = "ValidationError";
    this.errors = errors;
  }
}

// Error class for authentication errors
export class AuthError extends Error {
  constructor(message) {
    super(message);
    this.name = "AuthError";
  }
}

// Error handler utility
export function handleError(error) {
  if (error instanceof APIError) {
    return {
      message: error.message,
      type: "api",
      statusCode: error.statusCode
    };
  }

  if (error instanceof ValidationError) {
    return {
      message: error.message,
      type: "validation",
      errors: error.errors
    };
  }

  if (error instanceof AuthError) {
    return {
      message: error.message,
      type: "auth"
    };
  }

  return {
    message: error?.message || "An unexpected error occurred",
    type: "unknown"
  };
}

// Error messages for common scenarios
export const ERROR_MESSAGES = {
  NETWORK_ERROR: "Network error. Please check your connection.",
  SERVER_ERROR: "Server error. Please try again later.",
  UNAUTHORIZED: "You are not authorized to perform this action.",
  INVALID_CREDENTIALS: "Invalid email or password.",
  USER_NOT_FOUND: "User not found.",
  PROPERTY_NOT_FOUND: "Property not found.",
  SOMETHING_WENT_WRONG: "Something went wrong. Please try again.",
  TIMEOUT: "Request timeout. Please try again."
};
