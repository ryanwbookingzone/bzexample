/**
 * Centralized exports for all SWR data fetching hooks
 * 
 * Usage:
 * import { useBookings, useActivities, useAddons } from '@/lib/hooks';
 */

// Bookings
export {
  useBookings,
  useBooking,
  useTodayBookings,
  useUpcomingBookings,
  usePendingBookings,
  type Booking,
  type BookingActivity,
  type BookingAddon,
} from './useBookings';

// Activities
export {
  useActivities,
  useActivity,
  useActivitiesByType,
  useActiveActivities,
  type Activity,
} from './useActivities';

// Add-ons
export {
  useAddons,
  useAddon,
  useAddonsByCategory,
  useEquipmentAddons,
  useFoodAddons,
  useBeverageAddons,
  useActiveAddons,
  type Addon,
} from './useAddons';

// Check-ins
export {
  useCheckins,
  useTodayCheckins,
  useActiveCheckins,
  useCheckin,
} from './useCheckins';

// Gift Cards
export {
  useGiftCards,
  useActiveGiftCards,
  useGiftCard,
} from './useGiftCards';

// Staff
export {
  useStaff,
  useActiveStaff,
  useStaffByDepartment,
  useStaffMember,
  useStaffOnShift,
  type Staff,
} from './useStaff';

// Package Availability
export {
  usePackageAvailability,
  type PackageAvailabilitySlot,
  type BulkOpenRequest,
} from './usePackageAvailability';