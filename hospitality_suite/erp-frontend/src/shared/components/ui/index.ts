/**
 * UI Component Library
 * 
 * Reusable components built with Tailwind design tokens
 * 
 * Usage:
 * import { Button, Input, Select, Card, Badge } from '@/shared/components/ui';
 */

// Form Components
export { Button, type ButtonProps } from './button';
export { Input, type InputProps } from './input';
export { Select, type SelectProps, type SelectOption } from './select';

// Layout Components
export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, type CardProps } from './card';
export { Badge, type BadgeProps } from './badge';
export { EmptyState, type EmptyStateProps } from './empty-state';

// Interactive Components
export { Pagination, type PaginationProps } from './pagination';
export { SearchInput, type SearchInputProps } from './search-input';
export { FilterDropdown, type FilterDropdownProps, type FilterOption } from './filter-dropdown';
export { QRScanner, type QRScannerProps } from './qr-scanner';

// Feedback Components
export { LoadingSpinner } from './loading-spinner';
export { Skeleton } from './skeleton';
export { ToastProvider } from './toast';

// Date & Time
export { DateRangePicker, type DateRangePickerProps } from './date-range-picker';

// Advanced Inputs
export {
  MaskedInput,
  PhoneInput,
  CreditCardInput,
  ExpiryInput,
  CVVInput,
  ZipCodeInput,
  InputMasks,
  type MaskedInputProps,
} from './masked-input';

// Theme
export { ThemeToggle, ThemeToggleDropdown } from './theme-toggle';

// Navigation & Search
export { NavigationSearch } from './navigation-search';
export { KeyboardShortcutsHelp } from './keyboard-shortcuts-help';

// Onboarding & Tours
export {
  InteractiveTour,
  useTour,
  DashboardTourSteps,
  BookingsTourSteps,
  type TourStep,
  type InteractiveTourProps,
} from './interactive-tour';
export {
  OnboardingWizard,
  defaultOnboardingSteps,
} from './onboarding-wizard';

// Utilities
export { SampleDataToggle, SampleDataBanner, useSampleDataMode } from './sample-data-toggle';

// Notifications
export { Notifications, useNotifications, type Notification } from './notifications';

// Activity Feed
export { ActivityFeed, type ActivityItem } from './activity-feed';

// Bulk Actions
export { BulkActions, useBulkSelection } from './bulk-actions';

// Advanced Filters
export { AdvancedFilters } from './advanced-filters';

