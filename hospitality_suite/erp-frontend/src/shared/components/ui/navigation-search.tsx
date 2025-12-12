'use client';

import * as React from 'react';
import { Search, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { cn } from '@/shared/utils/cn';
import { useKeyboardShortcut } from '@/lib/hooks/useKeyboardShortcut';

interface SearchResult {
  title: string;
  description?: string;
  href: string;
  category: string;
  icon?: React.ReactNode;
}

const searchablePages: SearchResult[] = [
  // Dashboard
  { title: 'Dashboard', href: '/', category: 'Overview' },
  
  // Bookings
  { title: 'Bookings', href: '/bookings', category: 'Bookings' },
  { title: 'New Booking', href: '/bookings/new', category: 'Bookings' },
  { title: 'Check-in', href: '/bookings/checkin', category: 'Bookings' },
  
  // Products
  { title: 'Activities', href: '/products/activities', category: 'Products' },
  { title: 'Add-ons', href: '/products/addons', category: 'Products' },
  { title: 'Packages', href: '/products/packages', category: 'Products' },
  
  // Promotions
  { title: 'Gift Cards', href: '/promotions/giftcards', category: 'Promotions' },
  { title: 'Coupons', href: '/promotions/coupons', category: 'Promotions' },
  { title: 'Loyalty Program', href: '/promotions/loyalty', category: 'Promotions' },
  
  // Customers
  { title: 'Customers', href: '/customers', category: 'Customers' },
  { title: 'Rewards', href: '/rewards', category: 'Customers' },
  
  // Staff & Operations
  { title: 'Staff', href: '/staff', category: 'Operations' },
  { title: 'Events', href: '/events', category: 'Operations' },
  { title: 'Maintenance', href: '/maintenance', category: 'Operations' },
  
  // Reports & Analytics
  { title: 'Analytics', href: '/analytics', category: 'Reports' },
  
  // Integrations
  { title: 'Integrations', href: '/integrations', category: 'Settings' },
  
  // Settings
  { title: 'Settings', href: '/settings', category: 'Settings' },
];

export function NavigationSearch() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const router = useRouter();
  const inputRef = React.useRef<HTMLInputElement>(null);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  // Open search with Ctrl+K
  useKeyboardShortcut(
    { key: 'k', ctrl: true },
    () => {
      setIsOpen(true);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  );

  // Close with Escape
  useKeyboardShortcut(
    { key: 'Escape' },
    () => {
      setIsOpen(false);
      setSearchTerm('');
      setSelectedIndex(0);
    },
    { enabled: isOpen }
  );

  // Filter results
  const filteredResults = React.useMemo(() => {
    if (!searchTerm.trim()) {
      return searchablePages;
    }

    const term = searchTerm.toLowerCase();
    return searchablePages.filter(
      (page) =>
        page.title.toLowerCase().includes(term) ||
        page.category.toLowerCase().includes(term) ||
        page.description?.toLowerCase().includes(term)
    );
  }, [searchTerm]);

  // Group results by category
  const groupedResults = React.useMemo(() => {
    const groups: Record<string, SearchResult[]> = {};
    filteredResults.forEach((result) => {
      if (!groups[result.category]) {
        groups[result.category] = [];
      }
      groups[result.category].push(result);
    });
    return groups;
  }, [filteredResults]);

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => 
        prev < filteredResults.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const selected = filteredResults[selectedIndex];
      if (selected) {
        handleNavigate(selected.href);
      }
    }
  };

  const handleNavigate = (href: string) => {
    router.push(href);
    setIsOpen(false);
    setSearchTerm('');
    setSelectedIndex(0);
  };

  // Close when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={cn(
          'flex items-center gap-2 px-4 py-2 rounded-lg',
          'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700',
          'text-gray-600 dark:text-gray-400 transition-colors',
          'w-full md:w-64'
        )}
      >
        <Search className="h-4 w-4" />
        <span className="text-sm">Search navigation...</span>
        <kbd className="ml-auto px-2 py-0.5 text-xs bg-gray-200 dark:bg-gray-700 rounded border border-gray-300 dark:border-gray-600">
          Ctrl+K
        </kbd>
      </button>

      {/* Search Modal */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black/50 z-50 animate-fade-in" />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 pointer-events-none">
            <div
              ref={dropdownRef}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl max-w-2xl w-full pointer-events-auto animate-scale-in"
            >
              {/* Search Input */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                <Search className="h-5 w-5 text-gray-400" />
                <input
                  ref={inputRef}
                  type="text"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setSelectedIndex(0);
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="Search for pages, features, or sections..."
                  className="flex-1 bg-transparent border-none outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500"
                  autoFocus
                />
                {searchTerm && (
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedIndex(0);
                    }}
                    className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                  >
                    <X className="h-4 w-4 text-gray-400" />
                  </button>
                )}
              </div>

              {/* Results */}
              <div className="max-h-96 overflow-y-auto p-2">
                {filteredResults.length === 0 ? (
                  <div className="py-8 text-center text-gray-500">
                    No results found for "{searchTerm}"
                  </div>
                ) : (
                  Object.entries(groupedResults).map(([category, results]) => (
                    <div key={category} className="mb-4">
                      <div className="px-3 py-1 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                        {category}
                      </div>
                      {results.map((result, index) => {
                        const globalIndex = filteredResults.indexOf(result);
                        return (
                          <button
                            key={result.href}
                            onClick={() => handleNavigate(result.href)}
                            onMouseEnter={() => setSelectedIndex(globalIndex)}
                            className={cn(
                              'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors',
                              globalIndex === selectedIndex
                                ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                                : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100'
                            )}
                          >
                            {result.icon && (
                              <div className="flex-shrink-0">{result.icon}</div>
                            )}
                            <div className="flex-1 min-w-0">
                              <div className="font-medium truncate">
                                {result.title}
                              </div>
                              {result.description && (
                                <div className="text-sm text-gray-500 dark:text-gray-400 truncate">
                                  {result.description}
                                </div>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              <div className="px-4 py-2 border-t border-gray-200 dark:border-gray-700 flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 rounded">↑↓</kbd>
                  <span>Navigate</span>
                </div>
                <div className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 rounded">Enter</kbd>
                  <span>Select</span>
                </div>
                <div className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 rounded">Esc</kbd>
                  <span>Close</span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}

