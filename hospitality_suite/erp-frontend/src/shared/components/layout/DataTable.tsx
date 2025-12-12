'use client';

import { ReactNode, useState } from 'react';
import { ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react';
import { cn } from '@/shared/utils/cn';
import { EmptyState } from '../ui/empty-state';
import { Skeleton } from '../ui/skeleton';

interface Column {
  key: string;
  header: string;
  render?: (value: any, row: any) => ReactNode;
  sortable?: boolean;
  align?: 'left' | 'center' | 'right';
}

interface DataTableProps {
  columns: Column[];
  data: any[];
  emptyMessage?: string;
  emptyIcon?: ReactNode;
  emptyAction?: {
    label: string;
    onClick: () => void;
  };
  isLoading?: boolean;
  zebraStripes?: boolean;
  hoverable?: boolean;
  compact?: boolean;
  className?: string;
}

type SortDirection = 'asc' | 'desc' | null;

export function DataTable({ 
  columns, 
  data, 
  emptyMessage = 'No data available',
  emptyIcon,
  emptyAction,
  isLoading = false,
  zebraStripes = true,
  hoverable = true,
  compact = false,
  className,
}: DataTableProps) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>(null);

  const handleSort = (key: string) => {
    if (sortKey === key) {
      // Cycle through: asc -> desc -> null
      if (sortDirection === 'asc') {
        setSortDirection('desc');
      } else if (sortDirection === 'desc') {
        setSortKey(null);
        setSortDirection(null);
      }
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  const sortedData = React.useMemo(() => {
    if (!sortKey || !sortDirection) return data;

    return [...data].sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];

      if (aVal === bVal) return 0;

      const comparison = aVal < bVal ? -1 : 1;
      return sortDirection === 'asc' ? comparison : -comparison;
    });
  }, [data, sortKey, sortDirection]);

  // Loading state
  if (isLoading) {
    return (
      <div className="overflow-x-auto">
        <table className={cn('w-full', className)}>
          <thead>
            <tr className="border-b-2 border-gray-200 bg-gray-50">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    'py-3 px-4 text-sm font-semibold text-gray-700',
                    col.align === 'center' && 'text-center',
                    col.align === 'right' && 'text-right',
                    col.align !== 'center' && col.align !== 'right' && 'text-left'
                  )}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[...Array(5)].map((_, i) => (
              <tr key={i} className="border-b border-gray-100">
                {columns.map((col) => (
                  <td key={col.key} className="py-4 px-4">
                    <Skeleton className="h-5 w-full" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  // Empty state
  if (data.length === 0) {
    return (
      <EmptyState
        icon={emptyIcon}
        title="No Data Found"
        description={emptyMessage}
        action={emptyAction}
      />
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className={cn('w-full', className)}>
        <thead>
          <tr className="border-b-2 border-gray-200 bg-gray-50">
            {columns.map((col) => (
              <th
                key={col.key}
                className={cn(
                  'py-3 px-4 text-sm font-semibold text-gray-700',
                  col.align === 'center' && 'text-center',
                  col.align === 'right' && 'text-right',
                  col.align !== 'center' && col.align !== 'right' && 'text-left',
                  col.sortable && 'cursor-pointer select-none hover:bg-gray-100 transition-colors'
                )}
                onClick={() => col.sortable && handleSort(col.key)}
              >
                <div className="flex items-center gap-2">
                  <span>{col.header}</span>
                  {col.sortable && (
                    <span className="text-gray-400">
                      {sortKey === col.key ? (
                        sortDirection === 'asc' ? (
                          <ArrowUp className="h-4 w-4" />
                        ) : (
                          <ArrowDown className="h-4 w-4" />
                        )
                      ) : (
                        <ArrowUpDown className="h-4 w-4 opacity-50" />
                      )}
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white">
          {sortedData.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className={cn(
                'border-b border-gray-100 transition-colors',
                zebraStripes && rowIndex % 2 === 1 && 'bg-gray-50/50',
                hoverable && 'hover:bg-primary-50/50 cursor-pointer',
                compact ? 'py-2' : 'py-4'
              )}
            >
              {columns.map((col) => (
                <td 
                  key={col.key} 
                  className={cn(
                    'px-4 text-sm text-gray-700',
                    compact ? 'py-2' : 'py-4',
                    col.align === 'center' && 'text-center',
                    col.align === 'right' && 'text-right'
                  )}
                >
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

