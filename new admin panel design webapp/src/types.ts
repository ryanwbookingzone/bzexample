import { Decimal } from 'decimal.js';

export interface Activity {
  id: string;
  name: string;
  type: 'bowling' | 'arcade' | 'escape-room' | 'axe-throwing' | 'concert' | 'sports';
  capacity: number;
  currentOccupancy: number;
  pricePerHour: number;
  status: 'available' | 'in-use' | 'maintenance' | 'reserved';
  location: string;
  maintenanceSchedule?: Date;
}

export interface Booking {
  id: string;
  activityId: string;
  customerId: string;
  startTime: Date;
  endTime: Date;
  status: 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled';
  totalAmount: number;
  paymentStatus: 'pending' | 'paid' | 'refunded';
  discountCode?: string;
  discountAmount?: number;
  notes?: string;
  guestCount: number;
  specialRequests?: string;
  checkedIn: boolean;
  orderItems?: OrderItem[];
  checkedInAt?: Date;
  completedAt?: Date;
  cancelledAt?: Date;
  cancellationReason?: string;
  refundAmount?: number;
  refundReason?: string;
  staffId?: string;
}

interface OrderItem {
  id: string;
  name: string;
  price: number;
  category: string;
  subcategory: string;
  duration?: string;
  capacity?: number;
  quantity: number;
  image: string;
}
export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  membershipLevel?: 'standard' | 'silver' | 'gold' | 'platinum';
  membershipPoints: number;
  visitHistory: Booking[];
  birthDate?: string;
  preferences?: CustomerPreferences;
  lastVisit?: Date;
  totalSpent: Decimal;
  notes?: string;
  tags?: string[];
}

export interface CustomerPreferences {
  favoriteActivities?: string[];
  dietaryRestrictions?: string[];
  communicationPreferences?: {
    email: boolean;
    sms: boolean;
    push: boolean;
  };
  marketingOptIn: boolean;
}

export interface Staff {
  id: string;
  name: string;
  role: 'admin' | 'manager' | 'operator' | 'maintenance';
  department: string;
  schedule: WorkShift[];
  activeStatus: boolean;
  permissions: string[];
  pin?: string;
  lastLogin?: Date;
  performanceMetrics?: {
    salesTotal: Decimal;
    ordersProcessed: number;
    avgOrderValue: Decimal;
    customerRating: number;
  };
}

export interface WorkShift {
  id: string;
  staffId: string;
  startTime: Date;
  endTime: Date;
  area: string;
  breaks: Break[];
  status: 'scheduled' | 'in-progress' | 'completed';
}

export interface Break {
  startTime: Date;
  endTime: Date;
  type: 'lunch' | 'rest';
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  minThreshold: number;
  lastRestocked: Date;
  supplier: string;
  location: string;
  sku: string;
  barcode?: string;
  cost: Decimal;
  price: Decimal;
  expirationDate?: Date;
  batchNumber?: string;
}

export interface Transaction {
  id: string;
  bookingId?: string;
  customerId: string;
  items: TransactionItem[];
  total: Decimal;
  subtotal: Decimal;
  tax: Decimal;
  tip?: Decimal;
  discounts: Discount[];
  paymentMethod: 'cash' | 'credit' | 'debit' | 'mobile' | 'gift_card' | 'points';
  paymentDetails: PaymentDetails;
  timestamp: Date;
  staffId: string;
  status: 'completed' | 'refunded' | 'void';
  refundReason?: string;
  notes?: string;
  receiptNumber: string;
  deviceId: string;
  locationId: string;
}

export interface TransactionItem {
  id: string;
  name: string;
  quantity: number;
  unitPrice: Decimal;
  total: Decimal;
  type: 'activity' | 'food' | 'merchandise' | 'service';
  discounts: Discount[];
  notes?: string;
  modifiers?: ItemModifier[];
  refunded: boolean;
  refundReason?: string;
}

export interface ItemModifier {
  id: string;
  name: string;
  price: Decimal;
  quantity: number;
}

export interface Discount {
  id: string;
  code: string;
  type: 'percentage' | 'fixed' | 'bogo';
  value: number;
  description: string;
}

export interface PaymentDetails {
  method: 'cash' | 'credit' | 'debit' | 'mobile' | 'gift_card' | 'points';
  amount: Decimal;
  cardType?: string;
  last4?: string;
  authCode?: string;
  reference?: string;
  cashTendered?: Decimal;
  changeGiven?: Decimal;
  giftCardNumber?: string;
  pointsUsed?: number;
}

export interface CashDrawer {
  id: string;
  status: 'open' | 'closed';
  openedAt: Date;
  closedAt?: Date;
  staffId: string;
  openingAmount: Decimal;
  expectedAmount: Decimal;
  actualAmount?: Decimal;
  discrepancy?: Decimal;
  notes?: string;
  transactions: Transaction[];
}

export interface Shift {
  id: string;
  staffId: string;
  startTime: Date;
  endTime?: Date;
  cashDrawerId: string;
  status: 'active' | 'closed';
  sales: {
    total: Decimal;
    cash: Decimal;
    card: Decimal;
    other: Decimal;
  };
  transactions: Transaction[];
  notes?: string;
}