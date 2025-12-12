/**
 * SWR hooks for customer management
 */
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: 'active' | 'inactive' | 'vip';
  total_bookings: number;
  total_spent: number;
  loyalty_points: number;
  last_visit?: string;
  join_date: string;
  birthday?: string;
  preferences?: string[];
  notes?: string;
  created_at?: string;
  updated_at?: string;
}

/**
 * Fetch all customers
 */
export function useCustomers() {
  const { data, error, isLoading, mutate } = useSWR<Customer[]>(
    '/api/customers',
    fetcher,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: true,
    }
  );

  return {
    customers: data,
    error,
    isLoading,
    mutate,
  };
}

/**
 * Fetch VIP customers only
 */
export function useVIPCustomers() {
  const { data, error, isLoading, mutate } = useSWR<Customer[]>(
    '/api/customers?status=vip',
    fetcher
  );

  return {
    customers: data,
    error,
    isLoading,
    mutate,
  };
}

/**
 * Fetch single customer by ID
 */
export function useCustomer(id: string) {
  const { data, error, isLoading, mutate } = useSWR<Customer>(
    id ? `/api/customers/${id}` : null,
    fetcher
  );

  return {
    customer: data,
    error,
    isLoading,
    mutate,
  };
}

/**
 * Fetch customers with birthdays this month
 */
export function useCustomerBirthdays() {
  const { data, error, isLoading, mutate } = useSWR<Customer[]>(
    '/api/customers?birthdays=this_month',
    fetcher
  );

  return {
    customers: data,
    error,
    isLoading,
    mutate,
  };
}

