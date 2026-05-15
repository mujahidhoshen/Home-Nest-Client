// HTTP client adapter with features like retry, timeout, etc.
class HttpClient {
  constructor(config = {}) {
    this.baseURL = config.baseURL || "";
    this.timeout = config.timeout || 30000;
    this.headers = config.headers || {};
    this.interceptors = {
      request: [],
      response: [],
      error: []
    };
  }

  addRequestInterceptor(interceptor) {
    this.interceptors.request.push(interceptor);
  }

  addResponseInterceptor(interceptor) {
    this.interceptors.response.push(interceptor);
  }

  addErrorInterceptor(interceptor) {
    this.interceptors.error.push(interceptor);
  }

  async request(method, path, data = null, customHeaders = {}) {
    let config = {
      method,
      headers: { ...this.headers, ...customHeaders }
    };

    // Apply request interceptors
    for (const interceptor of this.interceptors.request) {
      config = await interceptor(config);
    }

    if (data && (method === "POST" || method === "PUT" || method === "PATCH")) {
      config.body = JSON.stringify(data);
      config.headers["Content-Type"] = "application/json";
    }

    const url = `${this.baseURL}${path}`;

    try {
      const response = await Promise.race([
        fetch(url, config),
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error("Request timeout")), this.timeout)
        )
      ]);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      let result = await response.json();

      // Apply response interceptors
      for (const interceptor of this.interceptors.response) {
        result = await interceptor(result);
      }

      return result;
    } catch (error) {
      // Apply error interceptors
      for (const interceptor of this.interceptors.error) {
        await interceptor(error);
      }
      throw error;
    }
  }

  get(path, headers) {
    return this.request("GET", path, null, headers);
  }

  post(path, data, headers) {
    return this.request("POST", path, data, headers);
  }

  put(path, data, headers) {
    return this.request("PUT", path, data, headers);
  }

  delete(path, headers) {
    return this.request("DELETE", path, null, headers);
  }
}

export function createHttpClient(config) {
  return new HttpClient(config);
}
