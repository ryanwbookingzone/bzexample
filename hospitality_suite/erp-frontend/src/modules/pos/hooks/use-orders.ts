import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/shared/lib/api-client';
import { useOrderStore } from '../store/order-store';

// Mock data for demo
const mockOrders = [
  {
    id: '1',
    orderNumber: 'ORD-001',
    customerName: 'John Smith',
    tableNumber: 'Table 5',
    location: 'Restaurant',
    orderTime: new Date().toISOString(),
    itemCount: 3,
    total: 45.99,
    status: 'preparing' as const
  },
  {
    id: '2',
    orderNumber: 'ORD-002',
    tableNumber: 'Table 12',
    location: 'Restaurant',
    orderTime: new Date(Date.now() - 900000).toISOString(),
    itemCount: 5,
    total: 78.50,
    status: 'pending' as const
  },
  {
    id: '3',
    orderNumber: 'ORD-003',
    customerName: 'Sarah Johnson',
    location: 'Bar',
    orderTime: new Date(Date.now() - 1800000).toISOString(),
    itemCount: 2,
    total: 32.00,
    status: 'ready' as const
  },
  {
    id: '4',
    orderNumber: 'ORD-004',
    tableNumber: 'Table 3',
    location: 'Restaurant',
    orderTime: new Date(Date.now() - 3600000).toISOString(),
    itemCount: 4,
    total: 92.75,
    status: 'completed' as const
  },
];

export function usePOSOrders() {
  const setOrders = useOrderStore((state) => state.setOrders);

  const query = useQuery({
    queryKey: ['pos-orders'],
    queryFn: async () => {
      // TODO: Replace with real API call
      await new Promise(resolve => setTimeout(resolve, 500));
      setOrders(mockOrders);
      return mockOrders;
    },
  });

  return {
    orders: query.data || [],
    isLoading: query.isLoading,
    error: query.error,
  };
}

export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();
  const updateOrderStatus = useOrderStore((state) => state.updateOrderStatus);

  return useMutation({
    mutationFn: async ({ orderId, status }: { orderId: string; status: string }) => {
      // TODO: Replace with real API call
      await new Promise(resolve => setTimeout(resolve, 300));
      updateOrderStatus(orderId, status as any);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pos-orders'] });
    },
  });
}

