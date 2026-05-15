// API response normalizer
export class Normalizer {
  static flattenArray(data, key) {
    if (!Array.isArray(data)) return data;
    return data.map((item) => ({
      id: item.id,
      ...item
    }));
  }

  static normalizeProperty(property) {
    return {
      id: property.id || property._id,
      title: property.title?.trim() || "",
      description: property.description?.trim() || "",
      price: Number(property.price) || 0,
      category: property.category?.toLowerCase() || "",
      bedrooms: Number(property.bedrooms) || 0,
      bathrooms: Number(property.bathrooms) || 0,
      address: property.address?.trim() || "",
      city: property.city?.trim() || "",
      state: property.state?.trim() || "",
      zipCode: property.zipCode?.trim() || "",
      imageUrl: property.imageUrl || property.image || "",
      amenities: Array.isArray(property.amenities) ? property.amenities : [],
      featured: Boolean(property.featured),
      createdAt: property.createdAt || new Date().toISOString(),
      updatedAt: property.updatedAt || new Date().toISOString()
    };
  }

  static normalizeProperties(properties) {
    if (!Array.isArray(properties)) return [];
    return properties.map((p) => Normalizer.normalizeProperty(p));
  }

  static normalizeReview(review) {
    return {
      id: review.id || review._id,
      rating: Math.max(1, Math.min(5, Number(review.rating))),
      comment: review.comment?.trim() || "",
      propertyId: review.propertyId,
      reviewerEmail: review.reviewerEmail,
      reviewerName: review.reviewerName?.trim() || "Anonymous",
      createdAt: review.createdAt || new Date().toISOString()
    };
  }
}
