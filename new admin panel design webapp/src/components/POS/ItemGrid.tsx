import React, { memo } from 'react';
import { Clock, Users, Search } from 'lucide-react';

interface Item {
  id: string;
  name: string;
  price: number;
  category: string;
  subcategory: string;
  image: string;
  duration?: string;
  capacity?: number;
}

interface ItemGridProps {
  items: Item[];
  searchTerm: string;
  onItemClick: (item: Item) => void;
}

// Memoized item component for better performance
const GridItem = memo(({ item, onItemClick }: { item: Item, onItemClick: (item: Item) => void }) => {
  return (
    <button
      onClick={() => onItemClick(item)}
      className="pos-item overflow-hidden group animate-fade-in"
    >
      <div className="aspect-square relative overflow-hidden">
        <img 
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy" // Add lazy loading for images
          decoding="async" // Optimize image decoding
          fetchpriority="low" // Lower priority for offscreen images
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        {item.duration && (
          <div className="absolute bottom-2 left-2 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-medium text-white flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {item.duration}
          </div>
        )}
        {item.capacity && (
          <div className="absolute bottom-2 right-2 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-medium text-white flex items-center gap-1">
            <Users className="w-3 h-3" />
            {item.capacity}
          </div>
        )}
        <div className="absolute top-2 right-2 bg-primary-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
          ${item.price.toFixed(2)}
        </div>
      </div>
      <div className="p-3">
        <h3 className="font-medium text-gray-800 line-clamp-2 group-hover:text-primary-600 transition-colors">{item.name}</h3>
        <div className="flex items-center mt-2">
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full capitalize">
            {item.subcategory.replace('-', ' ')}
          </span>
        </div>
      </div>
    </button>
  );
});

// Main component with memoization
const ItemGrid = memo(({ items, searchTerm, onItemClick }: ItemGridProps) => {
  // Filter items based on searchTerm (case-insensitive)
  const filteredItems = items.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Empty state component
  const EmptyState = () => (
    <div className="col-span-full flex flex-col items-center justify-center py-12 text-gray-400">
      <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
        <Search className="w-8 h-8" />
      </div>
      <p className="text-lg font-medium text-gray-500">No items found</p>
      <p className="text-sm mt-1">No items found matching "{searchTerm}"</p>
    </div>
  );

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      {filteredItems.length > 0 ? (
        filteredItems.map(item => (
          <GridItem key={item.id} item={item} onItemClick={onItemClick} />
        ))
      ) : (
        <EmptyState />
      )}
    </div>
  );
});

// Display name for debugging
ItemGrid.displayName = 'ItemGrid';

export default ItemGrid;