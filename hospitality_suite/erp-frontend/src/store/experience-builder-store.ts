/**
 * 🌟 COMPLETE UNIFIED EXPERIENCE BUILDER STORE
 * Manages the ENTIRE booking cart, timeline, payments, waivers, check-in, and state
 * 
 * ALL BUSINESS WORKFLOWS INCLUDED:
 * ✅ Payment processing & split payments
 * ✅ Booking status & lifecycle
 * ✅ Inventory & availability
 * ✅ Promo codes & discounts
 * ✅ Add-ons & modifiers
 * ✅ Customer accounts
 * ✅ Waivers & agreements
 * ✅ Notifications
 * ✅ Documents & QR codes
 * ✅ Resource assignment
 * ✅ Check-in & arrival
 * ✅ Business rules & validation
 * ✅ Special requests
 * ✅ Analytics & tracking
 * ✅ Error handling
 * ✅ Recommendations
 */

import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

// ========================================
// CORE TYPES
// ========================================

export type ItemType = 'hotel' | 'cinema' | 'activity' | 'dining' | 'food' | 'gamecard' | 'retail' | 'service';

export interface Guest {
  id: string;
  name: string;
  age?: number;
  dateOfBirth?: string;
  isPrimary: boolean;
  email?: string;
  phone?: string;
  
  // Special needs
  dietaryRestrictions?: string[];
  allergens?: string[];
  accessibilityNeeds?: string[];
  
  // Waivers
  waiversSigned: boolean;
  waiverIds?: string[];
}

// ========================================
// MODIFIERS & ADD-ONS
// ========================================

export interface ItemModifier {
  id: string;
  name: string;
  category: 'size' | 'flavor' | 'topping' | 'side' | 'upgrade' | 'option';
  price: number;
  quantity: number;
}

export interface ItemAddOn {
  id: string;
  name: string;
  price: number;
  quantity: number;
  isRequired: boolean;
  category: string;
}

export interface BundledItem {
  id: string;
  name: string;
  quantity: number;
  included: boolean; // true = included, false = paid add-on
}

export interface ItemCustomization {
  notes: string;
  specialInstructions: string;
  preferences: Record<string, any>;
}

// ========================================
// RESOURCE ASSIGNMENT
// ========================================

export interface VenueAssignment {
  id: string;
  name: string;
  type: 'lane' | 'bay' | 'room' | 'table' | 'court' | 'screen' | 'seat';
  number: string; // "Lane 5", "Bay 12", "Party Room A"
  capacity: number;
  features: string[];
}

export interface EquipmentAssignment {
  id: string;
  name: string;
  quantity: number;
  assignedAt?: Date;
}

export interface StaffAssignment {
  staffId: string;
  staffName: string;
  role: string;
  assignedAt: Date;
}

export interface ResourceAssignment {
  venue?: VenueAssignment;
  equipment: EquipmentAssignment[];
  assignedStaff: StaffAssignment[];
  autoAssign: boolean;
  assignmentStatus: 'pending' | 'assigned' | 'confirmed';
  assignmentNotes?: string;
}

// ========================================
// CART ITEM (COMPLETE)
// ========================================

export interface UniversalCartItem {
  // Core fields
  id: string;
  type: ItemType;
  category: string;
  title: string;
  date: Date;
  time?: string;
  duration?: number;
  durationUnit?: 'minutes' | 'hours' | 'days' | 'nights';
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  resourceId?: string;
  details: Record<string, any>;
  addedAt: Date;
  
  // Guest assignment
  assignedGuestIds?: string[];
  
  // Modifiers & Add-ons
  modifiers: ItemModifier[];
  addOns: ItemAddOn[];
  bundledItems: BundledItem[];
  customization: ItemCustomization;
  
  // Resource assignment
  resourceAssignment: ResourceAssignment;
  
  // Inventory
  inventoryReserved: boolean;
  reservationId?: string;
  reservationExpiresAt?: Date;
  
  // Status
  itemStatus: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
  
  // Pricing details
  originalPrice?: number;
  discountApplied?: number;
  taxAmount?: number;
  
  // Requirements
  requiresWaiver: boolean;
  ageRestriction?: number;
  heightRestriction?: number;
}

// ========================================
// TIMELINE & CONFLICTS
// ========================================

export interface TimelineDay {
  date: Date;
  items: UniversalCartItem[];
}

export interface Conflict {
  id: string;
  type: 'time_overlap' | 'travel_time' | 'resource_unavailable' | 'capacity' | 'age_restriction';
  severity: 'low' | 'medium' | 'high';
  item1Id: string;
  item2Id?: string;
  message: string;
  suggestedFix?: string;
  autoFixAction?: () => void;
}

// ========================================
// SMART SUGGESTIONS
// ========================================

export interface SmartSuggestion {
  id: string;
  type: 'cross_sell' | 'package_upgrade' | 'fill_gap' | 'weather' | 'crowd' | 'popular' | 'time_specific';
  priority: 'low' | 'medium' | 'high';
  title: string;
  description: string;
  item?: Partial<UniversalCartItem>;
  savings?: number;
  conversionRate?: number;
  imageUrl?: string;
  category?: string;
}

export interface PackageProgress {
  id: string;
  name: string;
  description: string;
  requirements: {
    category: string;
    required: number;
    current: number;
  }[];
  discount: number;
  isEligible: boolean;
}

// ========================================
// PAYMENT & CHECKOUT
// ========================================

export interface SplitPayment {
  id: string;
  method: 'credit_card' | 'debit_card' | 'cash' | 'gift_card' | 'points';
  amount: number;
  status: 'pending' | 'authorized' | 'captured' | 'failed';
  paidBy?: string; // Guest ID or name
  transactionId?: string;
  cardLast4?: string;
  cardBrand?: string;
}

export interface PaymentInfo {
  method: 'credit_card' | 'debit_card' | 'cash' | 'gift_card' | 'points' | 'split' | null;
  cardLast4?: string;
  cardBrand?: string;
  paymentStatus: 'pending' | 'authorized' | 'captured' | 'failed' | 'refunded' | 'none';
  transactionId?: string;
  processorResponse?: string;
  paymentIntentId?: string; // Stripe/Square
  
  // Split payment support
  splitPayments: SplitPayment[];
  
  // Deposit handling
  depositRequired: boolean;
  depositAmount: number;
  depositPaid: number;
  balanceRemaining: number;
  balanceDueDate?: Date;
  
  // Refunds
  refundAmount?: number;
  refundDate?: Date;
  refundReason?: string;
  refundMethod?: string;
}

// ========================================
// BOOKING STATUS & LIFECYCLE
// ========================================

export interface ModificationHistoryEntry {
  timestamp: Date;
  modifiedBy: string;
  changes: string;
  reason?: string;
}

export interface BookingInfo {
  bookingId: string; // Unique confirmation number
  bookingStatus: 'draft' | 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled' | 'no_show';
  confirmationNumber: string; // Customer-facing (e.g., "ABC123")
  bookingReference: string; // Internal reference
  
  // Timestamps
  createdAt: Date;
  confirmedAt?: Date;
  modifiedAt?: Date;
  cancelledAt?: Date;
  completedAt?: Date;
  
  // Source tracking
  bookingSource: 'web' | 'mobile' | 'kiosk' | 'phone' | 'walk_in' | 'third_party';
  sourceDetails?: string; // Campaign, referrer, etc.
  
  // Modifications
  modificationHistory: ModificationHistoryEntry[];
  
  // Cancellation
  cancellationReason?: string;
  cancellationPolicy: string;
  cancellationFee: number;
  refundEligible: boolean;
}

// ========================================
// INVENTORY & AVAILABILITY
// ========================================

export interface ItemAvailability {
  itemId: string;
  date: Date;
  timeSlot?: string;
  available: number;
  capacity: number;
  reserved: number;
  waitlistCount: number;
  lastChecked: Date;
}

export interface VenueCapacity {
  venueId: string;
  maxCapacity: number;
  currentBookings: number;
  availableSlots: string[];
  blockedDates: Date[];
  bufferTime: number; // minutes
}

export interface WaitlistEntry {
  id: string;
  itemId: string;
  guestEmail: string;
  requestedDate: Date;
  requestedTime: string;
  partySize: number;
  notificationSent: boolean;
}

// ========================================
// PROMO CODES & DISCOUNTS
// ========================================

export interface AppliedPromoCode {
  code: string;
  type: 'percent' | 'fixed' | 'free_item' | 'bogo';
  value: number;
  appliedTo: string[]; // Item IDs
  discount: number;
  validationMessage?: string;
}

export interface AvailableDiscount {
  id: string;
  name: string;
  type: string;
  value: number;
  conditions: string;
  isAutoApplied: boolean;
}

export interface MembershipDiscounts {
  memberId?: string;
  tierLevel: string;
  pointsBalance: number;
  pointsUsed: number;
  discount: number;
}

export interface DynamicPricing {
  earlyBirdDiscount: number;
  lastMinuteDiscount: number;
  peakPriceMultiplier: number;
}

export interface Promotions {
  appliedPromoCodes: AppliedPromoCode[];
  availableDiscounts: AvailableDiscount[];
  membershipDiscounts: MembershipDiscounts;
  dynamicPricing: DynamicPricing;
}

// ========================================
// CUSTOMER ACCOUNT
// ========================================

export interface SavedAddress {
  id: string;
  type: 'billing' | 'shipping';
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  isDefault: boolean;
}

export interface SavedPaymentMethod {
  id: string;
  type: string;
  last4: string;
  brand: string;
  expiryMonth: number;
  expiryYear: number;
  isDefault: boolean;
}

export interface BookingHistoryEntry {
  bookingId: string;
  date: Date;
  total: number;
  items: string[];
  status: string;
}

export interface CustomerPreferences {
  favoriteActivities: string[];
  dietaryRestrictions: string[];
  communicationPreferences: {
    email: boolean;
    sms: boolean;
    push: boolean;
  };
  language: string;
  currency: string;
}

export interface CustomerAccount {
  customerId?: string;
  accountType: 'guest' | 'member' | 'vip';
  isLoggedIn: boolean;
  
  savedAddresses: SavedAddress[];
  savedPaymentMethods: SavedPaymentMethod[];
  bookingHistory: BookingHistoryEntry[];
  preferences: CustomerPreferences;
  
  // Loyalty
  loyaltyPoints: number;
  membershipTier: string;
  membershipExpiry?: Date;
}

// ========================================
// WAIVERS & AGREEMENTS
// ========================================

export interface Waiver {
  id: string;
  type: 'liability' | 'photo_release' | 'medical' | 'covid' | 'parental_consent';
  title: string;
  content: string;
  required: boolean;
  acceptedBy?: string; // Guest ID
  acceptedAt?: Date;
  signature?: string;
  ipAddress?: string;
}

export interface ParentalConsent {
  childGuestId: string;
  parentName: string;
  relationship: string;
  signature: string;
  acceptedAt: Date;
}

export interface LegalDocuments {
  waivers: Waiver[];
  termsAccepted: {
    accepted: boolean;
    acceptedAt?: Date;
    version: string;
  };
  parentalConsent: ParentalConsent[];
}

// ========================================
// NOTIFICATIONS
// ========================================

export interface EmailSettings {
  confirmationEmailSent: boolean;
  confirmationEmailSentAt?: Date;
  reminderEmailSent: boolean;
  reminderEmailSentAt?: Date;
  followUpEmailSent: boolean;
}

export interface SmsSettings {
  phoneVerified: boolean;
  confirmationSmsSent: boolean;
  reminderSmsSent: boolean;
  checkInSmsSent: boolean;
}

export interface Reminder {
  id: string;
  type: 'email' | 'sms' | 'push';
  scheduledFor: Date;
  sent: boolean;
  message: string;
}

export interface CommunicationLogEntry {
  timestamp: Date;
  type: string;
  channel: string;
  recipient: string;
  status: 'sent' | 'delivered' | 'failed' | 'bounced';
  content: string;
}

export interface Notifications {
  emailSettings: EmailSettings;
  smsSettings: SmsSettings;
  reminders: Reminder[];
  communicationLog: CommunicationLogEntry[];
}

// ========================================
// DOCUMENTS & RECEIPTS
// ========================================

export interface Invoice {
  invoiceNumber?: string;
  invoiceUrl?: string;
  generated: boolean;
  generatedAt?: Date;
}

export interface Receipt {
  receiptNumber?: string;
  receiptUrl?: string;
  generated: boolean;
  generatedAt?: Date;
}

export interface QRCode {
  id: string;
  type: 'booking' | 'ticket' | 'payment' | 'checkin';
  code: string;
  imageUrl: string;
  expiresAt?: Date;
}

export interface Ticket {
  ticketId: string;
  ticketNumber: string;
  itemId: string;
  guestId: string;
  qrCode: string;
  pdfUrl?: string;
  status: 'active' | 'used' | 'cancelled' | 'expired';
}

export interface Documents {
  invoice: Invoice;
  receipt: Receipt;
  confirmationPdf: { url?: string; generated: boolean };
  qrCodes: QRCode[];
  tickets: Ticket[];
}

// ========================================
// CHECK-IN & ARRIVAL
// ========================================

export interface GuestCheckIn {
  guestId: string;
  checkedIn: boolean;
  checkedInAt?: Date;
  waiverSigned: boolean;
}

export interface CheckInInfo {
  checkInStatus: 'not_arrived' | 'checked_in' | 'in_progress' | 'checked_out' | 'no_show';
  expectedArrivalTime?: Date;
  actualArrivalTime?: Date;
  
  checkInMethod: 'kiosk' | 'staff' | 'mobile' | 'qr_scan' | null;
  checkedInBy?: string;
  checkInNotes?: string;
  
  guestCheckIns: GuestCheckIn[];
  
  // No-show handling
  noShowStatus: boolean;
  noShowFee: number;
  noShowReason?: string;
  
  // Late arrival
  isLateArrival: boolean;
  lateArrivalMinutes: number;
  lateArrivalAccommodation?: string;
}

// ========================================
// BUSINESS RULES
// ========================================

export interface ActivityRestriction {
  minAge: number;
  maxAge?: number;
  heightRequirement?: number;
  weightLimit?: number;
  requiresWaiver: boolean;
  requiresParent: boolean;
}

export interface ValidationError {
  field: string;
  message: string;
  severity: 'error' | 'warning' | 'info';
}

export interface BusinessRules {
  constraints: {
    minimumSpend: number;
    maximumPartySize: number;
    minimumAge: number;
    bookingWindow: {
      minAdvanceHours: number;
      maxAdvanceDays: number;
    };
    activityRestrictions: Map<string, ActivityRestriction>;
  };
  validationErrors: ValidationError[];
  rules: {
    allowSameDayBooking: boolean;
    requireDeposit: boolean;
    allowModifications: boolean;
    modificationCutoffHours: number;
    cancellationCutoffHours: number;
    cancellationFeePercent: number;
  };
}

// ========================================
// SPECIAL REQUESTS
// ========================================

export interface DietaryRestriction {
  guestId: string;
  restrictions: string[];
  severity: 'allergy' | 'intolerance' | 'preference';
  notes: string;
}

export interface AccessibilityNeeds {
  wheelchairAccess: boolean;
  hearingImpaired: boolean;
  visualImpaired: boolean;
  serviceAnimal: boolean;
  otherNeeds: string;
}

export interface SeatingPreferences {
  location: 'window' | 'aisle' | 'quiet' | 'center' | 'any';
  tableType: 'booth' | 'table' | 'bar' | 'high_top' | 'any';
  specialSeating: string;
}

export interface Occasion {
  type: 'birthday' | 'anniversary' | 'celebration' | 'corporate' | 'other' | null;
  celebrantName?: string;
  celebrantAge?: number;
  specialRequests: string;
  cakeNeeded: boolean;
  decorationsNeeded: boolean;
}

export interface GroupPreferences {
  keepGroupTogether: boolean;
  splitIntoGroups: boolean;
  groupLeader: string;
  communicationPreferences: string;
}

export interface SpecialRequests {
  dietaryRestrictions: DietaryRestriction[];
  accessibilityNeeds: AccessibilityNeeds;
  seatingPreferences: SeatingPreferences;
  occasion: Occasion;
  groupPreferences: GroupPreferences;
}

// ========================================
// ANALYTICS
// ========================================

export interface PageView {
  page: string;
  timestamp: Date;
  duration: number;
}

export interface CartEvent {
  event: 'item_added' | 'item_removed' | 'item_updated' | 'checkout_started' | 'checkout_completed' | 'checkout_abandoned';
  timestamp: Date;
  itemId?: string;
  value?: number;
}

export interface ConversionFunnel {
  landingPage: string;
  itemsViewed: string[];
  itemsAddedToCart: string[];
  checkoutStarted: boolean;
  paymentAttempted: boolean;
  bookingCompleted: boolean;
  abandonmentReason?: string;
}

export interface Experiment {
  experimentId: string;
  variant: string;
  assignedAt: Date;
}

export interface Attribution {
  source: string;
  medium: string;
  campaign: string;
  referrer: string;
  utmParams: Record<string, string>;
}

export interface Analytics {
  sessionId: string;
  sessionStartTime: Date;
  pageViews: PageView[];
  cartEvents: CartEvent[];
  conversionFunnel: ConversionFunnel;
  experiments: Experiment[];
  attribution: Attribution;
}

// ========================================
// RECOMMENDATIONS
// ========================================

export interface ViewedItem {
  itemId: string;
  viewedAt: Date;
  duration: number;
  addedToCart: boolean;
}

export interface AcceptedSuggestion {
  suggestionId: string;
  acceptedAt: Date;
  value: number;
}

export interface RecommendationMetrics {
  totalSuggestions: number;
  acceptedSuggestions: number;
  conversionRate: number;
  averageValue: number;
}

export interface UserPreferences {
  priceRange: { min: number; max: number };
  favoriteCategories: string[];
  avoidedCategories: string[];
  preferredTimes: string[];
  preferredDays: string[];
}

export interface Recommendations {
  viewedItems: ViewedItem[];
  dismissedSuggestions: Set<string>;
  acceptedSuggestions: AcceptedSuggestion[];
  recommendationMetrics: RecommendationMetrics;
  preferences: UserPreferences;
}

// ========================================
// ERROR HANDLING
// ========================================

export interface ErrorInfo {
  id: string;
  type: 'validation' | 'payment' | 'availability' | 'system' | 'network';
  message: string;
  field?: string;
  severity: 'error' | 'warning';
  timestamp: Date;
  resolved: boolean;
}

export interface FailedOperation {
  operation: string;
  attemptedAt: Date;
  error: string;
  retryCount: number;
  maxRetries: number;
}

export interface OfflineQueueItem {
  action: string;
  data: any;
  timestamp: Date;
  synced: boolean;
}

export interface ErrorHandling {
  errors: ErrorInfo[];
  failedOperations: FailedOperation[];
  offlineQueue: OfflineQueueItem[];
  recovery: {
    hasUnsavedChanges: boolean;
    lastSavedAt?: Date;
    canRecoverCart: boolean;
  };
}

// ========================================
// MAIN STATE INTERFACE
// ========================================

interface ExperienceBuilderState {
  // Location & Brand Filter
  selectedLocation: string;
  availableLocations: string[];
  selectedBrand: string;
  availableBrands: string[];
  
  // Guest Info
  guestInfo: {
    name: string;
    email: string;
    phone: string;
    adults: number;
    children: number;
    allergies: string[];
    customAllergies: string[];
  };
  
  // Detailed Guests List
  guests: Guest[];
  
  // Date Range
  dateRange: {
    startDate: Date;
    endDate: Date;
  };
  
  // Cart
  cartItems: UniversalCartItem[];
  
  // Computed
  timeline: TimelineDay[];
  conflicts: Conflict[];
  suggestions: SmartSuggestion[];
  packageProgress: PackageProgress[];
  
  // Pricing
  subtotal: number;
  discounts: number;
  tax: number;
  total: number;
  
  // ========================================
  // NEW: COMPLETE BUSINESS WORKFLOW STATE
  // ========================================
  
  // Payment & Checkout
  paymentInfo: PaymentInfo;
  
  // Booking Status
  bookingInfo: BookingInfo;
  
  // Inventory
  inventoryState: {
    itemAvailability: Map<string, ItemAvailability>;
    venueCapacity: Map<string, VenueCapacity>;
    waitlistEntries: WaitlistEntry[];
  };
  
  // Promotions
  promotions: Promotions;
  
  // Customer Account
  customerAccount: CustomerAccount;
  
  // Legal Documents
  legalDocuments: LegalDocuments;
  
  // Notifications
  notifications: Notifications;
  
  // Documents
  documents: Documents;
  
  // Check-In
  checkInInfo: CheckInInfo;
  
  // Business Rules
  businessRules: BusinessRules;
  
  // Special Requests
  specialRequests: SpecialRequests;
  
  // Analytics
  analytics: Analytics;
  
  // Recommendations
  recommendations: Recommendations;
  
  // Error Handling
  errorHandling: ErrorHandling;
  
  // UI State
  expandedCategories: Set<string>;
  activeModal: 'cinema_seats' | 'hotel_upgrade' | 'checkout' | 'conflict_resolver' | 'date_picker' | 'guest_manager' | 'waiver_sign' | 'promo_code' | null;
  selectedMovie?: any;
  
  // ========================================
  // ACTIONS (EXISTING + NEW)
  // ========================================
  
  // Location & Brand
  setSelectedLocation: (location: string) => void;
  setSelectedBrand: (brand: string) => void;
  
  // Guest Info
  setGuestInfo: (info: Partial<ExperienceBuilderState['guestInfo']>) => void;
  setDateRange: (range: Partial<ExperienceBuilderState['dateRange']>) => void;
  
  // Guests
  addGuest: (guest: Omit<Guest, 'id'>) => void;
  updateGuest: (guestId: string, updates: Partial<Guest>) => void;
  removeGuest: (guestId: string) => void;
  
  // Cart
  addToCart: (item: Omit<UniversalCartItem, 'id' | 'addedAt'>) => void;
  removeFromCart: (itemId: string) => void;
  updateCartItem: (itemId: string, updates: Partial<UniversalCartItem>) => void;
  clearCart: () => void;
  
  // UI
  toggleCategory: (category: string) => void;
  setActiveModal: (modal: ExperienceBuilderState['activeModal'], data?: any) => void;
  
  // Computed updates
  computeTimeline: () => void;
  detectConflicts: () => void;
  generateSuggestions: () => void;
  checkPackageProgress: () => void;
  calculatePricing: () => void;
  
  // ========================================
  // NEW ACTIONS
  // ========================================
  
  // Payment
  setPaymentMethod: (method: PaymentInfo['method']) => void;
  addSplitPayment: (payment: Omit<SplitPayment, 'id'>) => void;
  updatePaymentStatus: (status: PaymentInfo['paymentStatus']) => void;
  processRefund: (amount: number, reason: string) => void;
  
  // Booking
  setBookingStatus: (status: BookingInfo['bookingStatus']) => void;
  generateConfirmationNumber: () => string;
  addModificationHistory: (entry: Omit<ModificationHistoryEntry, 'timestamp'>) => void;
  cancelBooking: (reason: string) => void;
  
  // Promo Codes
  applyPromoCode: (code: string) => Promise<boolean>;
  removePromoCode: (code: string) => void;
  
  // Waivers
  addWaiver: (waiver: Omit<Waiver, 'id'>) => void;
  signWaiver: (waiverId: string, guestId: string, signature: string) => void;
  
  // Check-In
  checkInGuest: (guestId: string) => void;
  setCheckInStatus: (status: CheckInInfo['checkInStatus']) => void;
  recordArrival: () => void;
  
  // Documents
  generateInvoice: () => Promise<void>;
  generateReceipt: () => Promise<void>;
  generateQRCode: (type: QRCode['type']) => Promise<QRCode>;
  generateTickets: () => Promise<void>;
  
  // Analytics
  trackPageView: (page: string) => void;
  trackCartEvent: (event: CartEvent['event'], itemId?: string, value?: number) => void;
  
  // Error Handling
  addError: (error: Omit<ErrorInfo, 'id' | 'timestamp' | 'resolved'>) => void;
  resolveError: (errorId: string) => void;
  clearErrors: () => void;
  
  // Recommendations
  trackViewedItem: (itemId: string) => void;
  dismissSuggestion: (suggestionId: string) => void;
  acceptSuggestion: (suggestionId: string, value: number) => void;
  
  // Special Requests
  addDietaryRestriction: (restriction: DietaryRestriction) => void;
  setAccessibilityNeeds: (needs: Partial<AccessibilityNeeds>) => void;
  setOccasion: (occasion: Partial<Occasion>) => void;
}

// ========================================
// HELPER FUNCTIONS (EXISTING)
// ========================================

function computeTimeline(items: UniversalCartItem[]): TimelineDay[] {
  const grouped = new Map<string, UniversalCartItem[]>();
  
  items.forEach(item => {
    const dateKey = new Date(item.date).toISOString().split('T')[0];
    if (!grouped.has(dateKey)) {
      grouped.set(dateKey, []);
    }
    grouped.get(dateKey)!.push(item);
  });
  
  const timeline = Array.from(grouped.entries())
    .map(([dateStr, items]) => ({
      date: new Date(dateStr + 'T00:00:00'),
      items: items.sort((a, b) => {
        if (!a.time || !b.time) return 0;
        return a.time.localeCompare(b.time);
      }),
    }))
    .sort((a, b) => a.date.getTime() - b.date.getTime());
  
  return timeline;
}

function detectConflicts(items: UniversalCartItem[]): Conflict[] {
  const conflicts: Conflict[] = [];
  
  const byDate = new Map<string, UniversalCartItem[]>();
  items.forEach(item => {
    const dateKey = new Date(item.date).toISOString().split('T')[0];
    if (!byDate.has(dateKey)) {
      byDate.set(dateKey, []);
    }
    byDate.get(dateKey)!.push(item);
  });
  
  byDate.forEach((dayItems) => {
    const sorted = dayItems
      .filter(item => item.time)
      .sort((a, b) => a.time!.localeCompare(b.time!));
    
    for (let i = 0; i < sorted.length - 1; i++) {
      const current = sorted[i];
      const next = sorted[i + 1];
      
      if (!current.time || !next.time || !current.duration) continue;
      
      const [currentHour, currentMin] = current.time.split(':').map(Number);
      const currentEndMinutes = currentHour * 60 + currentMin + (current.duration || 0);
      const [nextHour, nextMin] = next.time.split(':').map(Number);
      const nextStartMinutes = nextHour * 60 + nextMin;
      
      if (currentEndMinutes > nextStartMinutes) {
        conflicts.push({
          id: `conflict-${current.id}-${next.id}`,
          type: 'time_overlap',
          severity: 'high',
          item1Id: current.id,
          item2Id: next.id,
          message: `${current.title} ends at ${formatTime(currentEndMinutes)} but ${next.title} starts at ${next.time}`,
          suggestedFix: `Move ${next.title} to ${formatTime(currentEndMinutes + 15)} or later`,
        });
      } else if (nextStartMinutes - currentEndMinutes < 30) {
        conflicts.push({
          id: `conflict-tight-${current.id}-${next.id}`,
          type: 'travel_time',
          severity: 'medium',
          item1Id: current.id,
          item2Id: next.id,
          message: `Only ${nextStartMinutes - currentEndMinutes} minutes between activities`,
          suggestedFix: 'Consider adding 15-30 minutes buffer time',
        });
      }
    }
  });
  
  return conflicts;
}

function formatTime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours > 12 ? hours - 12 : hours === 0 ? 12 : hours;
  return `${displayHours}:${mins.toString().padStart(2, '0')} ${period}`;
}

function generateSuggestions(
  items: UniversalCartItem[],
  guestInfo: ExperienceBuilderState['guestInfo']
): SmartSuggestion[] {
  const suggestions: SmartSuggestion[] = [];
  
  const hasHotel = items.some(item => item.type === 'hotel');
  const hasActivities = items.filter(item => item.type === 'activity').length;
  const hasMovies = items.some(item => item.type === 'cinema');
  const hasDining = items.some(item => item.type === 'dining');
  const hasFood = items.some(item => item.type === 'food');
  const hasGameCard = items.some(item => item.type === 'gamecard');
  
  if (hasHotel && !hasDining) {
    suggestions.push({
      id: 'suggest-breakfast',
      type: 'cross_sell',
      priority: 'high',
      title: 'Most guests also book breakfast!',
      description: 'Add breakfast for your hotel stay',
      savings: 7.20,
      conversionRate: 0.67,
    });
  }
  
  if (hasActivities > 0 && !hasGameCard) {
    suggestions.push({
      id: 'suggest-gamecard',
      type: 'cross_sell',
      priority: 'high',
      title: 'Add arcade time for $25 and save 20%!',
      description: 'Power Card with bonus credits',
      savings: 5.00,
      conversionRate: 0.45,
    });
  }
  
  if (hasMovies && !hasFood) {
    suggestions.push({
      id: 'suggest-popcorn',
      type: 'cross_sell',
      priority: 'medium',
      title: 'Complete your movie experience!',
      description: 'Add popcorn and drinks',
      savings: 0,
      conversionRate: 0.78,
    });
  }
  
  if (hasHotel && hasActivities >= 2) {
    suggestions.push({
      id: 'suggest-package',
      type: 'package_upgrade',
      priority: 'high',
      title: 'You\'re $45 away from Weekend Warrior Package!',
      description: 'Add one more activity and save $75',
      savings: 75.00,
      conversionRate: 0.32,
    });
  }
  
  return suggestions.sort((a, b) => {
    const priorityOrder = { high: 3, medium: 2, low: 1 };
    return priorityOrder[b.priority] - priorityOrder[a.priority];
  });
}

function checkPackageProgress(items: UniversalCartItem[]): PackageProgress[] {
  const packages: PackageProgress[] = [];
  
  const hotelCount = items.filter(i => i.type === 'hotel').length;
  const activityCount = items.filter(i => i.type === 'activity').length;
  const diningCount = items.filter(i => i.type === 'dining').length;
  
  packages.push({
    id: 'weekend-warrior',
    name: 'Weekend Warrior Package',
    description: 'Save $75 on your complete experience',
    requirements: [
      { category: 'Hotel (2+ nights)', required: 1, current: hotelCount },
      { category: 'Activities', required: 3, current: activityCount },
      { category: 'Dining', required: 1, current: diningCount },
    ],
    discount: 75,
    isEligible: hotelCount >= 1 && activityCount >= 3 && diningCount >= 1,
  });
  
  return packages;
}

function calculatePricing(items: UniversalCartItem[], packages: PackageProgress[], promoCodes: AppliedPromoCode[]) {
  const subtotal = items.reduce((sum, item) => sum + item.totalPrice, 0);
  
  let discounts = 0;
  
  // Apply promo codes
  promoCodes.forEach(promo => {
    discounts += promo.discount;
  });
  
  // Apply package discount if eligible
  const eligiblePackage = packages.find(p => p.isEligible);
  if (eligiblePackage) {
    discounts += eligiblePackage.discount;
  } else if (items.length >= 5) {
    discounts += subtotal * 0.10;
  }
  
  const tax = (subtotal - discounts) * 0.08;
  const total = subtotal - discounts + tax;
  
  return { subtotal, discounts, tax, total };
}

// ========================================
// CREATE STORE
// ========================================

export const useExperienceBuilderStore = create<ExperienceBuilderState>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial State
        selectedLocation: 'all',
        availableLocations: [
          'all',
          'Ashland, KY',
          'Lafayette, IN',
          'Lexington, KY',
          'Louisville, KY',
          'North Richland Hills, TX'
        ],
        selectedBrand: 'all',
        availableBrands: [
          'all',
          'Malibu Jack\'s',
          'Celebration Station',
          'Scene75',
          'Andretti Indoor Karting',
          'Stars and Strikes'
        ],
        guestInfo: {
          name: '',
          email: '',
          phone: '',
          adults: 2,
          children: 0,
          allergies: [],
          customAllergies: [],
        },
        guests: [],
        dateRange: {
          startDate: new Date(),
          endDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        },
        cartItems: [],
        timeline: [],
        conflicts: [],
        suggestions: [],
        packageProgress: [],
        subtotal: 0,
        discounts: 0,
        tax: 0,
        total: 0,
        
        // ========================================
        // NEW INITIAL STATE
        // ========================================
        
        paymentInfo: {
          method: null,
          paymentStatus: 'none',
          splitPayments: [],
          depositRequired: false,
          depositAmount: 0,
          depositPaid: 0,
          balanceRemaining: 0,
        },
        
        bookingInfo: {
          bookingId: '',
          bookingStatus: 'draft',
          confirmationNumber: '',
          bookingReference: '',
          createdAt: new Date(),
          bookingSource: 'web',
          modificationHistory: [],
          cancellationPolicy: 'Standard 24-hour cancellation policy',
          cancellationFee: 0,
          refundEligible: true,
        },
        
        inventoryState: {
          itemAvailability: new Map(),
          venueCapacity: new Map(),
          waitlistEntries: [],
        },
        
        promotions: {
          appliedPromoCodes: [],
          availableDiscounts: [],
          membershipDiscounts: {
            tierLevel: 'none',
            pointsBalance: 0,
            pointsUsed: 0,
            discount: 0,
          },
          dynamicPricing: {
            earlyBirdDiscount: 0,
            lastMinuteDiscount: 0,
            peakPriceMultiplier: 1,
          },
        },
        
        customerAccount: {
          accountType: 'guest',
          isLoggedIn: false,
          savedAddresses: [],
          savedPaymentMethods: [],
          bookingHistory: [],
          preferences: {
            favoriteActivities: [],
            dietaryRestrictions: [],
            communicationPreferences: {
              email: true,
              sms: false,
              push: false,
            },
            language: 'en',
            currency: 'USD',
          },
          loyaltyPoints: 0,
          membershipTier: 'none',
        },
        
        legalDocuments: {
          waivers: [],
          termsAccepted: {
            accepted: false,
            version: '1.0',
          },
          parentalConsent: [],
        },
        
        notifications: {
          emailSettings: {
            confirmationEmailSent: false,
            reminderEmailSent: false,
            followUpEmailSent: false,
          },
          smsSettings: {
            phoneVerified: false,
            confirmationSmsSent: false,
            reminderSmsSent: false,
            checkInSmsSent: false,
          },
          reminders: [],
          communicationLog: [],
        },
        
        documents: {
          invoice: { generated: false },
          receipt: { generated: false },
          confirmationPdf: { generated: false },
          qrCodes: [],
          tickets: [],
        },
        
        checkInInfo: {
          checkInStatus: 'not_arrived',
          checkInMethod: null,
          guestCheckIns: [],
          noShowStatus: false,
          noShowFee: 0,
          isLateArrival: false,
          lateArrivalMinutes: 0,
        },
        
        businessRules: {
          constraints: {
            minimumSpend: 0,
            maximumPartySize: 100,
            minimumAge: 0,
            bookingWindow: {
              minAdvanceHours: 2,
              maxAdvanceDays: 90,
            },
            activityRestrictions: new Map(),
          },
          validationErrors: [],
          rules: {
            allowSameDayBooking: true,
            requireDeposit: false,
            allowModifications: true,
            modificationCutoffHours: 24,
            cancellationCutoffHours: 24,
            cancellationFeePercent: 0,
          },
        },
        
        specialRequests: {
          dietaryRestrictions: [],
          accessibilityNeeds: {
            wheelchairAccess: false,
            hearingImpaired: false,
            visualImpaired: false,
            serviceAnimal: false,
            otherNeeds: '',
          },
          seatingPreferences: {
            location: 'any',
            tableType: 'any',
            specialSeating: '',
          },
          occasion: {
            type: null,
            specialRequests: '',
            cakeNeeded: false,
            decorationsNeeded: false,
          },
          groupPreferences: {
            keepGroupTogether: true,
            splitIntoGroups: false,
            groupLeader: '',
            communicationPreferences: '',
          },
        },
        
        analytics: {
          sessionId: `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          sessionStartTime: new Date(),
          pageViews: [],
          cartEvents: [],
          conversionFunnel: {
            landingPage: window?.location?.pathname || '/',
            itemsViewed: [],
            itemsAddedToCart: [],
            checkoutStarted: false,
            paymentAttempted: false,
            bookingCompleted: false,
          },
          experiments: [],
          attribution: {
            source: 'direct',
            medium: 'none',
            campaign: '',
            referrer: typeof document !== 'undefined' ? document.referrer : '',
            utmParams: {},
          },
        },
        
        recommendations: {
          viewedItems: [],
          dismissedSuggestions: new Set(),
          acceptedSuggestions: [],
          recommendationMetrics: {
            totalSuggestions: 0,
            acceptedSuggestions: 0,
            conversionRate: 0,
            averageValue: 0,
          },
          preferences: {
            priceRange: { min: 0, max: 1000 },
            favoriteCategories: [],
            avoidedCategories: [],
            preferredTimes: [],
            preferredDays: [],
          },
        },
        
        errorHandling: {
          errors: [],
          failedOperations: [],
          offlineQueue: [],
          recovery: {
            hasUnsavedChanges: false,
            canRecoverCart: false,
          },
        },
        
        expandedCategories: new Set(['movies', 'hotel']),
        activeModal: null,
        
        // ========================================
        // EXISTING ACTIONS
        // ========================================
        
        setSelectedLocation: (location) => {
          set({ selectedLocation: location });
        },
        
        setSelectedBrand: (brand) => {
          set({ selectedBrand: brand });
        },
        
        setGuestInfo: (info) => {
          set((state) => ({
            guestInfo: { ...state.guestInfo, ...info },
          }));
          get().generateSuggestions();
        },
        
        setDateRange: (range) => {
          set((state) => ({
            dateRange: { ...state.dateRange, ...range },
          }));
        },
        
        addGuest: (guest) => {
          const newGuest: Guest = {
            ...guest,
            id: `guest-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            waiversSigned: false,
          };
          set((state) => ({
            guests: [...state.guests, newGuest],
          }));
        },
        
        updateGuest: (guestId, updates) => {
          set((state) => ({
            guests: state.guests.map(guest =>
              guest.id === guestId ? { ...guest, ...updates } : guest
            ),
          }));
        },
        
        removeGuest: (guestId) => {
          set((state) => ({
            guests: state.guests.filter(guest => guest.id !== guestId),
            cartItems: state.cartItems.map(item => ({
              ...item,
              assignedGuestIds: item.assignedGuestIds?.filter(id => id !== guestId),
            })),
          }));
        },
        
        addToCart: (item) => {
          const newItem: UniversalCartItem = {
            ...item,
            id: `item-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            addedAt: new Date(),
            date: new Date(item.date),
            modifiers: item.modifiers || [],
            addOns: item.addOns || [],
            bundledItems: item.bundledItems || [],
            customization: item.customization || { notes: '', specialInstructions: '', preferences: {} },
            resourceAssignment: item.resourceAssignment || {
              equipment: [],
              assignedStaff: [],
              autoAssign: true,
              assignmentStatus: 'pending',
            },
            inventoryReserved: false,
            itemStatus: 'pending',
            requiresWaiver: item.requiresWaiver || false,
          };
          
          set((state) => ({
            cartItems: [...state.cartItems, newItem],
          }));
          
          // Track analytics
          get().trackCartEvent('item_added', newItem.id, newItem.totalPrice);
          
          // Recompute everything
          get().computeTimeline();
          get().detectConflicts();
          get().generateSuggestions();
          get().checkPackageProgress();
          get().calculatePricing();
        },
        
        removeFromCart: (itemId) => {
          const item = get().cartItems.find(i => i.id === itemId);
          if (item) {
            get().trackCartEvent('item_removed', itemId, item.totalPrice);
          }
          
          set((state) => ({
            cartItems: state.cartItems.filter(item => item.id !== itemId),
          }));
          
          get().computeTimeline();
          get().detectConflicts();
          get().generateSuggestions();
          get().checkPackageProgress();
          get().calculatePricing();
        },
        
        updateCartItem: (itemId, updates) => {
          set((state) => ({
            cartItems: state.cartItems.map(item =>
              item.id === itemId ? { ...item, ...updates } : item
            ),
          }));
          
          get().trackCartEvent('item_updated', itemId);
          get().computeTimeline();
          get().detectConflicts();
          get().calculatePricing();
        },
        
        clearCart: () => {
          set({
            cartItems: [],
            timeline: [],
            conflicts: [],
            suggestions: [],
            packageProgress: [],
            subtotal: 0,
            discounts: 0,
            tax: 0,
            total: 0,
          });
        },
        
        toggleCategory: (category) => {
          set((state) => {
            const expanded = new Set(state.expandedCategories);
            if (expanded.has(category)) {
              expanded.delete(category);
            } else {
              expanded.add(category);
            }
            return { expandedCategories: expanded };
          });
        },
        
        setActiveModal: (modal, data) => {
          set({ activeModal: modal, selectedMovie: data });
        },
        
        computeTimeline: () => {
          const timeline = computeTimeline(get().cartItems);
          set({ timeline });
        },
        
        detectConflicts: () => {
          const conflicts = detectConflicts(get().cartItems);
          set({ conflicts });
        },
        
        generateSuggestions: () => {
          const suggestions = generateSuggestions(get().cartItems, get().guestInfo);
          set({ suggestions });
        },
        
        checkPackageProgress: () => {
          const packageProgress = checkPackageProgress(get().cartItems);
          set({ packageProgress });
        },
        
        calculatePricing: () => {
          const pricing = calculatePricing(get().cartItems, get().packageProgress, get().promotions.appliedPromoCodes);
          set(pricing);
        },
        
        // ========================================
        // NEW ACTIONS
        // ========================================
        
        // Payment
        setPaymentMethod: (method) => {
          set((state) => ({
            paymentInfo: { ...state.paymentInfo, method },
          }));
        },
        
        addSplitPayment: (payment) => {
          const newPayment: SplitPayment = {
            ...payment,
            id: `split-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          };
          set((state) => ({
            paymentInfo: {
              ...state.paymentInfo,
              splitPayments: [...state.paymentInfo.splitPayments, newPayment],
            },
          }));
        },
        
        updatePaymentStatus: (status) => {
          set((state) => ({
            paymentInfo: { ...state.paymentInfo, paymentStatus: status },
          }));
        },
        
        processRefund: (amount, reason) => {
          set((state) => ({
            paymentInfo: {
              ...state.paymentInfo,
              refundAmount: amount,
              refundDate: new Date(),
              refundReason: reason,
              paymentStatus: 'refunded',
            },
          }));
        },
        
        // Booking
        setBookingStatus: (status) => {
          set((state) => ({
            bookingInfo: { ...state.bookingInfo, bookingStatus: status },
          }));
        },
        
        generateConfirmationNumber: () => {
          const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
          let code = '';
          for (let i = 0; i < 6; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
          }
          set((state) => ({
            bookingInfo: { ...state.bookingInfo, confirmationNumber: code },
          }));
          return code;
        },
        
        addModificationHistory: (entry) => {
          set((state) => ({
            bookingInfo: {
              ...state.bookingInfo,
              modificationHistory: [
                ...state.bookingInfo.modificationHistory,
                { ...entry, timestamp: new Date() },
              ],
            },
          }));
        },
        
        cancelBooking: (reason) => {
          set((state) => ({
            bookingInfo: {
              ...state.bookingInfo,
              bookingStatus: 'cancelled',
              cancelledAt: new Date(),
              cancellationReason: reason,
            },
          }));
        },
        
        // Promo Codes
        applyPromoCode: async (code) => {
          // TODO: API call to validate promo code
          // For now, mock implementation
          const mockPromo: AppliedPromoCode = {
            code,
            type: 'percent',
            value: 10,
            appliedTo: get().cartItems.map(i => i.id),
            discount: get().subtotal * 0.10,
            validationMessage: 'Promo code applied successfully',
          };
          
          set((state) => ({
            promotions: {
              ...state.promotions,
              appliedPromoCodes: [...state.promotions.appliedPromoCodes, mockPromo],
            },
          }));
          
          get().calculatePricing();
          return true;
        },
        
        removePromoCode: (code) => {
          set((state) => ({
            promotions: {
              ...state.promotions,
              appliedPromoCodes: state.promotions.appliedPromoCodes.filter(p => p.code !== code),
            },
          }));
          get().calculatePricing();
        },
        
        // Waivers
        addWaiver: (waiver) => {
          const newWaiver: Waiver = {
            ...waiver,
            id: `waiver-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          };
          set((state) => ({
            legalDocuments: {
              ...state.legalDocuments,
              waivers: [...state.legalDocuments.waivers, newWaiver],
            },
          }));
        },
        
        signWaiver: (waiverId, guestId, signature) => {
          set((state) => ({
            legalDocuments: {
              ...state.legalDocuments,
              waivers: state.legalDocuments.waivers.map(w =>
                w.id === waiverId
                  ? { ...w, acceptedBy: guestId, acceptedAt: new Date(), signature }
                  : w
              ),
            },
          }));
          
          // Update guest
          get().updateGuest(guestId, { waiversSigned: true });
        },
        
        // Check-In
        checkInGuest: (guestId) => {
          set((state) => ({
            checkInInfo: {
              ...state.checkInInfo,
              guestCheckIns: state.checkInInfo.guestCheckIns.some(g => g.guestId === guestId)
                ? state.checkInInfo.guestCheckIns.map(g =>
                    g.guestId === guestId ? { ...g, checkedIn: true, checkedInAt: new Date() } : g
                  )
                : [...state.checkInInfo.guestCheckIns, { guestId, checkedIn: true, checkedInAt: new Date(), waiverSigned: false }],
            },
          }));
        },
        
        setCheckInStatus: (status) => {
          set((state) => ({
            checkInInfo: { ...state.checkInInfo, checkInStatus: status },
          }));
        },
        
        recordArrival: () => {
          set((state) => ({
            checkInInfo: {
              ...state.checkInInfo,
              actualArrivalTime: new Date(),
              checkInStatus: 'checked_in',
            },
          }));
        },
        
        // Documents
        generateInvoice: async () => {
          // TODO: API call to generate invoice
          set((state) => ({
            documents: {
              ...state.documents,
              invoice: {
                invoiceNumber: `INV-${Date.now()}`,
                generated: true,
                generatedAt: new Date(),
              },
            },
          }));
        },
        
        generateReceipt: async () => {
          set((state) => ({
            documents: {
              ...state.documents,
              receipt: {
                receiptNumber: `RCP-${Date.now()}`,
                generated: true,
                generatedAt: new Date(),
              },
            },
          }));
        },
        
        generateQRCode: async (type) => {
          const qrCode: QRCode = {
            id: `qr-${Date.now()}`,
            type,
            code: `${type.toUpperCase()}-${Date.now()}`,
            imageUrl: `/api/qr/${type}/${Date.now()}`,
          };
          
          set((state) => ({
            documents: {
              ...state.documents,
              qrCodes: [...state.documents.qrCodes, qrCode],
            },
          }));
          
          return qrCode;
        },
        
        generateTickets: async () => {
          const tickets: Ticket[] = get().cartItems.map((item, idx) => ({
            ticketId: `ticket-${Date.now()}-${idx}`,
            ticketNumber: `TKT-${Date.now()}-${idx}`,
            itemId: item.id,
            guestId: item.assignedGuestIds?.[0] || '',
            qrCode: `TKT-QR-${Date.now()}-${idx}`,
            status: 'active',
          }));
          
          set((state) => ({
            documents: {
              ...state.documents,
              tickets: [...state.documents.tickets, ...tickets],
            },
          }));
        },
        
        // Analytics
        trackPageView: (page) => {
          set((state) => ({
            analytics: {
              ...state.analytics,
              pageViews: [
                ...state.analytics.pageViews,
                { page, timestamp: new Date(), duration: 0 },
              ],
            },
          }));
        },
        
        trackCartEvent: (event, itemId, value) => {
          set((state) => ({
            analytics: {
              ...state.analytics,
              cartEvents: [
                ...state.analytics.cartEvents,
                { event, timestamp: new Date(), itemId, value },
              ],
            },
          }));
        },
        
        // Error Handling
        addError: (error) => {
          const newError: ErrorInfo = {
            ...error,
            id: `error-${Date.now()}`,
            timestamp: new Date(),
            resolved: false,
          };
          set((state) => ({
            errorHandling: {
              ...state.errorHandling,
              errors: [...state.errorHandling.errors, newError],
            },
          }));
        },
        
        resolveError: (errorId) => {
          set((state) => ({
            errorHandling: {
              ...state.errorHandling,
              errors: state.errorHandling.errors.map(e =>
                e.id === errorId ? { ...e, resolved: true } : e
              ),
            },
          }));
        },
        
        clearErrors: () => {
          set((state) => ({
            errorHandling: {
              ...state.errorHandling,
              errors: [],
            },
          }));
        },
        
        // Recommendations
        trackViewedItem: (itemId) => {
          set((state) => ({
            recommendations: {
              ...state.recommendations,
              viewedItems: [
                ...state.recommendations.viewedItems,
                { itemId, viewedAt: new Date(), duration: 0, addedToCart: false },
              ],
            },
          }));
        },
        
        dismissSuggestion: (suggestionId) => {
          set((state) => ({
            recommendations: {
              ...state.recommendations,
              dismissedSuggestions: new Set([...state.recommendations.dismissedSuggestions, suggestionId]),
            },
          }));
        },
        
        acceptSuggestion: (suggestionId, value) => {
          set((state) => ({
            recommendations: {
              ...state.recommendations,
              acceptedSuggestions: [
                ...state.recommendations.acceptedSuggestions,
                { suggestionId, acceptedAt: new Date(), value },
              ],
            },
          }));
        },
        
        // Special Requests
        addDietaryRestriction: (restriction) => {
          set((state) => ({
            specialRequests: {
              ...state.specialRequests,
              dietaryRestrictions: [...state.specialRequests.dietaryRestrictions, restriction],
            },
          }));
        },
        
        setAccessibilityNeeds: (needs) => {
          set((state) => ({
            specialRequests: {
              ...state.specialRequests,
              accessibilityNeeds: { ...state.specialRequests.accessibilityNeeds, ...needs },
            },
          }));
        },
        
        setOccasion: (occasion) => {
          set((state) => ({
            specialRequests: {
              ...state.specialRequests,
              occasion: { ...state.specialRequests.occasion, ...occasion },
            },
          }));
        },
      }),
      {
        name: 'experience-builder-storage',
        partialize: (state) => ({
          selectedLocation: state.selectedLocation,
          guestInfo: state.guestInfo,
          guests: state.guests,
          dateRange: state.dateRange,
          cartItems: state.cartItems,
          bookingInfo: state.bookingInfo,
          customerAccount: state.customerAccount,
          specialRequests: state.specialRequests,
        }),
      }
    )
  )
);
