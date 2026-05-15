// Mock/Test data generators
export const mockData = {
  generateProperty(overrides = {}) {
    return {
      id: "prop_" + Math.random().toString(36).substr(2, 9),
      title: "Modern Apartment",
      description: "Beautiful modern apartment with great views",
      price: 1500,
      category: "rent",
      bedrooms: 2,
      bathrooms: 1,
      address: "123 Main St",
      city: "San Francisco",
      state: "CA",
      zipCode: "94105",
      imageUrl: "https://via.placeholder.com/400x300",
      amenities: ["WiFi", "Parking", "Pool"],
      featured: false,
      createdAt: new Date().toISOString(),
      ...overrides
    };
  },

  generateProperties(count = 5) {
    return Array.from({ length: count }, () => mockData.generateProperty());
  },

  generateReview(overrides = {}) {
    return {
      id: "rev_" + Math.random().toString(36).substr(2, 9),
      rating: Math.floor(Math.random() * 5) + 1,
      comment: "Great place, highly recommended!",
      propertyId: "prop_123",
      reviewerEmail: "user@example.com",
      reviewerName: "John Doe",
      createdAt: new Date().toISOString(),
      ...overrides
    };
  },

  generateReviews(count = 3) {
    return Array.from({ length: count }, () => mockData.generateReview());
  }
};
