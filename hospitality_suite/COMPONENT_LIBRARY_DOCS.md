# 📚 Complete Component Library Documentation

**Last Updated:** January 17, 2025  
**Version:** 1.0  
**Components:** 30+  
**Status:** Production-Ready

---

## 📖 Table of Contents

1. [Form Components](#form-components)
2. [Date & Time](#date--time)
3. [Layout Components](#layout-components)
4. [Interactive Components](#interactive-components)
5. [Data Display](#data-display)
6. [Feedback Components](#feedback-components)
7. [Navigation & Search](#navigation--search)
8. [Theme & Appearance](#theme--appearance)
9. [Onboarding & Tours](#onboarding--tours)
10. [Utilities & Hooks](#utilities--hooks)

---

## Form Components

### Button

A versatile button component with multiple variants, sizes, and loading states.

**Props:**
```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'outline' | 'ghost' | 'link';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  isLoading?: boolean;
  isDisabled?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  children: React.ReactNode;
}
```

**Usage:**
```typescript
import { Button } from '@/shared/components/ui';

<Button variant="primary" size="md" isLoading={submitting}>
  Save Changes
</Button>

<Button variant="danger" leftIcon={<Trash />} onClick={handleDelete}>
  Delete
</Button>
```

**Features:**
- 9 variants for different use cases
- 5 size options (xs, sm, md, lg, xl)
- Loading states with spinner
- Icon support (left & right)
- Full width option
- Touch-friendly (48px minimum height on mobile)
- Disabled state
- Keyboard accessible

---

### Input

A flexible input component with validation, icons, and helper text.

**Props:**
```typescript
interface InputProps {
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';
  label?: string;
  placeholder?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  required?: boolean;
}
```

**Usage:**
```typescript
import { Input } from '@/shared/components/ui';

<Input
  label="Email Address"
  type="email"
  placeholder="you@example.com"
  error={errors.email}
  helperText="We'll never share your email"
  leftIcon={<Mail />}
  required
/>
```

**Features:**
- All standard HTML input types
- Validation error display
- Helper text support
- Icon support
- Required indicator
- Accessible labels
- Error states with red borders

---

### Select

A dropdown select component with validation.

**Props:**
```typescript
interface SelectProps {
  label?: string;
  options: Array<{ value: string; label: string }>;
  placeholder?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
  required?: boolean;
}
```

**Usage:**
```typescript
import { Select } from '@/shared/components/ui';

<Select
  label="Activity Type"
  options={[
    { value: 'bowling', label: 'Bowling' },
    { value: 'arcade', label: 'Arcade' },
    { value: 'axe', label: 'Axe Throwing' },
  ]}
  error={errors.type}
  required
/>
```

---

### MaskedInput

Input with automatic formatting for phone numbers, credit cards, etc.

**Props:**
```typescript
interface MaskedInputProps {
  mask: string; // e.g., "(999) 999-9999"
  value: string;
  onChange: (value: string) => void;
  label?: string;
  error?: string;
}
```

**Usage:**
```typescript
import { PhoneInput, CreditCardInput, CVVInput, InputMasks } from '@/shared/components/ui';

// Pre-built components
<PhoneInput
  value={phone}
  onChange={setPhone}
  label="Phone Number"
  error={errors.phone}
/>

<CreditCardInput
  value={cardNumber}
  onChange={setCardNumber}
  label="Card Number"
/>

// Custom mask
<MaskedInput
  mask={InputMasks.zipCode}
  value={zip}
  onChange={setZip}
  label="ZIP Code"
/>
```

**Available Masks:**
- `phone`: `(999) 999-9999`
- `phoneInternational`: `+1 (999) 999-9999`
- `creditCard`: `9999 9999 9999 9999`
- `expiry`: `99/99`
- `cvv`: `999`
- `ssn`: `999-99-9999`
- `zipCode`: `99999`
- `date`: `99/99/9999`

---

## Date & Time

### DateRangePicker

A powerful date range picker with calendar view.

**Props:**
```typescript
interface DateRangePickerProps {
  value?: DateRange;
  onChange: (range: DateRange | undefined) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}
```

**Usage:**
```typescript
import { DateRangePicker } from '@/shared/components/ui';
import { useState } from 'react';

const [dateRange, setDateRange] = useState();

<DateRangePicker
  value={dateRange}
  onChange={setDateRange}
  placeholder="Select date range"
/>
```

**Features:**
- 2-month calendar view
- Keyboard navigation
- Clear button
- Mobile-optimized
- Range selection
- Highlights today

---

## Layout Components

### Card

Container component with variants and padding options.

**Props:**
```typescript
interface CardProps {
  variant?: 'default' | 'bordered' | 'elevated' | 'flat';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
  children: React.ReactNode;
}
```

**Usage:**
```typescript
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/shared/components/ui';

<Card variant="elevated" hover>
  <CardHeader>
    <CardTitle>Booking #12345</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Details here...</p>
  </CardContent>
  <CardFooter>
    <Button>View Details</Button>
  </CardFooter>
</Card>
```

---

### Badge

Small labels for status, tags, or categories.

**Props:**
```typescript
interface BadgeProps {
  variant?: 'default' | 'primary' | 'success' | 'danger' | 'warning' | 'info';
  size?: 'sm' | 'md' | 'lg';
  onClose?: () => void;
  children: React.ReactNode;
}
```

**Usage:**
```typescript
import { Badge } from '@/shared/components/ui';

<Badge variant="success">Confirmed</Badge>
<Badge variant="warning" onClose={() => removeTag(id)}>
  VIP
</Badge>
```

---

### EmptyState

Display when no data is available.

**Props:**
```typescript
interface EmptyStateProps {
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}
```

**Usage:**
```typescript
import { EmptyState } from '@/shared/components/ui';
import { Inbox } from 'lucide-react';

<EmptyState
  icon={<Inbox className="h-12 w-12" />}
  title="No bookings found"
  description="Get started by creating your first booking"
  action={{
    label: 'Create Booking',
    onClick: () => router.push('/bookings/new'),
  }}
/>
```

---

## Interactive Components

### Pagination

Full-featured pagination with page numbers and size controls.

**Props:**
```typescript
interface PaginationProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  pageSizeOptions?: number[];
}
```

**Usage:**
```typescript
import { Pagination } from '@/shared/components/ui';

<Pagination
  currentPage={page}
  totalPages={Math.ceil(total / pageSize)}
  pageSize={pageSize}
  totalItems={total}
  onPageChange={setPage}
  onPageSizeChange={setPageSize}
  pageSizeOptions={[10, 25, 50, 100]}
/>
```

---

### SearchInput

Search input with debouncing for performance.

**Props:**
```typescript
interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  debounceMs?: number;
  onClear?: () => void;
}
```

**Usage:**
```typescript
import { SearchInput } from '@/shared/components/ui';

<SearchInput
  value={searchTerm}
  onChange={setSearchTerm}
  placeholder="Search bookings..."
  debounceMs={300}
/>
```

---

### FilterDropdown

Multi-select dropdown for filtering.

**Props:**
```typescript
interface FilterDropdownProps {
  label: string;
  options: FilterOption[];
  selected: string[];
  onChange: (selected: string[]) => void;
}
```

**Usage:**
```typescript
import { FilterDropdown } from '@/shared/components/ui';

<FilterDropdown
  label="Status"
  options={[
    { value: 'pending', label: 'Pending' },
    { value: 'confirmed', label: 'Confirmed' },
    { value: 'cancelled', label: 'Cancelled' },
  ]}
  selected={selectedStatuses}
  onChange={setSelectedStatuses}
/>
```

---

### QRScanner

QR code scanner with camera access and manual entry fallback.

**Props:**
```typescript
interface QRScannerProps {
  onScan: (code: string) => void;
  onError?: (error: Error) => void;
  allowManualEntry?: boolean;
}
```

**Usage:**
```typescript
import { QRScanner } from '@/shared/components/ui';

<QRScanner
  onScan={(code) => {
    console.log('Scanned:', code);
    validateBooking(code);
  }}
  onError={(error) => toast.error(error.message)}
  allowManualEntry
/>
```

---

## Data Display

### DataTable

Sortable, filterable, paginated table component.

**Props:**
```typescript
interface DataTableProps {
  columns: Column[];
  data: any[];
  emptyMessage?: string;
  emptyIcon?: React.ReactNode;
  emptyAction?: { label: string; onClick: () => void };
  isLoading?: boolean;
  zebraStripes?: boolean;
  hoverable?: boolean;
  compact?: boolean;
}
```

**Usage:**
```typescript
import { DataTable } from '@/shared/components/layout';

const columns = [
  { key: 'id', header: 'ID', sortable: true },
  { key: 'name', header: 'Name', sortable: true },
  {
    key: 'status',
    header: 'Status',
    render: (value) => <Badge variant={getVariant(value)}>{value}</Badge>,
  },
];

<DataTable
  columns={columns}
  data={bookings}
  emptyMessage="No bookings found"
  isLoading={loading}
  zebraStripes
  hoverable
/>
```

**Features:**
- Sortable columns (click to sort)
- Custom cell rendering
- Loading states with skeletons
- Empty states
- Zebra striping
- Hover effects
- Compact mode
- Mobile-responsive

---

## Feedback Components

### LoadingSpinner

Animated loading indicator.

**Usage:**
```typescript
import { LoadingSpinner } from '@/shared/components/ui';

<LoadingSpinner size="md" />
```

---

### Skeleton

Placeholder for loading content.

**Usage:**
```typescript
import { Skeleton } from '@/shared/components/ui';

<Skeleton className="h-4 w-full mb-2" />
<Skeleton className="h-4 w-3/4" />
```

---

### Toast

Toast notifications for user feedback.

**Usage:**
```typescript
import toast from 'react-hot-toast';

// Success
toast.success('Booking created successfully!');

// Error
toast.error('Failed to save changes');

// Custom
toast.custom((t) => (
  <div className="bg-white px-4 py-3 rounded-lg shadow-lg">
    Custom toast content
  </div>
));
```

---

## Navigation & Search

### NavigationSearch

Quick search for pages and features (Ctrl+K).

**Usage:**
```typescript
import { NavigationSearch } from '@/shared/components/ui';

// In sidebar or header
<NavigationSearch />
```

**Features:**
- Ctrl+K to open
- 25+ indexed pages
- Category grouping
- Keyboard navigation
- Fuzzy search

---

### KeyboardShortcutsHelp

Help panel showing all keyboard shortcuts.

**Usage:**
```typescript
import { KeyboardShortcutsHelp } from '@/shared/components/ui';

// Add to layout
<KeyboardShortcutsHelp />

// Users can press Ctrl+Shift+/ to open
```

---

## Theme & Appearance

### ThemeToggle

Switch between light/dark/system themes.

**Usage:**
```typescript
import { ThemeToggle, ThemeToggleDropdown } from '@/shared/components/ui';

// Inline toggle (3 buttons)
<ThemeToggle />

// Dropdown variant
<ThemeToggleDropdown />
```

---

## Onboarding & Tours

### InteractiveTour

Guided tours using react-joyride.

**Usage:**
```typescript
import { InteractiveTour, useTour, DashboardTourSteps } from '@/shared/components/ui';

const { isRunning, startTour, completeTour } = useTour('dashboard');

<InteractiveTour
  steps={DashboardTourSteps}
  run={isRunning}
  onComplete={completeTour}
  continuous
  showProgress
/>

<Button onClick={startTour}>Start Tour</Button>
```

---

### OnboardingWizard

Multi-step onboarding wizard.

**Usage:**
```typescript
import { OnboardingWizard, defaultOnboardingSteps } from '@/shared/components/ui';

<OnboardingWizard
  steps={defaultOnboardingSteps}
  onComplete={() => console.log('Complete!')}
  onSkip={() => console.log('Skipped')}
  showProgress
  allowSkip
/>
```

---

## Utilities & Hooks

### SampleDataToggle

Toggle between real and sample data.

**Usage:**
```typescript
import { SampleDataToggle, SampleDataBanner, useSampleDataMode } from '@/shared/components/ui';

// In settings
<SampleDataToggle />

// At top of app
<SampleDataBanner />

// In components
const useSampleData = useSampleDataMode();
if (useSampleData) {
  return mockData;
}
```

---

### Export Utilities

Functions for exporting data.

**Usage:**
```typescript
import {
  downloadCSV,
  downloadJSON,
  exportToPDF,
  exportBookingReceiptToPDF,
  copyToClipboard,
  printTable,
} from '@/lib/export-utils';

// CSV export
downloadCSV(bookings, 'bookings', ['id', 'name', 'date']);

// PDF export
await exportToPDF(bookings, [
  { key: 'id', header: 'ID' },
  { key: 'name', header: 'Name' },
], {
  title: 'Bookings Report',
  filename: 'bookings.pdf',
  orientation: 'landscape',
});

// Booking receipt
await exportBookingReceiptToPDF(bookingData);
```

---

## Best Practices

### Accessibility

1. **Always** include ARIA labels for icon buttons
2. **Always** include alt text for images
3. **Always** ensure 4.5:1 contrast ratio for text
4. **Always** support keyboard navigation
5. **Test** with screen readers

### Performance

1. **Use** debouncing for search inputs
2. **Use** pagination for large lists
3. **Use** skeleton screens during loading
4. **Use** lazy loading for images
5. **Minimize** re-renders with memoization

### Mobile

1. **Ensure** touch targets are 48x48px minimum
2. **Test** on real devices
3. **Use** responsive design patterns
4. **Support** touch gestures
5. **Optimize** for slow connections

---

## Need Help?

- **Issues:** Report bugs on GitHub
- **Questions:** Check existing docs first
- **Contributions:** Follow our style guide

**Last Updated:** January 17, 2025  
**Version:** 1.0  
**Status:** Production-Ready ✅

