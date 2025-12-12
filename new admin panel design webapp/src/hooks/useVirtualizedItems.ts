import { useState, useEffect, useMemo } from 'react';
import debounce from 'lodash.debounce';

export function useVirtualizedItems(
  allItems: any[],
  selectedCategory: string | null,
  selectedSubcategory: string | null,
  searchTerm: string
) {
  const [filteredItems, setFilteredItems] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Debounced filter function
  const debouncedFilter = useMemo(
    () =>
      debounce((items: any[], category: string | null, subcategory: string | null, search: string) => {
        setIsLoading(true);
        try {
          // First filter by category and subcategory
          let filtered = items;
          
          if (category && category !== 'all') {
            filtered = filtered.filter(item => item.category === category);
            
            if (subcategory) {
              filtered = filtered.filter(item => item.subcategory === subcategory);
            }
          }
          
          // Then filter by search term if provided
          if (search) {
            const searchLower = search.toLowerCase();
            filtered = filtered.filter(item => 
              item.name.toLowerCase().includes(searchLower) ||
              item.category.toLowerCase().includes(searchLower) ||
              item.subcategory.toLowerCase().includes(searchLower)
            );
          }
          
          setFilteredItems(filtered);
        } finally {
          setIsLoading(false);
        }
      }, 100),
    []
  );

  // Apply filters when dependencies change
  useEffect(() => {
    debouncedFilter(allItems, selectedCategory, selectedSubcategory, searchTerm);
    
    return () => {
      debouncedFilter.cancel();
    };
  }, [allItems, selectedCategory, selectedSubcategory, searchTerm, debouncedFilter]);

  return { filteredItems, isLoading };
}