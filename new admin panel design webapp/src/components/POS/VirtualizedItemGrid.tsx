import React, { memo, useCallback } from 'react';
import { FixedSizeGrid as Grid } from 'react-window';
import AutoSizer from 'react-virtualized-auto-sizer';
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

interface VirtualizedItemGridProps {
  items: Item[];
  isLoading: boolean;
  onItemClick: (item: Item) => void;
}

// Memoized cell component for better performance
const Cell = memo(({ data, columnIndex, rowIndex, style }: any) => {
  const { items, onItemClick, columnCount } = data;
  const itemIndex = rowIndex * columnCount + columnIndex;
  
  if (itemIndex >= items.length) {
    return null;
  }
  
  const item = items[itemIndex];
  
  return (
    <div style={style} className="p-2">
      <button
        onClick={() => onItemClick(item)}
        className="pos-item overflow-hidden group animate-fade-in h-full w-full"
      >
        <div className="aspect-square relative overflow-hidden">
          <img 
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            decoding="async"
            fetchpriority="low"
            width="200"
            height="200"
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
    </div>
  );
});

// Empty state component
const EmptyState = () => (
  <div className="col-span-full flex flex-col items-center justify-center py-12 text-gray-400">
    <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
      <Search className="w-8 h-8" />
    </div>
    <p className="text-lg font-medium text-gray-500">No items found</p>
    <p className="text-sm mt-1">Try adjusting your search or filters</p>
  </div>
);

// Loading state component
const LoadingState = () => (
  <div className="col-span-full flex flex-col items-center justify-center py-12">
    <div className="w-16 h-16 relative">
      <div className="absolute inset-0 rounded-full border-4 border-gray-200"></div>
      <div className="absolute inset-0 rounded-full border-4 border-primary-500 border-t-transparent animate-spin"></div>
    </div>
    <p className="text-lg font-medium text-gray-500 mt-4">Loading items...</p>
  </div>
);

// Main component with memoization
const VirtualizedItemGrid = memo(({ items, isLoading, onItemClick }: VirtualizedItemGridProps) => {
  const getColumnCount = useCallback((width: number) => {
    if (width < 640) return 2; // sm
    if (width < 768) return 3; // md
    if (width < 1024) return 4; // lg
    if (width < 1280) return 5; // xl
    return 6; // 2xl
  }, []);

  if (isLoading) {
    return <LoadingState />;
  }

  if (items.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="h-full w-full">
      <AutoSizer>
        {({ height, width }) => {
          const columnCount = getColumnCount(width);
          const rowCount = Math.ceil(items.length / columnCount);
          const cellWidth = width / columnCount;
          const cellHeight = cellWidth * 1.5; // Aspect ratio for the grid cells
          
          return (
            <Grid
              className="scrollbar-hide"
              columnCount={columnCount}
              columnWidth={cellWidth}
              height={height}
              rowCount={rowCount}
              rowHeight={cellHeight}
              width={width}
              itemData={{
                items,
                onItemClick,
                columnCount
              }}
              overscanRowCount={2} // Increase overscan for smoother scrolling
            >
              {Cell}
            </Grid>
          );
        }}
      </AutoSizer>
    </div>
  );
});

// Display name for debugging
VirtualizedItemGrid.displayName = 'VirtualizedItemGrid';

export default VirtualizedItemGrid;