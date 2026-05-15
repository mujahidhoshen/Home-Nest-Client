// Property API helpers and adapters
export const PropertyAdapter = {
  toFormData(property) {
    return {
      title: property.title,
      description: property.description,
      price: Number(property.price),
      category: property.category,
      bedrooms: Number(property.bedrooms),
      bathrooms: Number(property.bathrooms),
      address: property.address,
      city: property.city,
      state: property.state,
      zipCode: property.zipCode,
      imageUrl: property.imageUrl,
      amenities: Array.isArray(property.amenities) ? property.amenities : [],
      featured: Boolean(property.featured)
    };
  },

  toDisplay(property) {
    return {
      ...property,
      formattedPrice: `$${Number(property.price).toLocaleString()}`,
      location: `${property.city}, ${property.state}`,
      fullAddress: `${property.address}, ${property.city}, ${property.state} ${property.zipCode}`
    };
  },

  toSearchIndex(property) {
    return {
      id: property.id,
      title: property.title.toLowerCase(),
      description: property.description.toLowerCase(),
      category: property.category,
      city: property.city.toLowerCase(),
      address: property.address.toLowerCase(),
      price: Number(property.price),
      bedrooms: Number(property.bedrooms)
    };
  }
};
