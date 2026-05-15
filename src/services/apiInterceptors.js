// API client interceptors and request/response handlers
export function createRequestInterceptor(config) {
  // Add auth token if available
  const token = localStorage.getItem("authToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}

export function createResponseInterceptor(response) {
  return response;
}

export function createErrorInterceptor(error) {
  if (error.response?.status === 401) {
    // Handle unauthorized
    localStorage.removeItem("authToken");
    window.location.href = "/login";
  }
  return Promise.reject(error);
}

// Request retry logic
export async function retryRequest(fn, maxRetries = 3, delay = 1000) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      await new Promise((resolve) => setTimeout(resolve, delay * Math.pow(2, i)));
    }
  }
}

// Request timeout
export function requestWithTimeout(promise, timeoutMs = 30000) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(
        () => reject(new Error("Request timeout")),
        timeoutMs
      )
    )
  ]);
}

// Request caching
const requestCache = new Map();

export function getCachedRequest(key) {
  return requestCache.get(key);
}

export function setCachedRequest(key, data, ttl = 5 * 60 * 1000) {
  requestCache.set(key, data);
  setTimeout(() => requestCache.delete(key), ttl);
  return data;
}

export function clearRequestCache() {
  requestCache.clear();
}
