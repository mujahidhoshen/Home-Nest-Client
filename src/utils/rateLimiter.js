// Rate limiter utilities
export class RateLimiter {
  constructor(maxRequests, timeWindow) {
    this.maxRequests = maxRequests;
    this.timeWindow = timeWindow;
    this.requests = [];
  }

  async acquire() {
    const now = Date.now();
    this.requests = this.requests.filter((time) => now - time < this.timeWindow);

    if (this.requests.length >= this.maxRequests) {
      const oldestRequest = this.requests[0];
      const waitTime = this.timeWindow - (now - oldestRequest);
      await new Promise((resolve) => setTimeout(resolve, waitTime));
      return this.acquire();
    }

    this.requests.push(now);
  }

  getRemainingRequests() {
    const now = Date.now();
    this.requests = this.requests.filter((time) => now - time < this.timeWindow);
    return this.maxRequests - this.requests.length;
  }

  reset() {
    this.requests = [];
  }
}

export function createRateLimiter(maxRequests = 10, timeWindow = 1000) {
  return new RateLimiter(maxRequests, timeWindow);
}
