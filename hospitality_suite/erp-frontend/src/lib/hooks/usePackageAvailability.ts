import useSWR from 'swr';
import toast from 'react-hot-toast';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export interface PackageAvailabilitySlot {
  id?: string;
  package_id: string;
  package_name: string;
  date: string;
  start_time: string;
  end_time: string;
  max_bookings: number;
  current_bookings: number;
  is_available: boolean;
  price: number;
  venue?: string;
  created_at?: string;
  updated_at?: string;
}

export interface BulkOpenRequest {
  dates: string[];
  time_ranges: { start: string; end: string }[];
  packages: { id: string; name: string; price: number }[];
  max_bookings_per_slot?: number;
  venue?: string;
}

export function usePackageAvailability(params?: {
  start_date?: string;
  end_date?: string;
  package_id?: string;
  is_available?: boolean;
}) {
  const queryParams = new URLSearchParams();
  if (params?.start_date) queryParams.append('start_date', params.start_date);
  if (params?.end_date) queryParams.append('end_date', params.end_date);
  if (params?.package_id) queryParams.append('package_id', params.package_id);
  if (params?.is_available !== undefined) queryParams.append('is_available', String(params.is_available));

  const { data, error, isLoading, mutate } = useSWR<{
    data: PackageAvailabilitySlot[];
    meta: { total: number; source: string };
  }>(
    `/api/package-availability${queryParams.toString() ? `?${queryParams.toString()}` : ''}`,
    fetcher,
    {
      refreshInterval: 30000, // Refresh every 30 seconds
      revalidateOnFocus: true,
    }
  );

  const bulkOpen = async (request: BulkOpenRequest) => {
    try {
      const response = await fetch('/api/package-availability', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to open package slots');
      }

      toast.success(result.message || 'Package slots opened successfully!');
      mutate(); // Refresh the list
      return result;
    } catch (error: any) {
      toast.error(error.message || 'Failed to open package slots');
      throw error;
    }
  };

  const updateSlot = async (slotId: string, updates: Partial<PackageAvailabilitySlot>) => {
    try {
      const response = await fetch('/api/package-availability', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slot_id: slotId, updates }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to update slot');
      }

      toast.success(result.message || 'Slot updated successfully!');
      mutate(); // Refresh the list
      return result;
    } catch (error: any) {
      toast.error(error.message || 'Failed to update slot');
      throw error;
    }
  };

  const deleteSlot = async (slotId: string) => {
    try {
      const response = await fetch(`/api/package-availability?id=${slotId}`, {
        method: 'DELETE',
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to delete slot');
      }

      toast.success(result.message || 'Slot deleted successfully!');
      mutate(); // Refresh the list
      return result;
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete slot');
      throw error;
    }
  };

  return {
    slots: data?.data || [],
    meta: data?.meta,
    isLoading,
    error,
    bulkOpen,
    updateSlot,
    deleteSlot,
    refresh: mutate,
  };
}

