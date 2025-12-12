/**
 * SWR hooks for staff management
 */
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export interface Staff {
  id: string;
  name: string;
  employee_id: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  status: 'active' | 'inactive' | 'on_leave';
  hire_date: string;
  hourly_rate?: number;
  photo?: string;
  shift_start?: string;
  shift_end?: string;
  permissions: string[];
  created_at?: string;
  updated_at?: string;
}

/**
 * Fetch all staff members
 */
export function useStaff() {
  const { data, error, isLoading, mutate } = useSWR<Staff[]>(
    '/api/staff',
    fetcher,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: true,
    }
  );

  return {
    staff: data,
    error,
    isLoading,
    mutate,
  };
}

/**
 * Fetch active staff members only
 */
export function useActiveStaff() {
  const { data, error, isLoading, mutate } = useSWR<Staff[]>(
    '/api/staff?status=active',
    fetcher,
    {
      revalidateOnFocus: false,
    }
  );

  return {
    staff: data,
    error,
    isLoading,
    mutate,
  };
}

/**
 * Fetch staff by department
 */
export function useStaffByDepartment(department: string) {
  const { data, error, isLoading, mutate } = useSWR<Staff[]>(
    department ? `/api/staff?department=${department}` : null,
    fetcher
  );

  return {
    staff: data,
    error,
    isLoading,
    mutate,
  };
}

/**
 * Fetch single staff member by ID
 */
export function useStaffMember(id: string) {
  const { data, error, isLoading, mutate } = useSWR<Staff>(
    id ? `/api/staff/${id}` : null,
    fetcher
  );

  return {
    staff: data,
    error,
    isLoading,
    mutate,
  };
}

/**
 * Fetch staff currently on shift
 */
export function useStaffOnShift() {
  const { data, error, isLoading, mutate } = useSWR<Staff[]>(
    '/api/staff?on_shift=true',
    fetcher,
    {
      refreshInterval: 60000, // Refresh every minute
    }
  );

  return {
    staff: data,
    error,
    isLoading,
    mutate,
  };
}

