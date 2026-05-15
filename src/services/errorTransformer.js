// API error transformer
export class ErrorTransformer {
  static transform(error) {
    if (error.response) {
      // Server responded with error
      return {
        status: error.response.status,
        message: error.response.data?.message || error.message,
        errors: error.response.data?.errors || {},
        type: "API_ERROR"
      };
    } else if (error.request) {
      // Request made but no response
      return {
        status: 0,
        message: "Network error. Please check your connection.",
        type: "NETWORK_ERROR"
      };
    } else {
      // Error in request setup
      return {
        status: 0,
        message: error.message || "Unknown error occurred",
        type: "CLIENT_ERROR"
      };
    }
  }

  static isForbidden(error) {
    return error.response?.status === 403;
  }

  static isUnauthorized(error) {
    return error.response?.status === 401;
  }

  static isNotFound(error) {
    return error.response?.status === 404;
  }

  static isValidationError(error) {
    return error.response?.status === 422 || error.response?.status === 400;
  }
}
