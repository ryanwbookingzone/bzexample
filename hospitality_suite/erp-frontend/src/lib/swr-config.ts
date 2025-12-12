/**
 * Global SWR Configuration
 * Provides retry logic, error handling, and caching strategies
 */

import { SWRConfiguration } from 'swr';
import { retryWithBackoff, RETRY_CONFIGS, formatRetryError, isRetryableError } from './api-retry';
import toast from 'react-hot-toast';

/**
 * Global SWR fetcher with retry logic
 */
export const fetcherWithRetry = async <T>(url: string): Promise<T> => {
  const response = await retryWithBackoff(
    () => fetch(url),
    {
      ...RETRY_CONFIGS.standard,
      shouldRetry: (error) => {
        // Only retry on network errors and 5xx errors
        return isRetryableError(error);
      },
      onRetry: (error, attempt) => {
        // Show toast notification on retry
        console.log(formatRetryError(error, attempt));
        if (attempt === 1) {
          // Only show toast on first retry to avoid spam
          toast.loading(formatRetryError(error, attempt), {
            id: `retry-${url}`,
            duration: 2000,
          });
        }
      },
    }
  );

  if (!response.ok) {
    const error: any = new Error(`HTTP ${response.status}: ${response.statusText}`);
    error.status = response.status;
    error.response = response;
    throw error;
  }

  return response.json();
};

/**
 * Default SWR configuration
 */
export const swrConfig: SWRConfiguration = {
  // Use our fetcher with retry logic
  fetcher: fetcherWithRetry,

  // Revalidation options
  revalidateOnFocus: true, // Revalidate when window gets focus
  revalidateOnReconnect: true, // Revalidate when browser regains network connection
  revalidateIfStale: true, // Revalidate if data is stale
  refreshInterval: 30000, // Auto-refresh every 30 seconds

  // Dedupe requests within 2 seconds
  dedupingInterval: 2000,

  // Cache options
  shouldRetryOnError: true, // Use SWR's built-in retry
  errorRetryInterval: 5000, // Retry every 5 seconds on error
  errorRetryCount: 3, // Max 3 retries

  // Loading and error states
  loadingTimeout: 3000, // Show loading state after 3s
  focusThrottleInterval: 5000, // Throttle focus revalidation to 5s

  // Error handler
  onError: (error, key) => {
    console.error(`SWR Error for ${key}:`, error);

    // Don't show error toast for authentication errors (handled by auth flow)
    if (error.status === 401 || error.status === 403) {
      return;
    }

    // Show error toast for other errors
    const message =
      error.status === 404
        ? 'Resource not found'
        : error.status === 500
        ? 'Server error. Please try again.'
        : error.message || 'An error occurred';

    toast.error(message, {
      id: `error-${key}`,
      duration: 4000,
    });
  },

  // Success handler
  onSuccess: (data, key) => {
    // Clear any retry toasts
    toast.dismiss(`retry-${key}`);
  },

  // Optimistic updates
  compare: (a, b) => {
    // Custom comparison to avoid unnecessary re-renders
    return JSON.stringify(a) === JSON.stringify(b);
  },
};

/**
 * SWR configuration for real-time data (frequent updates)
 */
export const realtimeConfig: SWRConfiguration = {
  ...swrConfig,
  refreshInterval: 5000, // Refresh every 5 seconds
  dedupingInterval: 1000, // Allow more frequent requests
};

/**
 * SWR configuration for static data (infrequent updates)
 */
export const staticConfig: SWRConfiguration = {
  ...swrConfig,
  refreshInterval: 0, // No auto-refresh
  revalidateOnFocus: false, // Don't revalidate on focus
  revalidateOnReconnect: false, // Don't revalidate on reconnect
  dedupingInterval: 60000, // Dedupe for 1 minute
};

/**
 * SWR configuration for critical data (aggressive retry)
 */
export const criticalConfig: SWRConfiguration = {
  ...swrConfig,
  errorRetryCount: 5, // More retries for critical data
  errorRetryInterval: 3000, // Faster retries
  refreshInterval: 15000, // More frequent refresh
};

/**
 * Create a fetcher with custom retry configuration
 */
export function createFetcher(retryConfig: typeof RETRY_CONFIGS[keyof typeof RETRY_CONFIGS]) {
  return async <T>(url: string): Promise<T> => {
    const response = await retryWithBackoff(
      () => fetch(url),
      {
        ...retryConfig,
        shouldRetry: isRetryableError,
        onRetry: (error, attempt) => {
          console.log(formatRetryError(error, attempt));
        },
      }
    );

    if (!response.ok) {
      const error: any = new Error(`HTTP ${response.status}: ${response.statusText}`);
      error.status = response.status;
      error.response = response;
      throw error;
    }

    return response.json();
  };
}

/**
 * Predefined fetchers for different scenarios
 */
export const fetchers = {
  standard: createFetcher(RETRY_CONFIGS.standard),
  aggressive: createFetcher(RETRY_CONFIGS.aggressive),
  conservative: createFetcher(RETRY_CONFIGS.conservative),
  noRetry: createFetcher(RETRY_CONFIGS.noRetry),
};

