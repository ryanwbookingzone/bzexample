/**
 * Shared TypeScript Types
 * Used across all modules
 */

// Common Types
export type Status = 'active' | 'inactive' | 'pending' | 'cancelled';
export type Priority = 'low' | 'medium' | 'high' | 'urgent';

// Pagination
export interface PaginationParams {
  page: number;
  pageSize: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

// API Response
export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
}

// Guest/Customer
export interface Guest {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address?: Address;
  dateOfBirth?: string;
  nationality?: string;
  idType?: string;
  idNumber?: string;
  preferences?: GuestPreferences;
  loyaltyPoints?: number;
  vip?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface GuestPreferences {
  roomType?: string;
  bedType?: string;
  floor?: string;
  smoking?: boolean;
  amenities?: string[];
  dietaryRestrictions?: string[];
  notes?: string;
}

// Reservation
export interface Reservation {
  id: string;
  confirmationNumber: string;
  guestId: string;
  guest?: Guest;
  roomTypeId: string;
  roomId?: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  status: 'confirmed' | 'checked-in' | 'checked-out' | 'cancelled' | 'no-show';
  rateCode?: string;
  rateAmount: number;
  totalAmount: number;
  deposit?: number;
  balance: number;
  packages?: string[];
  specialRequests?: string;
  notes?: string;
  source?: string;
  createdAt: string;
  updatedAt: string;
}

// Room
export interface Room {
  id: string;
  number: string;
  floor: number;
  type: RoomType;
  status: 'clean' | 'dirty' | 'inspected' | 'occupied' | 'maintenance' | 'out-of-order';
  features: string[];
  maxOccupancy: number;
  smoking: boolean;
  accessible: boolean;
  notes?: string;
}

export interface RoomType {
  id: string;
  name: string;
  description: string;
  maxOccupancy: number;
  bedType: string;
  bedCount: number;
  size: number; // square feet
  features: string[];
  baseRate: number;
  images?: string[];
}

// Folio (Guest Bill)
export interface Folio {
  id: string;
  reservationId: string;
  guestName: string;
  roomNumber: string;
  checkIn: string;
  checkOut: string;
  charges: Charge[];
  payments: Payment[];
  balance: number;
  status: 'open' | 'closed';
}

export interface Charge {
  id: string;
  folioId: string;
  date: string;
  description: string;
  amount: number;
  category: 'room' | 'food' | 'beverage' | 'phone' | 'laundry' | 'minibar' | 'other';
  taxable: boolean;
  tax?: number;
}

export interface Payment {
  id: string;
  folioId: string;
  date: string;
  amount: number;
  method: 'cash' | 'card' | 'check' | 'wire' | 'comp';
  reference?: string;
  cardLast4?: string;
  transactionId?: string;
}

// Housekeeping
export interface HousekeepingTask {
  id: string;
  roomId: string;
  roomNumber: string;
  type: 'cleaning' | 'deep-clean' | 'inspection' | 'maintenance' | 'turndown';
  priority: Priority;
  status: 'pending' | 'in-progress' | 'completed' | 'verified';
  assignedTo?: string;
  assignedAt?: string;
  startedAt?: string;
  completedAt?: string;
  notes?: string;
}

// POS
export interface POSOrder {
  id: string;
  orderNumber: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  tip?: number;
  total: number;
  status: 'pending' | 'preparing' | 'ready' | 'delivered' | 'paid' | 'cancelled';
  tableNumber?: string;
  roomCharge?: string;
  server?: string;
  createdAt: string;
  paidAt?: string;
}

export interface OrderItem {
  id: string;
  menuItemId: string;
  name: string;
  quantity: number;
  price: number;
  modifiers?: ItemModifier[];
  specialInstructions?: string;
  total: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  category: string;
  price: number;
  available: boolean;
  preparationTime?: number;
  allergens?: string[];
  image?: string;
}

export interface ItemModifier {
  id: string;
  name: string;
  price: number;
}

// Inventory
export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  unit: string;
  quantity: number;
  reorderPoint: number;
  reorderQuantity: number;
  cost: number;
  supplier?: string;
  location?: string;
  lastRestocked?: string;
}

// Finance
export interface GLAccount {
  id: string;
  accountNumber: string;
  name: string;
  type: 'asset' | 'liability' | 'equity' | 'revenue' | 'expense';
  balance: number;
  active: boolean;
}

export interface JournalEntry {
  id: string;
  date: string;
  description: string;
  entries: JournalEntryLine[];
  posted: boolean;
  createdBy: string;
  createdAt: string;
}

export interface JournalEntryLine {
  accountId: string;
  account?: GLAccount;
  debit?: number;
  credit?: number;
  description?: string;
}

// Employee
export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  hireDate: string;
  status: 'active' | 'on-leave' | 'terminated';
  hourlyRate?: number;
  salary?: number;
}

// Common Filters
export interface DateRange {
  startDate: string;
  endDate: string;
}

export interface SearchFilters {
  search?: string;
  status?: string;
  dateRange?: DateRange;
  [key: string]: any;
}

