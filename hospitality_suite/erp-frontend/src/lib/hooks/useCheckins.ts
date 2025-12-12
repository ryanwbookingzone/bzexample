/**
 * SWR hook for check-ins data
 * Auto-refreshes every 15 seconds (faster for real-time check-in updates)
 */

import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then(res => res.json());

interface CheckIn {
  id: string;
  booking_id: string;
  booking_number: string;
  customer_name: string;
  activity_name: string;
  check_in_time: string;
  status: 'Checked In' | 'Completed' | 'No Show';
  guests_checked_in: number;
  total_guests: number;
  lane_number?: string;
  table_number?: string;
  equipment_issued?: string;
}

interface UseCheckinsOptions {
  status?: CheckIn['status'];
  date?: string;
  limit?: number;
}

export function useCheckins(options: UseCheckinsOptions = {}) {
  const params = new URLSearchParams();
  if (options.status) params.append('status', options.status);
  if (options.date) params.append('date', options.date);
  if (options.limit) params.append('limit', options.limit.toString());
  
  const url = `/api/checkins${params.toString() ? `?${params.toString()}` : ''}`;
  
  const { data, error, isLoading, mutate } = useSWR(url, fetcher, {
    refreshInterval: 15000, // 15 seconds for real-time updates
    revalidateOnFocus: true,
    revalidateOnReconnect: true,
  });

  return {
    checkins: data?.data as CheckIn[] | undefined,
    isLoading,
    isError: error,
    mutate,
  };
}

export function useTodayCheckins() {
  const today = new Date().toISOString().split('T')[0];
  return useCheckins({ date: today });
}

export function useActiveCheckins() {
  return useCheckins({ status: 'Checked In' });
}

export function useCheckin(id: string) {
  const { data, error, isLoading, mutate } = useSWR(
    id ? `/api/checkins/${id}` : null,
    fetcher,
    {
      refreshInterval: 10000, // 10 seconds
      revalidateOnFocus: true,
    }
  );

  return {
    checkin: data?.data as CheckIn | undefined,
    isLoading,
    isError: error,
    mutate,
  };
}

