// Performance monitoring service
export const performanceService = {
  markStart: (name) => {
    if (typeof window.performance !== "undefined") {
      window.performance.mark(`${name}-start`);
    }
  },

  markEnd: (name) => {
    if (typeof window.performance !== "undefined") {
      window.performance.mark(`${name}-end`);
      try {
        window.performance.measure(name, `${name}-start`, `${name}-end`);
        const measure = window.performance.getEntriesByName(name)[0];
        console.log(`${name}: ${measure.duration.toFixed(2)}ms`);
      } catch (error) {
        console.error("Failed to measure:", name, error);
      }
    }
  },

  getMetrics: () => {
    if (typeof window.performance === "undefined") {
      return null;
    }

    const navigation = window.performance.getEntriesByType("navigation")[0];
    if (!navigation) return null;

    return {
      domContentLoaded: navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
      loadComplete: navigation.loadEventEnd - navigation.loadEventStart,
      domInteractive: navigation.domInteractive - navigation.fetchStart,
      firstPaint: navigation.responseEnd - navigation.fetchStart
    };
  },

  logMetrics: () => {
    const metrics = performanceService.getMetrics();
    if (metrics) {
      console.table(metrics);
    }
  }
};
