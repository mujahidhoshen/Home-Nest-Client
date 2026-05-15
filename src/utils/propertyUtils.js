// Property-related utilities and helpers
export function calculatePropertyRating(reviews = []) {
  if (!reviews || reviews.length === 0) return 0;
  const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
  return (sum / reviews.length).toFixed(1);
}

export function filterPropertiesByCategory(properties, category) {
  if (!category) return properties;
  return properties.filter((p) => p.category === category);
}

export function filterPropertiesByPrice(properties, minPrice, maxPrice) {
  return properties.filter((p) => {
    const price = Number(p.price);
    return price >= minPrice && price <= maxPrice;
  });
}

export function filterPropertiesByBedrooms(properties, bedrooms) {
  if (!bedrooms) return properties;
  return properties.filter((p) => Number(p.bedrooms) === bedrooms);
}

export function sortPropertiesByPrice(properties, order = "asc") {
  return [...properties].sort((a, b) => {
    const priceA = Number(a.price);
    const priceB = Number(b.price);
    return order === "asc" ? priceA - priceB : priceB - priceA;
  });
}

export function sortPropertiesByRating(properties, order = "desc") {
  return [...properties].sort((a, b) => {
    const ratingA = calculatePropertyRating(a.reviews);
    const ratingB = calculatePropertyRating(b.reviews);
    return order === "desc" ? ratingB - ratingA : ratingA - ratingB;
  });
}

export function searchProperties(properties, searchTerm) {
  if (!searchTerm) return properties;
  
  const term = searchTerm.toLowerCase();
  return properties.filter((p) => {
    return (
      p.title?.toLowerCase().includes(term) ||
      p.description?.toLowerCase().includes(term) ||
      p.address?.toLowerCase().includes(term) ||
      p.city?.toLowerCase().includes(term)
    );
  });
}

export function getPropertyStats(properties = []) {
  return {
    total: properties.length,
    forRent: properties.filter((p) => p.category === "rent").length,
    forSale: properties.filter((p) => p.category === "buy").length,
    commercial: properties.filter((p) => p.category === "commercial").length,
    avgPrice: properties.length > 0
      ? (properties.reduce((sum, p) => sum + Number(p.price), 0) / properties.length).toFixed(2)
      : 0
  };
}
