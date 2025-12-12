# 🚀 REBUILD PLAN - MAKING IT REAL

**Based on:** 🔍_BRUTAL_HONEST_AUDIT.md  
**Goal:** Build REAL working functionality, not shells  
**Timeline:** 1-2 weeks  
**Priority:** High-impact features first

---

## 🎯 **BUILD PRIORITY**

### **TIER 1: CRITICAL (Build First - 3-4 days)**

These are the features mentioned in PRDs but currently missing or fake:

1. **🎬 Cinema Seat Selection (DAY 1-2)**
   - Interactive seat grid component
   - Real-time seat availability
   - Seat selection state management
   - Booking integration
   - Multiple price tiers (standard/premium/VIP)
   - Accessibility seats
   - Row/seat numbering

2. **🍽️ Table Management (DAY 2-3)**
   - Interactive floor plan
   - Drag/drop table positioning
   - Real-time table status (available/occupied/reserved)
   - Table assignment to bookings
   - Visual table shapes (square/round/rectangular)
   - Capacity indicators
   - Server section assignment

3. **💳 Full POS System (DAY 3-4)**
   - Complete cart management
   - Menu items from Frappe
   - Order creation with line items
   - Payment processing (cash/card/split)
   - Receipt generation
   - Tips calculation
   - Order modifiers (no ice, extra sauce, etc.)
   - Kitchen routing

4. **👨‍🍳 Kitchen Display System (DAY 4)**
   - Live order queue from POS
   - Order preparation tracking
   - Bump/complete functionality
   - Priority sorting (fire times)
   - Station routing
   - Order ticket printing
   - Real-time updates via WebSocket

---

### **TIER 2: IMPORTANT (Build Second - 3-4 days)**

5. **📊 Real Accounting Integration (DAY 5-6)**
   - Chart of Accounts from Frappe GLAccount DocType
   - Journal Entry creation via Frappe API
   - GL query integration
   - Real financial reports
   - Budget tracking

6. **📦 Real Inventory Management (DAY 6-7)**
   - Stock items from Frappe Item DocType
   - Stock Entry creation
   - Real-time stock balance
   - Low stock alerts
   - Warehouse management
   - Material requests

7. **🛒 Real Buying Module (DAY 7-8)**
   - Supplier CRUD from Frappe
   - Purchase Order creation
   - Supplier quotation management
   - Purchase receipts
   - Three-way matching

8. **📈 Real Analytics Dashboard (DAY 8-9)**
   - Revenue data from Frappe GL
   - Booking trends from booking data
   - Customer analytics
   - Occupancy rates calculation
   - Staff performance metrics

---

### **TIER 3: NICE-TO-HAVE (Build Third - 2-3 days)**

9. **🎟️ Gift Card System (DAY 10)**
   - Gift card purchase
   - Balance tracking
   - Redemption
   - Expiration handling

10. **🎁 Loyalty/Rewards (DAY 10-11)**
    - Points accumulation
    - Redemption rules
    - Tier management
    - Member dashboard

11. **📱 Customer App Features (DAY 11-12)**
    - Self-service kiosk mode
    - QR code ordering
    - Digital menu
    - Order status tracking

---

## 🛠️ **TECHNICAL APPROACH**

### **1. Component Architecture**

```typescript
// Reusable seat selection component
<SeatSelection
  rows={10}
  seatsPerRow={12}
  bookedSeats={['A1', 'A2', 'B5']}
  onSeatSelect={(seat) => handleSelect(seat)}
  priceMap={{
    'A1-A5': 15,
    'B1-D12': 12,
    'E1-J12': 10
  }}
/>

// Table management component
<FloorPlan
  tables={tablesFromFrappe}
  onTableClick={(table) => assignBooking(table)}
  onTableDrag={(tableId, position) => updatePosition(tableId, position)}
  realTimeUpdates={true}
/>

// POS component
<POSSystem
  menuItems={itemsFromFrappe}
  onOrderComplete={(order) => sendToKitchen(order)}
  paymentMethods={['cash', 'card', 'gift_card']}
  splitBill={true}
/>

// KDS component
<KitchenDisplay
  station="grill"
  orders={liveOrders}
  onBump={(orderId) => completeOrder(orderId)}
  autoRefresh={5000}
/>
```

### **2. Frappe Integration Patterns**

```typescript
// Fetch data from Frappe
async function getChartOfAccounts() {
  const response = await frappeClient.getList('Account', {
    fields: ['name', 'account_name', 'account_type', 'parent_account', 'balance'],
    filters: { company: 'Your Company' },
    limit: 1000
  });
  return response;
}

// Create document in Frappe
async function createJournalEntry(data) {
  const response = await frappeClient.createDoc('Journal Entry', {
    posting_date: data.date,
    accounts: data.accounts,
    user_remark: data.description
  });
  return response;
}

// Real-time updates via Socket.io
socket.on('doc_update:Restaurant Order', (data) => {
  // Update KDS when order status changes
  refreshKitchenDisplay();
});
```

### **3. State Management**

```typescript
// Use Zustand for complex state
import create from 'zustand';

const usePOSStore = create((set) => ({
  cart: [],
  addItem: (item) => set((state) => ({ cart: [...state.cart, item] })),
  removeItem: (id) => set((state) => ({ cart: state.cart.filter(i => i.id !== id) })),
  clearCart: () => set({ cart: [] }),
  total: () => state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
}));

const useSeatStore = create((set) => ({
  selectedSeats: [],
  bookedSeats: [],
  toggleSeat: (seat) => set((state) => ({
    selectedSeats: state.selectedSeats.includes(seat)
      ? state.selectedSeats.filter(s => s !== seat)
      : [...state.selectedSeats, seat]
  }))
}));
```

---

## 📋 **IMPLEMENTATION CHECKLIST**

### **Cinema Module**
- [ ] Create seat grid component
- [ ] Add seat selection logic
- [ ] Integrate with booking API
- [ ] Add price tier visualization
- [ ] Implement real-time availability check
- [ ] Add accessibility seat markers
- [ ] Test booking flow end-to-end

### **Table Management**
- [ ] Create floor plan component
- [ ] Add drag/drop functionality
- [ ] Implement table status updates
- [ ] Connect to Frappe Restaurant Table DocType
- [ ] Add table assignment to bookings
- [ ] Implement real-time status updates
- [ ] Add server section management

### **POS System**
- [ ] Build cart component
- [ ] Fetch menu items from Frappe Item DocType
- [ ] Implement order creation
- [ ] Add payment processing
- [ ] Generate receipts
- [ ] Add split bill functionality
- [ ] Implement tips calculation
- [ ] Route orders to kitchen

### **Kitchen Display System**
- [ ] Create order queue component
- [ ] Implement bump functionality
- [ ] Add priority sorting
- [ ] Connect to POS orders
- [ ] Implement real-time updates
- [ ] Add station filtering
- [ ] Add order ticket printing

### **Accounting Integration**
- [ ] Connect to Frappe Account DocType
- [ ] Implement Chart of Accounts tree view
- [ ] Create Journal Entry form
- [ ] Add GL query functionality
- [ ] Build financial reports
- [ ] Add budget tracking

### **Inventory Integration**
- [ ] Connect to Frappe Item DocType
- [ ] Implement stock entry creation
- [ ] Add stock balance tracking
- [ ] Build low stock alerts
- [ ] Add warehouse management
- [ ] Implement material requests

---

## 🧪 **TESTING STRATEGY**

### **Unit Tests**
```typescript
describe('SeatSelection', () => {
  it('should select seat when clicked', () => {
    // Test seat selection logic
  });

  it('should prevent booking of occupied seats', () => {
    // Test occupied seat logic
  });

  it('should calculate correct total price', () => {
    // Test price calculation
  });
});
```

### **Integration Tests**
```typescript
describe('POS to KDS Flow', () => {
  it('should create order and send to kitchen', async () => {
    // Test end-to-end order flow
  });

  it('should update order status when bumped', async () => {
    // Test status updates
  });
});
```

### **E2E Tests**
```typescript
describe('Complete Booking Flow', () => {
  it('should book cinema seats and process payment', () => {
    cy.visit('/cinema/seat-selection');
    cy.get('[data-seat="A1"]').click();
    cy.get('[data-seat="A2"]').click();
    cy.get('button').contains('Continue').click();
    // ... complete booking flow
  });
});
```

---

## 📊 **SUCCESS METRICS**

### **Functionality**
- ✅ All core features working (not shells)
- ✅ Real Frappe API integration
- ✅ Data persistence
- ✅ Real-time updates where needed

### **Performance**
- ✅ Page load < 2 seconds
- ✅ API responses < 500ms
- ✅ Real-time updates < 100ms latency

### **Code Quality**
- ✅ TypeScript strict mode
- ✅ 80%+ test coverage
- ✅ No console errors
- ✅ Accessibility AA compliant

### **User Experience**
- ✅ Intuitive workflows
- ✅ Mobile responsive
- ✅ Error handling
- ✅ Loading states

---

## 🚀 **DAILY TARGETS**

### **Day 1: Cinema Seat Selection**
- Morning: Build seat grid component
- Afternoon: Add selection logic & availability
- Evening: Integrate with booking API
**Deliverable:** Working seat selection that creates real bookings

### **Day 2: Table Management**
- Morning: Build floor plan component
- Afternoon: Add drag/drop & real-time status
- Evening: Connect to Frappe & test
**Deliverable:** Working table management with Frappe integration

### **Day 3: POS System (Part 1)**
- Morning: Build cart & menu display
- Afternoon: Add order creation
- Evening: Integrate payment processing
**Deliverable:** Basic POS that can create orders

### **Day 4: POS + KDS Complete**
- Morning: Complete POS (tips, split bill, receipts)
- Afternoon: Build KDS component
- Evening: Connect POS → KDS → completion
**Deliverable:** Complete order flow from POS to kitchen

### **Day 5-6: Accounting**
- Frappe Chart of Accounts integration
- Journal Entry creation
- Financial reports
**Deliverable:** Real accounting module

### **Day 7-8: Inventory + Buying**
- Stock management with Frappe
- Purchase orders
- Material requests
**Deliverable:** Real inventory & buying modules

### **Day 9: Analytics**
- Real data from Frappe GL
- Customer analytics
- Occupancy metrics
**Deliverable:** Real analytics dashboard

### **Day 10-12: Polish & Testing**
- Bug fixes
- Performance optimization
- End-to-end testing
- Documentation updates
**Deliverable:** Production-ready system

---

## ✅ **DEFINITION OF DONE**

A feature is "DONE" when:

1. ✅ Component built with TypeScript
2. ✅ Connected to Frappe API (not mock data)
3. ✅ Data persists to database
4. ✅ Loading & error states implemented
5. ✅ Mobile responsive
6. ✅ Unit tests written
7. ✅ E2E test written
8. ✅ Documentation updated
9. ✅ Code reviewed
10. ✅ Deployed to staging

---

**Let's build it right this time!** 🚀💪

**Start Date:** November 18, 2025  
**Target Completion:** December 2, 2025  
**Status:** 🔴 IN PROGRESS

