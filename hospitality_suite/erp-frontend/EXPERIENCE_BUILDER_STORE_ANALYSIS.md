# Experience Builder Store - Complete Analysis & Missing Features

## ✅ WHAT EXISTS (Current State)

### Core Data Management
- ✅ Location & brand filtering
- ✅ Guest information (name, email, phone, adults, children)
- ✅ Allergies tracking (common + custom)
- ✅ Detailed guests list with age/DOB
- ✅ Date range selection
- ✅ Cart items with comprehensive fields
- ✅ Timeline visualization by date
- ✅ Conflict detection (time overlaps, travel time)
- ✅ Smart AI suggestions (cross-sell, upsell, packages)
- ✅ Package progress tracking
- ✅ Pricing calculations (subtotal, discounts, tax, total)
- ✅ Guest assignment to items
- ✅ Modal management system
- ✅ Category expansion state
- ✅ Persistence (localStorage)

### Cart Item Fields
- ✅ ID, type, category, title
- ✅ Date, time, duration
- ✅ Quantity, prices (unit, total)
- ✅ Resource ID
- ✅ Details object (flexible)
- ✅ Guest assignments
- ✅ Added timestamp

---

## ❌ CRITICAL MISSING FEATURES

### 1. **PAYMENT & CHECKOUT WORKFLOW** 🚨
```typescript
// Missing from store:
paymentInfo: {
  method: 'credit_card' | 'debit_card' | 'cash' | 'gift_card' | 'points' | 'split';
  cardLast4?: string;
  cardBrand?: string;
  paymentStatus: 'pending' | 'authorized' | 'captured' | 'failed' | 'refunded';
  transactionId?: string;
  processorResponse?: string;
  paymentIntentId?: string; // Stripe/Square
  
  // Split payment support
  splitPayments?: Array<{
    id: string;
    method: string;
    amount: number;
    status: string;
    paidBy?: string; // Guest ID or name
  }>;
  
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
};
```

### 2. **BOOKING STATUS & LIFECYCLE** 🚨
```typescript
// Missing from store:
bookingInfo: {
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
  modificationHistory: Array<{
    timestamp: Date;
    modifiedBy: string;
    changes: string;
    reason?: string;
  }>;
  
  // Cancellation
  cancellationReason?: string;
  cancellationPolicy: string;
  cancellationFee: number;
  refundEligible: boolean;
};
```

### 3. **INVENTORY & AVAILABILITY** 🚨
```typescript
// Missing from store:
inventoryState: {
  // Real-time availability per item
  itemAvailability: Map<string, {
    itemId: string;
    date: Date;
    timeSlot?: string;
    available: number;
    capacity: number;
    reserved: number;
    waitlistCount: number;
    lastChecked: Date;
  }>;
  
  // Capacity management
  venueCapacity: Map<string, {
    venueId: string;
    maxCapacity: number;
    currentBookings: number;
    availableSlots: string[];
    blockedDates: Date[];
    bufferTime: number; // minutes
  }>;
  
  // Waitlist
  waitlistEntries: Array<{
    id: string;
    itemId: string;
    guestEmail: string;
    requestedDate: Date;
    requestedTime: string;
    partySize: number;
    notificationSent: boolean;
  }>;
};
```

### 4. **PROMO CODES & DISCOUNTS** 🚨
```typescript
// Missing from store:
promotions: {
  // Applied promo codes
  appliedPromoCodes: Array<{
    code: string;
    type: 'percent' | 'fixed' | 'free_item' | 'bogo';
    value: number;
    appliedTo: string[]; // Item IDs
    discount: number;
    validationMessage?: string;
  }>;
  
  // Available discounts
  availableDiscounts: Array<{
    id: string;
    name: string;
    type: string;
    value: number;
    conditions: string;
    isAutoApplied: boolean;
  }>;
  
  // Member/loyalty discounts
  membershipDiscounts: {
    memberId?: string;
    tierLevel: string;
    pointsBalance: number;
    pointsUsed: number;
    discount: number;
  };
  
  // Early bird / late booking
  dynamicPricing: {
    earlyBirdDiscount: number;
    lastMinuteDiscount: number;
    peakPriceMultiplier: number;
  };
};
```

### 5. **ADD-ONS & MODIFIERS** 🚨
```typescript
// Missing from store (should be per cart item):
interface UniversalCartItem {
  // ... existing fields ...
  
  // ADD THESE:
  modifiers: Array<{
    id: string;
    name: string;
    category: 'size' | 'flavor' | 'topping' | 'side' | 'upgrade';
    price: number;
    quantity: number;
  }>;
  
  addOns: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
    isRequired: boolean;
    category: string;
  }>;
  
  bundledItems: Array<{
    id: string;
    name: string;
    quantity: number;
    included: boolean; // or paid add-on
  }>;
  
  customization: {
    notes: string;
    specialInstructions: string;
    preferences: Record<string, any>;
  };
}
```

### 6. **CUSTOMER ACCOUNT & PROFILE** 🚨
```typescript
// Missing from store:
customerAccount: {
  customerId?: string;
  accountType: 'guest' | 'member' | 'vip';
  isLoggedIn: boolean;
  
  // Saved data
  savedAddresses: Array<{
    id: string;
    type: 'billing' | 'shipping';
    street: string;
    city: string;
    state: string;
    zip: string;
    isDefault: boolean;
  }>;
  
  savedPaymentMethods: Array<{
    id: string;
    type: string;
    last4: string;
    brand: string;
    expiryMonth: number;
    expiryYear: number;
    isDefault: boolean;
  }>;
  
  // History & preferences
  bookingHistory: Array<{
    bookingId: string;
    date: Date;
    total: number;
    items: string[];
  }>;
  
  preferences: {
    favoriteActivities: string[];
    dietaryRestrictions: string[];
    communicationPreferences: {
      email: boolean;
      sms: boolean;
      push: boolean;
    };
    language: string;
    currency: string;
  };
  
  // Loyalty
  loyaltyPoints: number;
  membershipTier: string;
  membershipExpiry?: Date;
};
```

### 7. **WAIVERS & AGREEMENTS** 🚨
```typescript
// Missing from store:
legalDocuments: {
  waivers: Array<{
    id: string;
    type: 'liability' | 'photo_release' | 'medical' | 'covid';
    title: string;
    content: string;
    required: boolean;
    acceptedBy?: string; // Guest ID
    acceptedAt?: Date;
    signature?: string;
    ipAddress?: string;
  }>;
  
  termsAccepted: {
    accepted: boolean;
    acceptedAt?: Date;
    version: string;
  };
  
  parentalConsent: Array<{
    childGuestId: string;
    parentName: string;
    relationship: string;
    signature: string;
    acceptedAt: Date;
  }>;
};
```

### 8. **NOTIFICATIONS & COMMUNICATIONS** 🚨
```typescript
// Missing from store:
notifications: {
  // Email confirmations
  emailSettings: {
    confirmationEmailSent: boolean;
    confirmationEmailSentAt?: Date;
    reminderEmailSent: boolean;
    reminderEmailSentAt?: Date;
    followUpEmailSent: boolean;
  };
  
  // SMS notifications
  smsSettings: {
    phoneVerified: boolean;
    confirmationSmsSent: boolean;
    reminderSmsSent: boolean;
    checkInSmsSent: boolean;
  };
  
  // Reminders
  reminders: Array<{
    id: string;
    type: 'email' | 'sms' | 'push';
    scheduledFor: Date;
    sent: boolean;
    message: string;
  }>;
  
  // Communication log
  communicationLog: Array<{
    timestamp: Date;
    type: string;
    channel: string;
    recipient: string;
    status: 'sent' | 'delivered' | 'failed' | 'bounced';
    content: string;
  }>;
};
```

### 9. **DOCUMENTS & RECEIPTS** 🚨
```typescript
// Missing from store:
documents: {
  // Generated documents
  invoice: {
    invoiceNumber?: string;
    invoiceUrl?: string;
    generated: boolean;
    generatedAt?: Date;
  };
  
  receipt: {
    receiptNumber?: string;
    receiptUrl?: string;
    generated: boolean;
    generatedAt?: Date;
  };
  
  confirmationPdf: {
    url?: string;
    generated: boolean;
  };
  
  // QR codes for check-in
  qrCodes: Array<{
    id: string;
    type: 'booking' | 'ticket' | 'payment' | 'checkin';
    code: string;
    imageUrl: string;
    expiresAt?: Date;
  }>;
  
  // Tickets
  tickets: Array<{
    ticketId: string;
    ticketNumber: string;
    itemId: string;
    guestId: string;
    qrCode: string;
    pdfUrl?: string;
    status: 'active' | 'used' | 'cancelled';
  }>;
};
```

### 10. **RESOURCE ASSIGNMENT** 🚨
```typescript
// Missing from store (should be per cart item):
interface UniversalCartItem {
  // ... existing fields ...
  
  // ADD THESE:
  resourceAssignment: {
    // Venue/Space
    venue?: {
      id: string;
      name: string;
      type: 'lane' | 'bay' | 'room' | 'table' | 'court' | 'screen';
      number: string; // "Lane 5", "Bay 12", "Party Room A"
      capacity: number;
      features: string[];
    };
    
    // Equipment
    equipment: Array<{
      id: string;
      name: string;
      quantity: number;
      assignedAt?: Date;
    }>;
    
    // Staff
    assignedStaff: Array<{
      staffId: string;
      staffName: string;
      role: string;
      assignedAt: Date;
    }>;
    
    // Auto-assignment
    autoAssign: boolean;
    assignmentStatus: 'pending' | 'assigned' | 'confirmed';
    assignmentNotes?: string;
  };
}
```

### 11. **CHECK-IN & ARRIVAL** 🚨
```typescript
// Missing from store:
checkInInfo: {
  checkInStatus: 'not_arrived' | 'checked_in' | 'in_progress' | 'checked_out' | 'no_show';
  expectedArrivalTime?: Date;
  actualArrivalTime?: Date;
  
  // Check-in details
  checkInMethod: 'kiosk' | 'staff' | 'mobile' | 'qr_scan';
  checkedInBy?: string;
  checkInNotes?: string;
  
  // Per-guest check-in
  guestCheckIns: Array<{
    guestId: string;
    checkedIn: boolean;
    checkedInAt?: Date;
    waiverSigned: boolean;
  }>;
  
  // No-show handling
  noShowStatus: boolean;
  noShowFee: number;
  noShowReason?: string;
  
  // Late arrival
  isLateArrival: boolean;
  lateArrivalMinutes: number;
  lateArrivalAccommodation?: string;
};
```

### 12. **BUSINESS RULES & VALIDATION** 🚨
```typescript
// Missing from store:
businessRules: {
  // Booking constraints
  constraints: {
    minimumSpend: number;
    maximumPartySize: number;
    minimumAge: number;
    bookingWindow: {
      minAdvanceHours: number;
      maxAdvanceDays: number;
    };
    
    // Per activity restrictions
    activityRestrictions: Map<string, {
      minAge: number;
      maxAge?: number;
      heightRequirement?: number;
      weightLimit?: number;
      requiresWaiver: boolean;
      requiresParent: boolean;
    }>;
  };
  
  // Validation errors
  validationErrors: Array<{
    field: string;
    message: string;
    severity: 'error' | 'warning' | 'info';
  }>;
  
  // Booking rules
  rules: {
    allowSameDayBooking: boolean;
    requireDeposit: boolean;
    allowModifications: boolean;
    modificationCutoffHours: number;
    cancellationCutoffHours: number;
    cancellationFeePercent: number;
  };
};
```

### 13. **ANALYTICS & TRACKING** 🚨
```typescript
// Missing from store:
analytics: {
  // User journey
  sessionId: string;
  sessionStartTime: Date;
  pageViews: Array<{
    page: string;
    timestamp: Date;
    duration: number;
  }>;
  
  // Cart behavior
  cartEvents: Array<{
    event: 'item_added' | 'item_removed' | 'item_updated' | 'checkout_started' | 'checkout_completed' | 'checkout_abandoned';
    timestamp: Date;
    itemId?: string;
    value?: number;
  }>;
  
  // Conversion tracking
  conversionFunnel: {
    landingPage: string;
    itemsViewed: string[];
    itemsAddedToCart: string[];
    checkoutStarted: boolean;
    paymentAttempted: boolean;
    bookingCompleted: boolean;
    abandonmentReason?: string;
  };
  
  // A/B testing
  experiments: Array<{
    experimentId: string;
    variant: string;
    assignedAt: Date;
  }>;
  
  // Attribution
  attribution: {
    source: string;
    medium: string;
    campaign: string;
    referrer: string;
    utmParams: Record<string, string>;
  };
};
```

### 14. **SPECIAL REQUESTS & PREFERENCES** 🚨
```typescript
// Missing from store:
specialRequests: {
  // Dietary
  dietaryRestrictions: Array<{
    guestId: string;
    restrictions: string[];
    severity: 'allergy' | 'intolerance' | 'preference';
    notes: string;
  }>;
  
  // Accessibility
  accessibilityNeeds: {
    wheelchairAccess: boolean;
    hearingImpaired: boolean;
    visualImpaired: boolean;
    serviceAnimal: boolean;
    otherNeeds: string;
  };
  
  // Seating preferences
  seatingPreferences: {
    location: 'window' | 'aisle' | 'quiet' | 'center';
    tableType: 'booth' | 'table' | 'bar' | 'high_top';
    specialSeating: string;
  };
  
  // Occasion
  occasion: {
    type: 'birthday' | 'anniversary' | 'celebration' | 'corporate' | 'other';
    celebrantName?: string;
    celebrantAge?: number;
    specialRequests: string;
    cakeNeeded: boolean;
    decorationsNeeded: boolean;
  };
  
  // Group preferences
  groupPreferences: {
    keepGroupTogether: boolean;
    splitIntoGroups: boolean;
    groupLeader: string;
    communicationPreferences: string;
  };
};
```

### 15. **UPSELLS & RECOMMENDATIONS STATE** 🚨
```typescript
// Missing from store:
recommendations: {
  // Viewed items (for retargeting)
  viewedItems: Array<{
    itemId: string;
    viewedAt: Date;
    duration: number;
    addedToCart: boolean;
  }>;
  
  // Dismissed suggestions
  dismissedSuggestions: Set<string>;
  
  // Accepted suggestions
  acceptedSuggestions: Array<{
    suggestionId: string;
    acceptedAt: Date;
    value: number;
  }>;
  
  // Recommendation performance
  recommendationMetrics: {
    totalSuggestions: number;
    acceptedSuggestions: number;
    conversionRate: number;
    averageValue: number;
  };
  
  // AI learning data
  preferences: {
    priceRange: { min: number; max: number };
    favoriteCategories: string[];
    avoidedCategories: string[];
    preferredTimes: string[];
    preferredDays: string[];
  };
};
```

### 16. **ERROR HANDLING & RECOVERY** 🚨
```typescript
// Missing from store:
errorHandling: {
  // Current errors
  errors: Array<{
    id: string;
    type: 'validation' | 'payment' | 'availability' | 'system';
    message: string;
    field?: string;
    severity: 'error' | 'warning';
    timestamp: Date;
    resolved: boolean;
  }>;
  
  // Failed operations
  failedOperations: Array<{
    operation: string;
    attemptedAt: Date;
    error: string;
    retryCount: number;
    maxRetries: number;
  }>;
  
  // Offline queue
  offlineQueue: Array<{
    action: string;
    data: any;
    timestamp: Date;
    synced: boolean;
  }>;
  
  // Recovery options
  recovery: {
    hasUnsavedChanges: boolean;
    lastSavedAt?: Date;
    canRecoverCart: boolean;
  };
};
```

---

## 🎯 RECOMMENDED IMPLEMENTATION PRIORITY

### Phase 1 (CRITICAL - Implement Now)
1. ✅ Payment info structure
2. ✅ Booking status & lifecycle
3. ✅ Promo codes & discounts
4. ✅ Add-ons & modifiers (per item)
5. ✅ Special requests & notes

### Phase 2 (HIGH - Next Sprint)
6. ✅ Inventory & availability checking
7. ✅ Customer account basics
8. ✅ Waivers & agreements
9. ✅ Documents (invoice, receipt, QR codes)
10. ✅ Notifications setup

### Phase 3 (MEDIUM - Following Sprint)
11. ✅ Resource assignment
12. ✅ Check-in & arrival tracking
13. ✅ Business rules & validation
14. ✅ Error handling
15. ✅ Analytics basics

### Phase 4 (NICE-TO-HAVE - Future)
16. ✅ Advanced recommendations tracking
17. ✅ A/B testing infrastructure
18. ✅ Offline mode & sync
19. ✅ Advanced loyalty features
20. ✅ Multi-language support

---

## 📊 WORKFLOW GAPS IDENTIFIED

### Missing Workflow Steps:
1. **Promo code validation** - Need API call to validate codes
2. **Real-time availability check** - Need WebSocket or polling
3. **Payment authorization** - Need Stripe/Square integration state
4. **Waiver signing flow** - Need signature capture
5. **Document generation** - Need PDF generation triggers
6. **Email/SMS sending** - Need notification triggers
7. **Inventory reservation** - Need hold/release mechanism
8. **Resource auto-assignment** - Need assignment algorithm
9. **Check-in QR scanning** - Need QR code validation
10. **Refund processing** - Need refund workflow state

---

## 🔧 NEXT STEPS

1. **Enhance the store** with Phase 1 fields
2. **Add validation functions** for each new field
3. **Create API integrations** for external services
4. **Add middleware** for side effects (emails, analytics)
5. **Implement optimistic updates** for better UX
6. **Add undo/redo** for cart operations
7. **Implement auto-save** for long sessions
8. **Add conflict resolution** for concurrent edits




