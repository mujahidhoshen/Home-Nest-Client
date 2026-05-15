// Error reporting service for tracking application errors
export const errorReportingService = {
  captureException: (error, context = {}) => {
    console.error("Error captured:", error, context);

    // Send to error tracking service (e.g., Sentry)
    if (typeof window.Sentry !== "undefined") {
      window.Sentry.captureException(error, { contexts: { app: context } });
    }
  },

  captureMessage: (message, level = "info") => {
    console.log(`[${level}] ${message}`);

    if (typeof window.Sentry !== "undefined") {
      window.Sentry.captureMessage(message, level);
    }
  },

  setUserContext: (userId, userEmail) => {
    if (typeof window.Sentry !== "undefined") {
      window.Sentry.setUser({
        id: userId,
        email: userEmail
      });
    }
  },

  clearUserContext: () => {
    if (typeof window.Sentry !== "undefined") {
      window.Sentry.setUser(null);
    }
  }
};
