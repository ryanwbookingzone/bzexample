'use client';

import * as React from 'react';
import { Database, Eye, EyeOff } from 'lucide-react';
import { cn } from '@/shared/utils/cn';
import toast from 'react-hot-toast';

export function SampleDataToggle() {
  const [useSampleData, setUseSampleData] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);

  // Load saved preference
  React.useEffect(() => {
    const saved = localStorage.getItem('use-sample-data');
    if (saved === 'true') {
      setUseSampleData(true);
    }
  }, []);

  const handleToggle = async () => {
    setIsLoading(true);

    try {
      const newValue = !useSampleData;
      
      // Save preference
      localStorage.setItem('use-sample-data', newValue.toString());
      setUseSampleData(newValue);

      // Show toast
      if (newValue) {
        toast.success('Sample data enabled. The app will now show demo data for testing.', {
          icon: '🎭',
          duration: 4000,
        });
      } else {
        toast.success('Sample data disabled. The app will now show real data from your database.', {
          icon: '✅',
          duration: 4000,
        });
      }

      // Reload page to apply changes
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (error) {
      toast.error('Failed to toggle sample data mode');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={cn(
      'flex items-center gap-3 px-4 py-3 bg-white dark:bg-gray-800 rounded-lg border',
      useSampleData 
        ? 'border-warning-300 dark:border-warning-700 bg-warning-50 dark:bg-warning-900/20' 
        : 'border-gray-200 dark:border-gray-700'
    )}>
      <Database className={cn(
        'h-5 w-5',
        useSampleData ? 'text-warning-600 dark:text-warning-400' : 'text-gray-600 dark:text-gray-400'
      )} />
      
      <div className="flex-1">
        <div className="font-medium text-gray-900 dark:text-gray-100">
          Sample Data Mode
        </div>
        <div className="text-xs text-gray-600 dark:text-gray-400">
          {useSampleData 
            ? 'Using demo data for testing and development' 
            : 'Using real data from your database'}
        </div>
      </div>

      <button
        onClick={handleToggle}
        disabled={isLoading}
        className={cn(
          'relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
          useSampleData ? 'bg-warning-600' : 'bg-gray-300 dark:bg-gray-600',
          isLoading && 'opacity-50 cursor-not-allowed'
        )}
        aria-label="Toggle sample data"
        aria-checked={useSampleData}
        role="switch"
      >
        <span
          className={cn(
            'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
            useSampleData ? 'translate-x-6' : 'translate-x-1'
          )}
        />
      </button>
    </div>
  );
}

/**
 * Hook to check if sample data mode is enabled
 */
export function useSampleDataMode(): boolean {
  const [useSampleData, setUseSampleData] = React.useState(false);

  React.useEffect(() => {
    const saved = localStorage.getItem('use-sample-data');
    setUseSampleData(saved === 'true');

    // Listen for storage changes (cross-tab sync)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'use-sample-data') {
        setUseSampleData(e.newValue === 'true');
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return useSampleData;
}

/**
 * Sample data banner (shows at top of page when enabled)
 */
export function SampleDataBanner() {
  const useSampleData = useSampleDataMode();
  const [isVisible, setIsVisible] = React.useState(true);

  if (!useSampleData || !isVisible) {
    return null;
  }

  return (
    <div className="bg-warning-50 dark:bg-warning-900/20 border-b border-warning-200 dark:border-warning-800 px-4 py-2">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-2 text-warning-800 dark:text-warning-200">
          <Eye className="h-4 w-4" />
          <span className="text-sm font-medium">
            Sample Data Mode Active - You're viewing demo data
          </span>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="p-1 hover:bg-warning-100 dark:hover:bg-warning-900/40 rounded transition-colors"
          aria-label="Dismiss banner"
        >
          <EyeOff className="h-4 w-4 text-warning-600 dark:text-warning-400" />
        </button>
      </div>
    </div>
  );
}

