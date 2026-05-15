// Feature flags and configuration management
export const featureFlags = {
  ENABLE_PWA: true,
  ENABLE_NOTIFICATIONS: true,
  ENABLE_ANALYTICS: true,
  ENABLE_ERROR_TRACKING: true,
  ENABLE_PERFORMANCE_MONITORING: true,
  ENABLE_DARK_MODE: false,
  ENABLE_BETA_FEATURES: false,
  ENABLE_AI_RECOMMENDATIONS: false,
  ENABLE_SOCIAL_SHARING: true,
  ENABLE_ADVANCED_FILTERS: true
};

export function isFeatureEnabled(flag) {
  return featureFlags[flag] === true;
}

export function enableFeature(flag) {
  featureFlags[flag] = true;
}

export function disableFeature(flag) {
  featureFlags[flag] = false;
}

export function toggleFeature(flag) {
  featureFlags[flag] = !featureFlags[flag];
}
