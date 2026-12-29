import { getStoredApiKey } from './apiKey';

/**
 * Helper to delay with AbortSignal cancellation support.
 */
function delay(ms: number, signal?: AbortSignal | null): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    if (signal?.aborted) {
      return reject(new DOMException('Aborted', 'AbortError'));
    }
    const timer = setTimeout(() => {
      cleanup();
      resolve();
    }, ms);

    const onAbort = () => {
      clearTimeout(timer);
      cleanup();
      reject(new DOMException('Aborted', 'AbortError'));
    };

    const cleanup = () => {
      if (signal) {
        signal.removeEventListener('abort', onAbort);
      }
    };

    if (signal) {
      signal.addEventListener('abort', onAbort, { once: true });
    }
  });
}

/**
 * Enhanced fetch helper with built-in exponential backoff, jitter retry mechanism,
 * custom user API key injection, and AbortController signal support.
 */
export async function fetchWithRetry(
  url: string, 
  options: RequestInit = {}, 
  maxRetries = 2, 
  initialDelayMs = 1500
): Promise<Response> {
  let attempt = 0;
  const signal = options.signal;

  // Inject stored user API key into headers if present
  const userKey = getStoredApiKey();
  const headers = new Headers(options.headers || {});
  if (userKey) {
    headers.set('x-gemini-api-key', userKey);
  }
  const mergedOptions: RequestInit = {
    ...options,
    headers,
  };

  while (true) {
    if (signal?.aborted) {
      throw new DOMException('Aborted', 'AbortError');
    }

    try {
      const response = await fetch(url, mergedOptions);
      
      if (response.ok) {
        return response;
      }
      
      let errorMessage = `HTTP error ${response.status}`;
      try {
        const textError = await response.text();
        if (textError) {
          try {
            const errorData = JSON.parse(textError);
            errorMessage = errorData.error || errorData.message || errorMessage;
          } catch {
            errorMessage = textError;
          }
        }
      } catch (e) {
        // Catch response text stream errors safely
      }

      // Check for 429 rate limit or quota exhaustion
      const isQuotaError = response.status === 429 || 
                           (typeof errorMessage === 'string' && (
                             errorMessage.includes('429') || 
                             errorMessage.includes('RESOURCE_EXHAUSTED') || 
                             errorMessage.includes('quota') || 
                             errorMessage.includes('Quota') ||
                             errorMessage.includes('rate limit')
                           ));
                            
      if (isQuotaError && attempt < maxRetries && !signal?.aborted) {
        attempt++;
        const jitter = Math.floor(Math.random() * 500);
        const backoff = initialDelayMs * Math.pow(2, attempt) + jitter;
        console.warn(`[Quota Limit] Status ${response.status} detected. Retrying in ${backoff}ms... (Attempt ${attempt}/${maxRetries})`);
        await delay(backoff, signal);
        continue;
      }
      
      throw new Error(errorMessage);
    } catch (error: any) {
      if (error?.name === 'AbortError' || signal?.aborted) {
        throw error;
      }

      if (attempt < maxRetries && !signal?.aborted) {
        attempt++;
        const jitter = Math.floor(Math.random() * 500);
        const backoff = initialDelayMs * Math.pow(2, attempt) + jitter;
        console.warn(`[API Connection Retry] Retrying in ${backoff}ms... (Attempt ${attempt}/${maxRetries})`, error);
        await delay(backoff, signal);
        continue;
      }
      throw error;
    }
  }
}
