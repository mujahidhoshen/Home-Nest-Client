// JSON utilities
export const jsonUtils = {
  stringify(obj, pretty = false) {
    return JSON.stringify(obj, null, pretty ? 2 : 0);
  },

  parse(str, fallback = null) {
    try {
      return JSON.parse(str);
    } catch {
      return fallback;
    }
  },

  clone(obj) {
    return jsonUtils.parse(jsonUtils.stringify(obj));
  },

  minify(str) {
    return JSON.stringify(JSON.parse(str));
  },

  beautify(str) {
    return JSON.stringify(JSON.parse(str), null, 2);
  },

  getPath(obj, path, defaultValue = undefined) {
    const keys = path.split(".");
    let result = obj;

    for (const key of keys) {
      result = result?.[key];
      if (result === undefined) return defaultValue;
    }

    return result;
  }
};
