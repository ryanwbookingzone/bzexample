/**
 * SWR hooks for events management
 */
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export interface Event {
  id: string;
  name: string;
  type: 'birthday' | 'corporate' | 'wedding' | 'party' | 'tournament' | 'other';
  status: 'draft' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
  start_date: string;
  end_date: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  attendees: number;
  venue: string;
  total_amount: number;
  deposit_paid: number;
  balance_due: number;
  activities: string[];
  special_requests?: string;
  notes?: string;
  created_at?: string;
  updated_at?: string;
}

export function useEvents() {
  const { data, error, isLoading, mutate } = useSWR<Event[]>(
    '/api/events',
    fetcher,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: true,
    }
  );

  return {
    events: data,
    error,
    isLoading,
    mutate,
  };
}

export function useUpcomingEvents() {
  const { data, error, isLoading, mutate } = useSWR<Event[]>(
    '/api/events?status=confirmed&upcoming=true',
    fetcher
  );

  return {
    events: data,
    error,
    isLoading,
    mutate,
  };
}

export function useEvent(id: string) {
  const { data, error, isLoading, mutate } = useSWR<Event>(
    id ? `/api/events/${id}` : null,
    fetcher
  );

  return {
    event: data,
    error,
    isLoading,
    mutate,
  };
}

