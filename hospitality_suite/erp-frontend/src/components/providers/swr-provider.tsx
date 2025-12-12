'use client';

import { SWRConfig } from 'swr';
import { swrConfig } from '@/lib/swr-config';

/**
 * SWR Provider with global configuration
 * Includes retry logic, error handling, and auto-refresh
 */
export function SWRProvider({ children }: { children: React.ReactNode }) {
  return <SWRConfig value={swrConfig}>{children}</SWRConfig>;
}

