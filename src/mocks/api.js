// Mock API responses for testing
export const mockApiResponses = {
  success(data) {
    return {
      status: 200,
      data,
      message: "Success"
    };
  },

  error(message, status = 500) {
    return {
      status,
      error: message,
      message
    };
  },

  listProperties() {
    return mockApiResponses.success([
      { id: 1, title: "Property 1", price: 1000 },
      { id: 2, title: "Property 2", price: 1500 }
    ]);
  },

  getProperty(id) {
    return mockApiResponses.success({
      id,
      title: "Property",
      price: 1000,
      description: "Beautiful property"
    });
  },

  notFound(resource = "Resource") {
    return mockApiResponses.error(`${resource} not found`, 404);
  },

  unauthorized() {
    return mockApiResponses.error("Unauthorized", 401);
  },

  validationError(errors) {
    return mockApiResponses.error("Validation failed", 422);
  }
};
