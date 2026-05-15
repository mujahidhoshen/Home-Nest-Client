// Environment and build configuration utilities
export const envUtils = {
  isDevelopment() {
    return import.meta.env.DEV;
  },

  isProduction() {
    return import.meta.env.PROD;
  },

  getEnv(key, defaultValue = undefined) {
    return import.meta.env[`VITE_${key}`] || defaultValue;
  },

  getAllEnv() {
    const env = {};
    for (const key in import.meta.env) {
      if (key.startsWith("VITE_")) {
        env[key.replace("VITE_", "")] = import.meta.env[key];
      }
    }
    return env;
  },

  isSSR() {
    return typeof window === "undefined";
  },

  isBrowser() {
    return typeof window !== "undefined";
  },

  getPublicPath() {
    return import.meta.env.BASE_URL || "/";
  }
};
