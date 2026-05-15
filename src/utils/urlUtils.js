// String encoding and URL utilities
export function encodeUrl(url) {
  return encodeURIComponent(url);
}

export function decodeUrl(url) {
  try {
    return decodeURIComponent(url);
  } catch (error) {
    return url;
  }
}

export function buildQueryString(params) {
  const query = new URLSearchParams(params);
  return query.toString();
}

export function parseQueryString(search) {
  const query = new URLSearchParams(search);
  const params = {};
  
  for (const [key, value] of query.entries()) {
    params[key] = value;
  }
  
  return params;
}

export function createUrl(baseUrl, path, params = {}) {
  const url = new URL(`${baseUrl}/${path}`);
  
  for (const [key, value] of Object.entries(params)) {
    if (value !== null && value !== undefined) {
      url.searchParams.set(key, value);
    }
  }
  
  return url.toString();
}

export function isAbsoluteUrl(url) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

export function joinPaths(...paths) {
  return paths
    .map((p) => p?.replace(/^\/+|\/+$/g, ""))
    .filter(Boolean)
    .join("/");
}
