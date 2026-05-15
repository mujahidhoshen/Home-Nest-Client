// Application configuration and settings
export const appConfig = {
  name: "HomeNest",
  version: "1.0.0",
  description: "Modern property rental and management platform",
  
  // API Configuration
  api: {
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
    timeout: 30000,
    retryAttempts: 3,
    retryDelay: 1000
  },

  // Firebase Configuration
  firebase: {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID
  },

  // Feature flags
  features: {
    pwasupport: true,
    notifications: true,
    darkMode: false
  },

  // UI Configuration
  ui: {
    itemsPerPage: 12,
    animationDuration: 300,
    toastTimeout: 3000
  },

  // Development Configuration
  debug: import.meta.env.DEV,
  logLevel: import.meta.env.DEV ? "debug" : "error"
};

export default appConfig;
