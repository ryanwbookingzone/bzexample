import useSWR from 'swr';

/**
 * SWR Hook for Activities Data
 * Fetches available activities from Frappe API
 */

export interface Activity {
  name: string; // Frappe document name (ID)
  activity_name: string;
  activity_type: 'Skating' | 'Bowling' | 'Arcade' | 'Laser Tag' | 'Party' | 'Other';
  description: string;
  price_type: 'per_hour' | 'per_person' | 'flat';
  base_price: number;
  duration: number; // minutes
  min_guests: number;
  max_guests: number;
  requires_waiver: boolean;
  image_url?: string;
  is_active: boolean;
  availability?: {
    monday: boolean;
    tuesday: boolean;
    wednesday: boolean;
    thursday: boolean;
    friday: boolean;
    saturday: boolean;
    sunday: boolean;
  };
}

// Fetcher function for SWR
const fetcher = async (url: string) => {
  const response = await fetch(url);

  if (!response.ok) {
    const error = new Error('Failed to fetch activities');
    (error as any).status = response.status;
    throw error;
  }

  return response.json();
};

/**
 * Fetch all active activities
 */
export function useActivities(options?: { type?: string; isActive?: boolean }) {
  // Build query parameters
  const params = new URLSearchParams();
  if (options?.type) params.append('type', options.type);
  if (options?.isActive !== undefined) params.append('is_active', String(options.isActive));

  const url = `/api/activities?${params.toString()}`;

  const { data, error, isLoading, mutate } = useSWR(
    url,
    fetcher,
    {
      revalidateOnFocus: false, // Activities don't change often
      revalidateOnReconnect: false,
      dedupingInterval: 60000, // Cache for 1 minute
    }
  );

  return {
    activities: data?.data as Activity[] | undefined,
    isLoading,
    isError: error,
    mutate,
  };
}

/**
 * Fetch a single activity by ID
 */
export function useActivity(activityId: string | null) {
  const url = activityId ? `/api/activities/${activityId}` : null;

  const { data, error, isLoading, mutate } = useSWR(
    url,
    fetcher
  );

  return {
    activity: data?.data as Activity | undefined,
    isLoading,
    isError: error,
    mutate,
  };
}

/**
 * Fetch activities by type
 */
export function useActivitiesByType(type: string) {
  return useActivities({ type, isActive: true });
}

/**
 * Fetch only active activities (for public booking widget)
 */
export function useActiveActivities() {
  return useActivities({ isActive: true });
}

