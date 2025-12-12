import { expose } from 'comlink';

// Worker functions for item filtering and searching
const workerApi = {
  filterItems(items: any[], category: string | null, subcategory: string | null, searchTerm: string) {
    // First filter by category and subcategory
    let filtered = items;
    
    if (category && category !== 'all') {
      filtered = filtered.filter(item => item.category === category);
      
      if (subcategory) {
        filtered = filtered.filter(item => item.subcategory === subcategory);
      }
    }
    
    // Then filter by search term if provided
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(searchLower) ||
        item.category.toLowerCase().includes(searchLower) ||
        item.subcategory.toLowerCase().includes(searchLower)
      );
    }
    
    return filtered;
  },
  
  searchItems(items: any[], query: string) {
    if (!query) return [];
    
    const searchLower = query.toLowerCase();
    return items
      .filter(item => 
        item.name.toLowerCase().includes(searchLower) ||
        item.category.toLowerCase().includes(searchLower) ||
        item.subcategory.toLowerCase().includes(searchLower)
      )
      .slice(0, 10); // Limit results for performance
  },
  
  sortItems(items: any[], sortBy: string, direction: 'asc' | 'desc') {
    return [...items].sort((a, b) => {
      let comparison = 0;
      
      if (sortBy === 'name') {
        comparison = a.name.localeCompare(b.name);
      } else if (sortBy === 'price') {
        comparison = a.price - b.price;
      } else if (sortBy === 'category') {
        comparison = a.category.localeCompare(b.category);
      }
      
      return direction === 'desc' ? -comparison : comparison;
    });
  }
};

expose(workerApi);