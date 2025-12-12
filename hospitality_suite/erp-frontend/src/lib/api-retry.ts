/**
 * API Retry Utility
 * Provides intelligent retry logic for failed API requests
 */

export interface RetryOptions {
  maxRetries?: number;
  baseDelay?: number; // in milliseconds
  maxDelay?: number; // maximum delay between retries
  shouldRetry?: (error: any, attempt: number) => boolean;
  onRetry?: (error: any, attempt: number) => void;
}

const DEFAULT_OPTIONS: Required<RetryOptions> = {
  maxRetries: 3,
  baseDelay: 1000, // 1 second
  maxDelay: 10000, // 10 seconds
  shouldRetry: (error) => {
    // Retry on network errors and 5xx server errors
    if (!error.response) return true; // Network error
    const status = error.response?.status || 0;
    return status >= 500 && status < 600;
  },
  onRetry: () => {}, // No-op by default
};

/**
 * Calculate exponential backoff delay with jitter
 */
function calculateDelay(attempt: number, baseDelay: number, maxDelay: number): number {
  // Exponential backoff: delay = baseDelay * 2^attempt
  const exponentialDelay = baseDelay * Math.pow(2, attempt);
  
  // Add jitter (random ±25% variation)
  const jitter = exponentialDelay * (0.75 + Math.random() * 0.5);
  
  // Cap at maxDelay
  return Math.min(jitter, maxDelay);
}

/**
 * Sleep for specified milliseconds
 */
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Retry a function with exponential backoff
 */
export async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  options: RetryOptions = {}
): Promise<T> {
  const opts = { ...DEFAULT_OPTIONS, ...options };
  let lastError: any;

  for (let attempt = 0; attempt <= opts.maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;

      // Check if we should retry
      const isLastAttempt = attempt === opts.maxRetries;
      const shouldRetry = opts.shouldRetry(error, attempt);

      if (isLastAttempt || !shouldRetry) {
        throw error;
      }

      // Calculate delay
      const delay = calculateDelay(attempt, opts.baseDelay, opts.maxDelay);

      // Call onRetry callback
      opts.onRetry(error, attempt + 1);

      // Wait before retrying
      await sleep(delay);
    }
  }

  throw lastError;
}

/**
 * Fetch with retry logic
 */
export async function fetchWithRetry(
  url: string,
  options: RequestInit = {},
  retryOptions: RetryOptions = {}
): Promise<Response> {
  return retryWithBackoff(async () => {
    const response = await fetch(url, options);

    // Throw error for non-2xx responses
    if (!response.ok) {
      const error: any = new Error(`HTTP ${response.status}: ${response.statusText}`);
      error.response = response;
      error.status = response.status;
      throw error;
    }

    return response;
  }, retryOptions);
}

/**
 * SWR fetcher with retry logic
 */
export async function swrFetcherWithRetry<T>(
  url: string,
  options: RequestInit = {},
  retryOptions: RetryOptions = {}
): Promise<T> {
  const response = await fetchWithRetry(url, options, retryOptions);
  return response.json();
}

/**
 * Create a retry-enabled fetcher for specific API
 */
export function createRetryFetcher(defaultOptions: RetryOptions = {}) {
  return async <T>(url: string, requestOptions: RequestInit = {}): Promise<T> => {
    return swrFetcherWithRetry<T>(url, requestOptions, defaultOptions);
  };
}

/**
 * Predefined retry configurations
 */
export const RETRY_CONFIGS = {
  // Standard retry for most API calls
  standard: {
    maxRetries: 3,
    baseDelay: 1000,
    maxDelay: 10000,
  },

  // Aggressive retry for critical operations
  aggressive: {
    maxRetries: 5,
    baseDelay: 500,
    maxDelay: 5000,
  },

  // Conservative retry for non-critical operations
  conservative: {
    maxRetries: 2,
    baseDelay: 2000,
    maxDelay: 15000,
  },

  // No retry for idempotent operations that should fail fast
  noRetry: {
    maxRetries: 0,
  },
} as const;

/**
 * Check if error is retryable
 */
export function isRetryableError(error: any): boolean {
  // Network errors (no response)
  if (!error.response && !error.status) {
    return true;
  }

  // 5xx server errors
  const status = error.status || error.response?.status || 0;
  if (status >= 500 && status < 600) {
    return true;
  }

  // Specific retryable status codes
  const retryableStatusCodes = [
    408, // Request Timeout
    429, // Too Many Requests
    503, // Service Unavailable
    504, // Gateway Timeout
  ];

  return retryableStatusCodes.includes(status);
}

/**
 * Format error message for display
 */
export function formatRetryError(error: any, attempt: number): string {
  const status = error.status || error.response?.status || 'Network';
  return `Request failed (${status}). Retrying... (Attempt ${attempt})`;
}

