/**
 * SWR hook for gift cards data
 * Auto-refreshes every 30 seconds
 */

import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then(res => res.json());

interface GiftCard {
  id: string;
  card_number: string;
  recipient_name: string;
  recipient_email: string;
  sender_name: string;
  amount: number;
  balance: number;
  status: 'Active' | 'Redeemed' | 'Expired' | 'Cancelled';
  issued_date: string;
  expiry_date: string;
  message?: string;
  delivery_method: 'Email' | 'Physical' | 'SMS';
  last_used?: string;
}

interface UseGiftCardsOptions {
  status?: GiftCard['status'];
  limit?: number;
  search?: string;
}

export function useGiftCards(options: UseGiftCardsOptions = {}) {
  const params = new URLSearchParams();
  if (options.status) params.append('status', options.status);
  if (options.limit) params.append('limit', options.limit.toString());
  if (options.search) params.append('search', options.search);
  
  const url = `/api/giftcards${params.toString() ? `?${params.toString()}` : ''}`;
  
  const { data, error, isLoading, mutate } = useSWR(url, fetcher, {
    refreshInterval: 30000, // 30 seconds
    revalidateOnFocus: true,
    revalidateOnReconnect: true,
  });

  return {
    giftCards: data?.data as GiftCard[] | undefined,
    total: data?.total as number | undefined,
    isLoading,
    isError: error,
    mutate,
  };
}

export function useActiveGiftCards() {
  return useGiftCards({ status: 'Active' });
}

export function useGiftCard(id: string) {
  const { data, error, isLoading, mutate } = useSWR(
    id ? `/api/giftcards/${id}` : null,
    fetcher,
    {
      refreshInterval: 30000,
      revalidateOnFocus: true,
    }
  );

  return {
    giftCard: data?.data as GiftCard | undefined,
    isLoading,
    isError: error,
    mutate,
  };
}

