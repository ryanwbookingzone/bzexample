import * as React from 'react';
import { Check, ChevronDown, Filter as FilterIcon } from 'lucide-react';
import { cn } from '@/shared/utils/cn';
import { Badge } from './badge';

export interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

export interface FilterDropdownProps {
  label: string;
  options: FilterOption[];
  selectedValues: string[];
  onChange: (values: string[]) => void;
  multiple?: boolean;
  showCount?: boolean;
  className?: string;
}

export function FilterDropdown({
  label,
  options,
  selectedValues = [],
  onChange,
  multiple = true,
  showCount = true,
  className,
}: FilterDropdownProps) {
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

  const handleToggle = (value: string) => {
    if (multiple) {
      const newValues = selectedValues.includes(value)
        ? selectedValues.filter((v) => v !== value)
        : [...selectedValues, value];
      onChange(newValues);
    } else {
      onChange([value]);
      setIsOpen(false);
    }
  };

  const handleClearAll = () => {
    onChange([]);
  };

  const selectedCount = selectedValues.length;
  const hasSelection = selectedCount > 0;

  return (
    <div ref={dropdownRef} className={cn('relative', className)}>
      {/* Trigger button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border transition-all duration-200',
          'min-h-[40px] sm:min-h-[40px] touch-manipulation',
          hasSelection
            ? 'border-primary-500 bg-primary-50 text-primary-700 hover:bg-primary-100'
            : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
        )}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <FilterIcon className="h-4 w-4" />
        <span className="font-medium">{label}</span>
        {hasSelection && (
          <Badge variant="primary" size="sm" rounded>
            {selectedCount}
          </Badge>
        )}
        <ChevronDown
          className={cn(
            'h-4 w-4 transition-transform duration-200',
            isOpen && 'transform rotate-180'
          )}
        />
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50 animate-scale-in">
          {/* Header with clear button */}
          {hasSelection && (
            <div className="px-3 py-2 border-b border-gray-200 flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">
                {selectedCount} selected
              </span>
              <button
                type="button"
                onClick={handleClearAll}
                className="text-sm text-primary-600 hover:text-primary-700 font-medium"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Options list */}
          <div className="max-h-64 overflow-y-auto" role="listbox">
            {options.map((option) => {
              const isSelected = selectedValues.includes(option.value);

              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleToggle(option.value)}
                  className={cn(
                    'w-full px-3 py-2 flex items-center justify-between hover:bg-gray-50 transition-colors',
                    isSelected && 'bg-primary-50'
                  )}
                  role="option"
                  aria-selected={isSelected}
                >
                  <div className="flex items-center gap-3">
                    {/* Checkbox */}
                    <div
                      className={cn(
                        'w-5 h-5 rounded border-2 flex items-center justify-center transition-all',
                        isSelected
                          ? 'bg-primary-600 border-primary-600'
                          : 'border-gray-300'
                      )}
                    >
                      {isSelected && <Check className="h-3 w-3 text-white" />}
                    </div>

                    {/* Label */}
                    <span className={cn(
                      'text-sm',
                      isSelected ? 'font-medium text-gray-900' : 'text-gray-700'
                    )}>
                      {option.label}
                    </span>
                  </div>

                  {/* Count badge */}
                  {showCount && option.count !== undefined && (
                    <Badge variant="outline" size="sm">
                      {option.count}
                    </Badge>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

