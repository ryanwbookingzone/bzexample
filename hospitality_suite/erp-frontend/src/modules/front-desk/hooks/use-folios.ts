import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/shared/lib/api-client';
import { useFolioStore } from '../store/folio-store';

// Mock data for demo
const mockFolios = [
  {
    id: '1',
    folioNumber: 'F-2025-001',
    guestName: 'John Smith',
    roomNumber: '101',
    checkIn: '2025-11-15T14:00:00Z',
    checkOut: '2025-11-18T11:00:00Z',
    totalCharges: 750.00,
    totalPayments: 500.00,
    balance: 250.00,
    status: 'open' as const
  },
  {
    id: '2',
    folioNumber: 'F-2025-002',
    guestName: 'Sarah Johnson',
    roomNumber: '205',
    checkIn: '2025-11-14T15:00:00Z',
    checkOut: '2025-11-17T10:00:00Z',
    totalCharges: 1200.00,
    totalPayments: 1200.00,
    balance: 0.00,
    status: 'settled' as const
  },
  {
    id: '3',
    folioNumber: 'F-2025-003',
    guestName: 'Michael Chen',
    roomNumber: '312',
    checkIn: '2025-11-16T16:00:00Z',
    checkOut: '2025-11-20T11:00:00Z',
    totalCharges: 2400.00,
    totalPayments: 1000.00,
    balance: 1400.00,
    status: 'open' as const
  },
  {
    id: '4',
    folioNumber: 'F-2025-004',
    guestName: 'Emily Davis',
    roomNumber: '108',
    checkIn: '2025-11-13T14:00:00Z',
    checkOut: '2025-11-16T12:00:00Z',
    totalCharges: 900.00,
    totalPayments: 900.00,
    balance: 0.00,
    status: 'checked-out' as const
  },
];

export function useFolios() {
  const setFolios = useFolioStore((state) => state.setFolios);

  const query = useQuery({
    queryKey: ['folios'],
    queryFn: async () => {
      // TODO: Replace with real API call
      // const response = await apiClient.get('/api/front-desk/folios');
      // return response.data;
      
      // Mock data for now
      await new Promise(resolve => setTimeout(resolve, 500));
      setFolios(mockFolios);
      return mockFolios;
    },
  });

  return {
    folios: query.data || [],
    isLoading: query.isLoading,
    error: query.error,
  };
}

export function useAddCharge() {
  const queryClient = useQueryClient();
  const addCharge = useFolioStore((state) => state.addCharge);

  return useMutation({
    mutationFn: async ({ folioId, amount, description }: { folioId: string; amount: number; description: string }) => {
      // TODO: Replace with real API call
      // return apiClient.post(`/api/front-desk/folios/${folioId}/charges`, { amount, description });
      
      await new Promise(resolve => setTimeout(resolve, 300));
      addCharge(folioId, amount, description);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['folios'] });
    },
  });
}

export function useAddPayment() {
  const queryClient = useQueryClient();
  const addPayment = useFolioStore((state) => state.addPayment);

  return useMutation({
    mutationFn: async ({ folioId, amount, method }: { folioId: string; amount: number; method: string }) => {
      // TODO: Replace with real API call
      // return apiClient.post(`/api/front-desk/folios/${folioId}/payments`, { amount, method });
      
      await new Promise(resolve => setTimeout(resolve, 300));
      addPayment(folioId, amount, method);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['folios'] });
    },
  });
}

