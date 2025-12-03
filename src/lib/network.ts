export interface RetryOptions {
  retries?: number;
  delay?: number;
  backoffFactor?: number;
}

export async function requestWithRetry(
input: RequestInfo | URL,
init?: RequestInit,
opts: RetryOptions = {})
: Promise<Response> {
  const { retries = 2, delay = 500, backoffFactor = 2 } = opts;
  let attempt = 0;
  let currentDelay = delay;
  while (true) {
    try {
      return await fetch(input, init);
    } catch (err) {

      if (!(err instanceof TypeError)) throw err;
      attempt++;
      if (attempt > retries) throw err;
      await new Promise((res) => setTimeout(res, currentDelay));
      currentDelay *= backoffFactor;
    }
  }
}