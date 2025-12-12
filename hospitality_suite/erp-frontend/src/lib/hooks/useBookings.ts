import useSWR from 'swr';
// import { useSession } from 'next-auth/react'; // ⚠️ AUTH DISABLED

/**
 * SWR Hook for Bookings Data
 * Fetches bookings from Frappe API with automatic caching and revalidation
 * ⚠️ AUTH DISABLED - No longer using session/token
 */

export interface Booking {
  name: string; // Frappe document name (ID)
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  booking_date: string; // ISO date
  booking_time: string;
  status: 'Pending' | 'Confirmed' | 'Cancelled' | 'Completed';
  total_amount: number;
  guest_count: number;
  activities: BookingActivity[];
  addons: BookingAddon[];
  created_at: string;
  modified_at: string;
}

export interface BookingActivity {
  activity_name: string;
  activity_type: string;
  price: number;
  duration: number;
}

export interface BookingAddon {
  addon_name: string;
  quantity: number;
  price: number;
  total: number;
}

// Fetcher function for SWR
const fetcher = async (url: string, token?: string) => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(url, { headers });

  if (!response.ok) {
    const error = new Error('Failed to fetch bookings');
    (error as any).status = response.status;
    throw error;
  }

  return response.json();
};

/**
 * Fetch all bookings
 * ⚠️ AUTH DISABLED - Fetches without session check
 */
export function useBookings(options?: { status?: string; limit?: number }) {
  // const { data: session } = useSession(); // ⚠️ AUTH DISABLED

  // Build query parameters
  const params = new URLSearchParams();
  if (options?.status) params.append('status', options.status);
  if (options?.limit) params.append('limit', options.limit.toString());

  const url = `/api/bookings?${params.toString()}`;

  const { data, error, isLoading, mutate } = useSWR(
    url, // ⚠️ AUTH DISABLED - Always fetch, no session check
    (url) => fetcher(url), // ⚠️ AUTH DISABLED - No token
    {
      revalidateOnFocus: true,
      revalidateOnReconnect: true,
      refreshInterval: 30000, // Refresh every 30 seconds
    }
  );

  return {
    bookings: data?.data as Booking[] | undefined,
    isLoading,
    isError: error,
    mutate, // For manual refetch
  };
}

/**
 * Fetch a single booking by ID
 * ⚠️ AUTH DISABLED - Fetches without session check
 */
export function useBooking(bookingId: string | null) {
  // const { data: session } = useSession(); // ⚠️ AUTH DISABLED

  const url = bookingId ? `/api/bookings/${bookingId}` : null;

  const { data, error, isLoading, mutate } = useSWR(
    url, // ⚠️ AUTH DISABLED - Fetch if URL exists
    (url) => fetcher(url) // ⚠️ AUTH DISABLED - No token
  );

  return {
    booking: data?.data as Booking | undefined,
    isLoading,
    isError: error,
    mutate,
  };
}

/**
 * Fetch bookings for today
 */
export function useTodayBookings() {
  return useBookings({ limit: 100 }); // TODO: Add date filter
}

/**
 * Fetch upcoming bookings
 */
export function useUpcomingBookings(limit = 10) {
  return useBookings({ status: 'Confirmed', limit });
}

/**
 * Fetch pending bookings (need confirmation)
 */
export function usePendingBookings() {
  return useBookings({ status: 'Pending' });
}

