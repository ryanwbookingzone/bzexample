# 📱 **MOBILE GUEST EXPERIENCE DESIGN**
## Disney My Disney Experience / Marriott Bonvoy Clone

**Platform:** React Native (iOS + Android)  
**Target Users:** Hotel guests  
**Inspiration:** My Disney Experience, Marriott Bonvoy, Hilton Honors  
**Goal:** Frictionless guest journey from booking to checkout  

---

## 🎯 **CORE USER JOURNEYS**

### **Journey 1: Pre-Arrival (7-30 days before)**
```
Book Reservation → Customize Stay → Add Activities → Check-in Online (24hrs) → Receive Digital Key
```

### **Journey 2: Arrival Day**
```
Unlock Room with Phone → Explore Property Map → Order Food → Book Activities → View Schedule
```

### **Journey 3: During Stay**
```
Order Room Service → Request Housekeeping → Book Spa → Message Front Desk → View Folio
```

### **Journey 4: Checkout**
```
Review Folio → Pay Balance → Checkout from Phone → Leave Feedback
```

---

## 📱 **MOBILE APP STRUCTURE**

### **Bottom Tab Navigation (5 Tabs):**

1. **🏠 Home** - Dashboard with current stay info
2. **🗓️ Reservations** - Upcoming/past bookings
3. **🗺️ Explore** - Property map, dining, activities
4. **🎟️ Wallet** - Digital key, payment methods, loyalty
5. **👤 Account** - Profile, preferences, settings

---

## 🏠 **HOME SCREEN (Dashboard)**

### **Scenario 1: No Current Stay (Browsing)**

```
┌──────────────────────────────┐
│  🏰 BookingZone Resort       │
│  ──────────────────────────  │
│                              │
│  📅 Upcoming Reservation     │
│  ┌────────────────────────┐ │
│  │ Dec 15-20, 2025        │ │
│  │ Deluxe King Room       │ │
│  │ 5 nights • 2 guests    │ │
│  │                        │ │
│  │ [Mobile Check-in]      │ │
│  │ Available Dec 14, 3pm  │ │
│  └────────────────────────┘ │
│                              │
│  🎯 Plan Your Visit          │
│  ┌──────┐ ┌──────┐ ┌──────┐│
│  │Dining│ │ Spa  │ │Golf  ││
│  └──────┘ └──────┘ └──────┘│
│                              │
│  📍 Property Map             │
│  [View Interactive Map]      │
│                              │
│  ✨ Special Offers           │
│  • 20% off spa services     │
│  • Free breakfast upgrade   │
└──────────────────────────────┘
```

### **Scenario 2: Checked In (Active Stay)**

```
┌──────────────────────────────┐
│  Welcome back, John! 👋       │
│  ──────────────────────────  │
│                              │
│  🔑 Room 301 • Tower 2       │
│  ┌────────────────────────┐ │
│  │    [UNLOCK DOOR] 🔓    │ │
│  │                        │ │
│  │  Check-out: Dec 20     │ │
│  │  [Extend Stay]         │ │
│  └────────────────────────┘ │
│                              │
│  🍽️ Quick Actions            │
│  ┌──────┐ ┌──────┐ ┌──────┐│
│  │Order │ │Request│ │Book  ││
│  │Food  │ │Service│ │Activity│
│  └──────┘ └──────┘ └──────┘│
│                              │
│  📅 Today's Schedule         │
│  • 2:00pm - Pool Yoga       │
│  • 7:30pm - Dinner Reservation│
│                              │
│  💵 Current Folio: $347.82  │
│  [View Details]              │
└──────────────────────────────┘
```

---

## 🗓️ **RESERVATIONS SCREEN**

### **Upcoming Reservations:**

```
┌──────────────────────────────┐
│  📅 My Reservations          │
│  ──────────────────────────  │
│                              │
│  ✅ UPCOMING                 │
│  ┌────────────────────────┐ │
│  │ Dec 15-20, 2025        │ │
│  │ Confirmation: RES-5678 │ │
│  │ ──────────────────────  │ │
│  │ Deluxe King Room       │ │
│  │ 2 adults • 5 nights    │ │
│  │ $899 total             │ │
│  │                        │ │
│  │ [Mobile Check-in]      │ │
│  │ [Modify] [Cancel]      │ │
│  └────────────────────────┘ │
│                              │
│  📜 PAST STAYS               │
│  ┌────────────────────────┐ │
│  │ Sep 10-14, 2025        │ │
│  │ Standard Queen         │ │
│  │ ⭐⭐⭐⭐⭐ Excellent     │ │
│  │ [Book Again]           │ │
│  └────────────────────────┘ │
│                              │
│  [+ New Reservation]         │
└──────────────────────────────┘
```

---

## 🔑 **MOBILE CHECK-IN FLOW**

### **Step 1: Eligibility**
```
┌──────────────────────────────┐
│  Mobile Check-in Available!  │
│  ──────────────────────────  │
│                              │
│  ✅ Check-in opens 24 hours  │
│     before arrival           │
│                              │
│  Your reservation:           │
│  Dec 15-20, 2025            │
│  Deluxe King Room           │
│  2 guests                   │
│                              │
│  [Start Check-in]            │
└──────────────────────────────┘
```

### **Step 2: Select Room**
```
┌──────────────────────────────┐
│  Choose Your Room            │
│  ──────────────────────────  │
│                              │
│  Floor 3 - City View         │
│  ┌────────────────────────┐ │
│  │ 🚪 Room 301            │ │
│  │ ⭐ Quiet location      │ │
│  │ 🔇 Away from elevators │ │
│  │ [Select]               │ │
│  └────────────────────────┘ │
│                              │
│  Floor 3 - Pool View         │
│  ┌────────────────────────┐ │
│  │ 🚪 Room 315            │ │
│  │ 🏊 Pool view           │ │
│  │ ⬆️ $25/night upgrade   │ │
│  │ [Select]               │ │
│  └────────────────────────┘ │
│                              │
│  [View All Available Rooms]  │
└──────────────────────────────┘
```

### **Step 3: Verify Guest Info**
```
┌──────────────────────────────┐
│  Guest Information           │
│  ──────────────────────────  │
│                              │
│  Primary Guest:              │
│  John Smith ✅               │
│  john@email.com             │
│  (555) 123-4567             │
│                              │
│  Additional Guests:          │
│  • Jane Smith               │
│  • 2 children (ages 8, 10)  │
│  [+ Add Guest]              │
│                              │
│  Special Requests:           │
│  [Extra pillows]            │
│  [Ground floor]             │
│                              │
│  [Continue]                  │
└──────────────────────────────┘
```

### **Step 4: Payment Method**
```
┌──────────────────────────────┐
│  Payment Method              │
│  ──────────────────────────  │
│                              │
│  💳 Visa •••• 1234          │
│  Expires 12/27              │
│  [Use this card]            │
│                              │
│  [+ Add New Card]           │
│                              │
│  Estimated Charges:          │
│  • Room (5 nights): $750    │
│  • Taxes & Fees:    $90     │
│  • Resort Fee:      $75     │
│  ─────────────────────────  │
│  Total:             $915    │
│                              │
│  ℹ️ We'll authorize $200    │
│  for incidentals            │
│                              │
│  [Confirm Payment]           │
└──────────────────────────────┘
```

### **Step 5: Arrival Time**
```
┌──────────────────────────────┐
│  Arrival Information         │
│  ──────────────────────────  │
│                              │
│  Expected arrival time:      │
│  ┌────────────────────────┐ │
│  │  🕐 3:00 PM            │ │
│  └────────────────────────┘ │
│                              │
│  Early check-in available?   │
│  ⚠️ Subject to availability │
│  [Request Early Check-in]    │
│                              │
│  Transportation:             │
│  [ ] I need airport shuttle │
│  [ ] I need valet parking   │
│                              │
│  [Continue]                  │
└──────────────────────────────┘
```

### **Step 6: Confirmation**
```
┌──────────────────────────────┐
│  ✅ Check-in Complete!       │
│  ──────────────────────────  │
│                              │
│  🔑 Room 301                 │
│  Your digital key is ready!  │
│                              │
│  📍 Tower 2, Floor 3         │
│  [View on Map]              │
│                              │
│  Check-in time: 3:00 PM     │
│  If your room is ready       │
│  earlier, we'll notify you! │
│                              │
│  ✨ What's next?             │
│  • Unlock door with your    │
│    phone when you arrive    │
│  • Skip the front desk      │
│  • Head straight to room    │
│                              │
│  [Download Digital Key]      │
│  [View My Reservation]       │
└──────────────────────────────┘
```

---

## 🔓 **DIGITAL ROOM KEY**

### **Lock Screen Widget:**
```
┌──────────────────────────────┐
│  🔑 Room 301                 │
│                              │
│  [TAP TO UNLOCK]            │
│                              │
│  Bluetooth: Connected        │
│  Battery: 87%                │
└──────────────────────────────┘
```

### **Full Key Screen:**
```
┌──────────────────────────────┐
│  🔑 Digital Room Key         │
│  ──────────────────────────  │
│                              │
│     🚪 ROOM 301              │
│                              │
│  ┌────────────────────────┐ │
│  │                        │ │
│  │   [UNLOCK DOOR] 🔓     │ │
│  │                        │ │
│  │   Tap and Hold         │ │
│  │   to unlock            │ │
│  │                        │ │
│  └────────────────────────┘ │
│                              │
│  Bluetooth Status: ✅        │
│  Last Unlock: 2:34 PM       │
│                              │
│  Additional Access:          │
│  • Main Entrance            │
│  • Gym & Pool               │
│  • Parking Garage (Level 2) │
│                              │
│  ⚠️ Key expires: Dec 20, 11am│
└──────────────────────────────┘
```

### **Unlock Animation:**
```
[Tap and Hold button]
  ↓
[Bluetooth pulse animation]
  ↓
[Green checkmark ✅]
  ↓
[Vibration feedback]
  ↓
"Door Unlocked!"
```

---

## 🍽️ **MOBILE FOOD ORDERING**

### **Restaurant Menu:**
```
┌──────────────────────────────┐
│  🍽️ Poolside Grill           │
│  Open: 11am - 10pm           │
│  ──────────────────────────  │
│                              │
│  📍 Delivery Options:        │
│  • To Your Room (Room 301)  │
│  • Poolside Table #5        │
│  • Pick up at restaurant    │
│                              │
│  🍔 Burgers & Sandwiches     │
│  ┌────────────────────────┐ │
│  │ Classic Burger   $16   │ │
│  │ 🔥 Most Popular        │ │
│  │ [Add to Cart]          │ │
│  └────────────────────────┘ │
│                              │
│  ┌────────────────────────┐ │
│  │ Club Sandwich   $14    │ │
│  │ [Add to Cart]          │ │
│  └────────────────────────┘ │
│                              │
│  🥗 Salads | 🍕 Pizza        │
│                              │
│  🛒 Cart (2 items) - $38.50 │
└──────────────────────────────┘
```

### **Customize Order:**
```
┌──────────────────────────────┐
│  🍔 Classic Burger           │
│  ──────────────────────────  │
│                              │
│  [Photo of burger]           │
│                              │
│  8oz Angus beef, lettuce,    │
│  tomato, pickles, onions     │
│                              │
│  Choose your bun:            │
│  ⚪ Brioche (+$0)            │
│  ⚫ Whole Wheat (+$0)        │
│  ⚪ Gluten-Free (+$2)        │
│                              │
│  Add-ons:                    │
│  ☑️ Extra Cheese (+$2)      │
│  ☑️ Bacon (+$3)             │
│  ☐ Avocado (+$2)            │
│  ☐ Fried Egg (+$2)          │
│                              │
│  Side:                       │
│  ⚫ Fries                    │
│  ⚪ Sweet Potato Fries (+$2) │
│  ⚪ Side Salad               │
│                              │
│  Special Instructions:       │
│  [No pickles, well done]    │
│                              │
│  Quantity: [ 1 ] [ + ]      │
│                              │
│  [Add to Cart - $21]        │
└──────────────────────────────┘
```

### **Checkout:**
```
┌──────────────────────────────┐
│  🛒 Your Order               │
│  ──────────────────────────  │
│                              │
│  Poolside Grill              │
│  • Classic Burger (custom) $21│
│  • Caesar Salad           $12│
│  • 2x Soda                $6 │
│  ─────────────────────────  │
│  Subtotal:             $39.00│
│  Tax (8%):             $3.12 │
│  Delivery Fee:         $3.00 │
│  ─────────────────────────  │
│  Total:                $45.12│
│                              │
│  Deliver to:                 │
│  🚪 Room 301 (15-20 min)    │
│  [Change Location]           │
│                              │
│  Payment:                    │
│  ☑️ Charge to Room          │
│  ☐ Visa •••• 1234           │
│                              │
│  [Place Order]              │
└──────────────────────────────┘
```

### **Order Tracking:**
```
┌──────────────────────────────┐
│  🍔 Order #1234              │
│  ──────────────────────────  │
│                              │
│  ✅ Order Received           │
│  ✅ Preparing Your Food      │
│  🔄 Out for Delivery         │
│  ⚪ Delivered                │
│                              │
│  Estimated arrival:          │
│  2:45 PM (in 8 minutes)     │
│                              │
│  Driver: Michael             │
│  [Message Driver]            │
│  [Call Driver]              │
│                              │
│  [Cancel Order]              │
└──────────────────────────────┘
```

---

## 🗺️ **INTERACTIVE PROPERTY MAP**

### **Map View:**
```
┌──────────────────────────────┐
│  🗺️ Property Map             │
│  ──────────────────────────  │
│                              │
│  [Interactive SVG Map]       │
│  • Your Location: 📍         │
│  • Room 301: 🚪              │
│  • Restaurants: 🍽️           │
│  • Pool: 🏊                  │
│  • Gym: 🏋️                   │
│  • Spa: 💆                   │
│  • Activities: 🎯            │
│                              │
│  Search:                     │
│  [Find a location...]       │
│                              │
│  Categories:                 │
│  [Dining] [Activities]       │
│  [Amenities] [Parking]       │
│                              │
│  [Get Directions to...]      │
└──────────────────────────────┘
```

### **Location Details:**
```
┌──────────────────────────────┐
│  🍽️ Poolside Grill           │
│  ──────────────────────────  │
│                              │
│  [Photos carousel]           │
│                              │
│  ⭐ 4.8 (234 reviews)        │
│  📍 Building 1, Pool Level   │
│  🕐 Open: 11am - 10pm        │
│                              │
│  Walk Time: 5 minutes        │
│  [Get Directions]            │
│                              │
│  American cuisine, burgers,  │
│  salads, sandwiches          │
│                              │
│  Wait Time: 15 min           │
│  [Make Reservation]          │
│  [Order for Delivery]        │
│  [View Menu]                │
│                              │
│  📱 (555) 123-POOL          │
└──────────────────────────────┘
```

---

## 🎟️ **WALLET (Digital Key + Payments)**

### **Main Wallet Screen:**
```
┌──────────────────────────────┐
│  🎟️ My Wallet                │
│  ──────────────────────────  │
│                              │
│  🔑 Digital Room Key         │
│  ┌────────────────────────┐ │
│  │  🚪 Room 301           │ │
│  │  [Unlock Door]         │ │
│  │  Expires: Dec 20, 11am │ │
│  └────────────────────────┘ │
│                              │
│  💳 Payment Methods          │
│  ┌────────────────────────┐ │
│  │  Visa •••• 1234        │ │
│  │  Exp 12/27   [Primary] │ │
│  └────────────────────────┘ │
│  [+ Add Payment Method]     │
│                              │
│  🎁 Loyalty & Rewards        │
│  ┌────────────────────────┐ │
│  │  Gold Member           │ │
│  │  2,450 points          │ │
│  │  [View Rewards]        │ │
│  └────────────────────────┘ │
│                              │
│  💵 Current Folio            │
│  ┌────────────────────────┐ │
│  │  Balance: $347.82      │ │
│  │  [View Details]        │ │
│  └────────────────────────┘ │
└──────────────────────────────┘
```

---

## 👤 **ACCOUNT & PREFERENCES**

### **Profile Screen:**
```
┌──────────────────────────────┐
│  👤 John Smith               │
│  john@email.com             │
│  ──────────────────────────  │
│                              │
│  🏆 Gold Member              │
│  Member since 2023          │
│                              │
│  ⚙️ PREFERENCES              │
│  • Room Type: King Bed      │
│  • Floor: High Floor        │
│  • Pillow: Soft             │
│  • Room Temp: 68°F          │
│  [Edit Preferences]          │
│                              │
│  📊 STAY HISTORY             │
│  • 12 stays                 │
│  • 45 nights                │
│  • Avg rating: ⭐⭐⭐⭐      │
│  [View All Stays]           │
│                              │
│  🔔 NOTIFICATIONS            │
│  • Room ready alerts: ✅    │
│  • Order updates: ✅        │
│  • Special offers: ✅       │
│  [Manage Settings]           │
│                              │
│  ⚙️ Settings                 │
│  • Change Password          │
│  • Payment Methods          │
│  • Privacy Settings         │
│  • Help & Support           │
│  • Log Out                  │
└──────────────────────────────┘
```

---

## 🔔 **PUSH NOTIFICATIONS**

### **Critical Notifications:**

1. **Room Ready (Early Check-in)**
```
🏨 Your room is ready!
Room 301 is available now. Your digital key is active. Welcome!
[Unlock Door] [View Details]
```

2. **Order Status**
```
🍔 Your order is on its way!
Poolside Grill order #1234 will arrive in 8 minutes.
[Track Order]
```

3. **Activity Reminder**
```
🎯 Activity starting soon!
Axe Throwing starts in 30 minutes. Building 3, Level 2.
[Get Directions] [Cancel Booking]
```

4. **Checkout Reminder**
```
📅 Checkout is at 11:00 AM
Review your folio and checkout from the app to skip the front desk!
[View Folio] [Extend Stay]
```

---

## 🎨 **DESIGN SYSTEM**

### **Colors:**
- Primary: `#1E40AF` (Blue)
- Secondary: `#10B981` (Green)
- Accent: `#F59E0B` (Amber)
- Error: `#EF4444` (Red)
- Success: `#22C55E` (Green)
- Background: `#F9FAFB` (Light Gray)
- Surface: `#FFFFFF` (White)
- Text: `#111827` (Dark Gray)

### **Typography:**
- Headings: **SF Pro Display** (iOS) / **Roboto Bold** (Android)
- Body: **SF Pro Text** (iOS) / **Roboto** (Android)
- Sizes: 32px (H1), 24px (H2), 18px (H3), 16px (Body), 14px (Caption)

### **Components:**
- **Buttons:** Rounded corners (12px), 48px height, shadow on hover
- **Cards:** 16px padding, 8px border radius, subtle shadow
- **Inputs:** 56px height, 12px border radius, focus state
- **Icons:** 24px default, 32px large, 16px small

---

## 🚀 **TECHNICAL IMPLEMENTATION**

### **React Native Stack:**
```
├── react-native 0.73+
├── expo (for deployment)
├── react-navigation 6.x
├── axios (API calls)
├── socket.io-client (real-time)
├── react-native-ble-manager (Bluetooth)
├── react-native-nfc-manager (NFC)
├── react-native-maps (property map)
├── react-native-push-notification
└── @react-native-firebase/messaging
```

### **API Integration:**
```typescript
// Mobile app API client
import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'https://yourdomain.com/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add authentication token
apiClient.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

---

## 📦 **DELIVERABLES**

### **Week 9-10: Core App**
- ✅ React Native setup
- ✅ Navigation structure
- ✅ Authentication (login/signup)
- ✅ Home dashboard
- ✅ Reservations list
- ✅ Mobile check-in flow

### **Week 11: Digital Key**
- ✅ Bluetooth integration
- ✅ NFC fallback
- ✅ QR code backup
- ✅ Lock screen widget

### **Week 12: Features & Polish**
- ✅ Mobile food ordering
- ✅ Activity booking
- ✅ Interactive map
- ✅ Push notifications
- ✅ Folio viewer
- ✅ App Store submission

---

**Result:** Disney-level mobile guest experience! 🏰✨

Ready to build this? Let's start with the **ROOM CHARGING SYSTEM** first (foundation for mobile ordering)! 🚀

