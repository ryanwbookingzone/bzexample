'use client';

import * as React from 'react';
import { DayPicker, DateRange } from 'react-day-picker';
import { format } from 'date-fns';
import { Calendar, X } from 'lucide-react';
import { cn } from '@/shared/utils/cn';
import 'react-day-picker/dist/style.css';

export interface DateRangePickerProps {
  value?: DateRange;
  onChange: (range: DateRange | undefined) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

export function DateRangePicker({
  value,
  onChange,
  placeholder = 'Select date range',
  className,
  disabled = false,
}: DateRangePickerProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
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

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(undefined);
  };

  const formatDateRange = () => {
    if (!value?.from) return placeholder;

    if (value.to) {
      return `${format(value.from, 'MMM d, yyyy')} - ${format(value.to, 'MMM d, yyyy')}`;
    }

    return format(value.from, 'MMM d, yyyy');
  };

  return (
    <div ref={dropdownRef} className={cn('relative', className)}>
      {/* Trigger button */}
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={cn(
          'w-full flex items-center justify-between gap-2 px-4 py-2.5 text-base rounded-lg border transition-all duration-200',
          'min-h-[40px] touch-manipulation',
          disabled
            ? 'bg-gray-50 border-gray-200 text-gray-400 cursor-not-allowed'
            : value?.from
            ? 'bg-white border-primary-500 text-gray-900'
            : 'bg-white border-gray-300 text-gray-500 hover:border-gray-400',
          'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500'
        )}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
      >
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-gray-400" />
          <span className={cn(value?.from ? 'text-gray-900' : 'text-gray-500')}>
            {formatDateRange()}
          </span>
        </div>

        {value?.from && !disabled && (
          <button
            onClick={handleClear}
            className="p-1 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Clear date range"
          >
            <X className="h-4 w-4 text-gray-400" />
          </button>
        )}
      </button>

      {/* Dropdown calendar */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-200 p-4 z-50 animate-scale-in">
          <style jsx global>{`
            .rdp {
              --rdp-cell-size: 40px;
              --rdp-accent-color: #3b82f6;
              --rdp-background-color: #eff6ff;
              margin: 0;
            }
            
            .rdp-months {
              display: flex;
              gap: 1rem;
            }
            
            .rdp-month {
              margin: 0;
            }
            
            .rdp-caption {
              display: flex;
              justify-content: space-between;
              align-items: center;
              margin-bottom: 1rem;
            }
            
            .rdp-caption_label {
              font-weight: 600;
              font-size: 0.875rem;
              color: #1f2937;
            }
            
            .rdp-nav {
              display: flex;
              gap: 0.5rem;
            }
            
            .rdp-nav_button {
              width: 32px;
              height: 32px;
              border-radius: 0.375rem;
              display: flex;
              align-items: center;
              justify-content: center;
              transition: all 0.2s;
            }
            
            .rdp-nav_button:hover:not(:disabled) {
              background-color: #f3f4f6;
            }
            
            .rdp-nav_button:disabled {
              opacity: 0.3;
              cursor: not-allowed;
            }
            
            .rdp-head_cell {
              font-weight: 600;
              font-size: 0.75rem;
              color: #6b7280;
              text-transform: uppercase;
            }
            
            .rdp-cell {
              text-align: center;
            }
            
            .rdp-button {
              width: 100%;
              height: 100%;
              border-radius: 0.375rem;
              font-size: 0.875rem;
              transition: all 0.2s;
            }
            
            .rdp-button:hover:not(:disabled):not(.rdp-day_selected) {
              background-color: #f3f4f6;
            }
            
            .rdp-day_selected {
              background-color: var(--rdp-accent-color) !important;
              color: white !important;
              font-weight: 600;
            }
            
            .rdp-day_today:not(.rdp-day_selected) {
              font-weight: 600;
              color: var(--rdp-accent-color);
            }
            
            .rdp-day_outside {
              opacity: 0.3;
            }
            
            .rdp-day_disabled {
              opacity: 0.3;
              cursor: not-allowed;
            }
            
            .rdp-day_range_start,
            .rdp-day_range_end {
              background-color: var(--rdp-accent-color) !important;
              color: white !important;
            }
            
            .rdp-day_range_middle {
              background-color: var(--rdp-background-color) !important;
              color: var(--rdp-accent-color) !important;
            }
            
            @media (max-width: 640px) {
              .rdp {
                --rdp-cell-size: 36px;
              }
              
              .rdp-months {
                flex-direction: column;
              }
            }
          `}</style>

          <DayPicker
            mode="range"
            selected={value}
            onSelect={onChange}
            numberOfMonths={2}
            showOutsideDays
          />

          <div className="mt-4 pt-4 border-t border-gray-200 flex justify-end gap-2">
            <button
              onClick={() => setIsOpen(false)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

