// Analytics service for tracking user interactions
export const analyticsService = {
  trackPageView: (pageName, properties = {}) => {
    if (typeof window.gtag !== "undefined") {
      window.gtag("pageview", {
        page_path: window.location.pathname,
        page_title: pageName,
        ...properties
      });
    }
  },

  trackEvent: (eventName, properties = {}) => {
    if (typeof window.gtag !== "undefined") {
      window.gtag("event", eventName, properties);
    }
  },

  trackPropertyView: (propertyId, propertyTitle) => {
    analyticsService.trackEvent("view_property", {
      property_id: propertyId,
      property_title: propertyTitle
    });
  },

  trackPropertyCreation: (propertyData) => {
    analyticsService.trackEvent("create_property", {
      category: propertyData.category,
      price: propertyData.price
    });
  },

  trackSearch: (searchTerm, results) => {
    analyticsService.trackEvent("search", {
      search_term: searchTerm,
      result_count: results.length
    });
  },

  trackFilterApplication: (filters) => {
    analyticsService.trackEvent("apply_filters", { filters });
  }
};
