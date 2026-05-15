// Promise and async utilities
export async function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function timeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Timeout")), ms)
    )
  ]);
}

export async function wait(condition, timeout = 5000) {
  const startTime = Date.now();
  while (!condition()) {
    if (Date.now() - startTime > timeout) {
      throw new Error("Wait condition timeout");
    }
    await delay(100);
  }
}

export async function promiseAll(promises) {
  const results = await Promise.allSettled(promises);
  return results.map((result) => (result.status === "fulfilled" ? result.value : result.reason));
}

export async function promiseTimeout(promises, ms) {
  return Promise.race([
    Promise.all(promises),
    new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout")), ms))
  ]);
}

export function createDeferred() {
  let resolve, reject;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}
