// Formatter factory for creating custom formatters
export class FormatterFactory {
  static create(formatter) {
    return formatter;
  }

  static currency(locale = "en-US", currency = "USD") {
    return (value) => {
      return new Intl.NumberFormat(locale, {
        style: "currency",
        currency
      }).format(value);
    };
  }

  static percent(locale = "en-US", decimals = 2) {
    return (value) => {
      return new Intl.NumberFormat(locale, {
        style: "percent",
        maximumFractionDigits: decimals
      }).format(value);
    };
  }

  static date(locale = "en-US", options = {}) {
    return (value) => {
      return new Intl.DateTimeFormat(locale, options).format(new Date(value));
    };
  }

  static number(locale = "en-US", options = {}) {
    return (value) => {
      return new Intl.NumberFormat(locale, options).format(value);
    };
  }

  static relative() {
    return (value) => {
      const date = new Date(value);
      const now = new Date();
      const diff = now - date;
      const seconds = Math.floor(diff / 1000);

      if (seconds < 60) return "Just now";
      const minutes = Math.floor(seconds / 60);
      if (minutes < 60) return `${minutes}m ago`;
      const hours = Math.floor(minutes / 60);
      if (hours < 24) return `${hours}h ago`;
      const days = Math.floor(hours / 24);
      return `${days}d ago`;
    };
  }

  static bytes() {
    return (bytes) => {
      if (bytes === 0) return "0 B";
      const k = 1024;
      const sizes = ["B", "KB", "MB", "GB", "TB"];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
    };
  }
}
