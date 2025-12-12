/**
 * SWR hooks for maintenance tracking
 */
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export interface MaintenanceTicket {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'in_progress' | 'completed' | 'cancelled';
  category: 'equipment' | 'facility' | 'safety' | 'cleaning' | 'other';
  location: string;
  reported_by: string;
  assigned_to?: string;
  reported_date: string;
  due_date?: string;
  completed_date?: string;
  estimated_cost?: number;
  actual_cost?: number;
  notes?: string;
  created_at?: string;
  updated_at?: string;
}

export function useMaintenance() {
  const { data, error, isLoading, mutate } = useSWR<MaintenanceTicket[]>(
    '/api/maintenance',
    fetcher,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: true,
    }
  );

  return {
    tickets: data,
    error,
    isLoading,
    mutate,
  };
}

export function useOpenTickets() {
  const { data, error, isLoading, mutate } = useSWR<MaintenanceTicket[]>(
    '/api/maintenance?status=open',
    fetcher
  );

  return {
    tickets: data,
    error,
    isLoading,
    mutate,
  };
}

export function useUrgentTickets() {
  const { data, error, isLoading, mutate } = useSWR<MaintenanceTicket[]>(
    '/api/maintenance?priority=urgent',
    fetcher,
    {
      refreshInterval: 30000, // Refresh every 30 seconds
    }
  );

  return {
    tickets: data,
    error,
    isLoading,
    mutate,
  };
}

