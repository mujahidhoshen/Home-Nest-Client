// Middleware pattern implementation
export class Middleware {
  constructor() {
    this.handlers = [];
  }

  use(handler) {
    this.handlers.push(handler);
    return this;
  }

  async execute(context, payload) {
    let index = 0;

    const next = async () => {
      if (index < this.handlers.length) {
        const handler = this.handlers[index++];
        await handler(context, payload, next);
      }
    };

    await next();
  }
}

export function createMiddlewareChain(...handlers) {
  const middleware = new Middleware();
  handlers.forEach((handler) => middleware.use(handler));
  return middleware;
}

// Common middleware implementations
export function loggingMiddleware(context, payload, next) {
  console.log("[Middleware] Executing with payload:", payload);
  return next();
}

export function validationMiddleware(validator) {
  return async (context, payload, next) => {
    const isValid = validator(payload);
    if (!isValid) {
      throw new Error("Validation failed");
    }
    return next();
  };
}

export function authenticationMiddleware(context, payload, next) {
  const token = localStorage.getItem("authToken");
  if (!token) {
    throw new Error("Authentication required");
  }
  context.token = token;
  return next();
}

export function errorHandlingMiddleware(context, payload, next) {
  try {
    return next();
  } catch (error) {
    console.error("[Middleware] Error:", error);
    throw error;
  }
}
