import useSWR from 'swr';

/**
 * SWR Hook for Add-ons Data
 * Fetches available add-ons (equipment, food, beverages, etc.)
 */

export interface Addon {
  name: string; // Frappe document name (ID)
  addon_name: string;
  category: 'Equipment' | 'Food' | 'Beverage' | 'Extras';
  description?: string;
  price: number;
  is_active: boolean;
  requires_quantity: boolean;
  max_quantity?: number;
  image_url?: string;
}

// Fetcher function for SWR
const fetcher = async (url: string) => {
  const response = await fetch(url);

  if (!response.ok) {
    const error = new Error('Failed to fetch add-ons');
    (error as any).status = response.status;
    throw error;
  }

  return response.json();
};

/**
 * Fetch all active add-ons
 */
export function useAddons(options?: { category?: string; isActive?: boolean }) {
  // Build query parameters
  const params = new URLSearchParams();
  if (options?.category) params.append('category', options.category);
  if (options?.isActive !== undefined) params.append('is_active', String(options.isActive));

  const url = `/api/addons?${params.toString()}`;

  const { data, error, isLoading, mutate } = useSWR(
    url,
    fetcher,
    {
      revalidateOnFocus: false, // Add-ons don't change often
      revalidateOnReconnect: false,
      dedupingInterval: 60000, // Cache for 1 minute
    }
  );

  return {
    addons: data?.data as Addon[] | undefined,
    isLoading,
    isError: error,
    mutate,
  };
}

/**
 * Fetch a single add-on by ID
 */
export function useAddon(addonId: string | null) {
  const url = addonId ? `/api/addons/${addonId}` : null;

  const { data, error, isLoading, mutate } = useSWR(
    url,
    fetcher
  );

  return {
    addon: data?.data as Addon | undefined,
    isLoading,
    isError: error,
    mutate,
  };
}

/**
 * Fetch add-ons by category
 */
export function useAddonsByCategory(category: string) {
  return useAddons({ category, isActive: true });
}

/**
 * Fetch equipment add-ons (skate rentals, etc.)
 */
export function useEquipmentAddons() {
  return useAddons({ category: 'Equipment', isActive: true });
}

/**
 * Fetch food add-ons (pizza, snacks, etc.)
 */
export function useFoodAddons() {
  return useAddons({ category: 'Food', isActive: true });
}

/**
 * Fetch beverage add-ons (soda, juice, etc.)
 */
export function useBeverageAddons() {
  return useAddons({ category: 'Beverage', isActive: true });
}

/**
 * Fetch only active add-ons (for public booking widget)
 */
export function useActiveAddons() {
  return useAddons({ isActive: true });
}

