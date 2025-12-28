# 🔄 COMPREHENSIVE PRD: BookingZone + Frappe Cloud Hospitality Merge

**Document:** Product Requirements Document  
**Version:** 2.0  
**Date:** December 27, 2024  
**Status:** Ready for Implementation  
**Target Environment:** `bzone.v.erpnext.com`

---

## 📋 EXECUTIVE SUMMARY

This PRD outlines the comprehensive strategy to merge the **BookingZone entertainment venue management system** with the existing **Frappe Cloud hospitality application** at `bzone.v.erpnext.com`. The goal is to create a unified **Hospitality Super-Platform** that combines:

- 🏨 **Hotel Management** - Reservations, check-in/out, housekeeping
- 🎳 **Entertainment Booking** - Bowling, arcade, laser tag, VR
- 💳 **Game Card System** - Prepaid/loyalty card management
- 🛴 **Equipment Rentals** - ScooterBug integration (existing)
- 🍕 **F&B Operations** - POS, kitchen management
- 📊 **Analytics & BI** - Power BI dashboards

### **Current State Analysis**

| System | Technology | Status | Key Features |
|--------|-----------|--------|--------------|
| **Frappe Cloud (bzone.v.erpnext.com)** | ERPNext v15 | ✅ Live | Accounts, CRM, Stock, Manufacturing, **ScooterBug Module** |
| **ScooterBug Module** | Frappe Custom | ✅ Live | Equipment Booking, Check-in/out, Damage Reports, Geofencing, Staff Training |
| **BookingZone App** | Frappe Framework | 🔧 Local | Entertainment booking, custom theme, hooks |
| **Hospitality Suite** | Next.js 14 + Frappe DocTypes | Local | 100+ pages, Hotel PMS, POS, KDS, AI Voice |

### **Target State**

A unified platform that:
1. ✅ Leverages existing ERPNext Cloud infrastructure
2. ✅ Adds 18+ custom hospitality DocTypes
3. ✅ Integrates modern Next.js frontend
4. ✅ Supports multi-venue entertainment operations
5. ✅ Provides AI-powered voice assistant

---

## 🏗️ ARCHITECTURE OVERVIEW

### **System Architecture**

```
┌─────────────────────────────────────────────────────────────────────┐
│                         FRAPPE CLOUD                                 │
│                    bzone.v.erpnext.com                               │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                    ERPNext Core Modules                       │  │
│  │  ✅ Accounts  ✅ CRM  ✅ Stock  ✅ Selling  ✅ Buying         │  │
│  │  ✅ Projects  ✅ Manufacturing  ✅ HR  ✅ Assets               │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │               NEW: BookingZone Hospitality Module             │  │
│  │                                                                │  │
│  │  🏨 Hotel Module          🎳 Entertainment Module             │  │
│  │  ├─ Hotel Reservation     ├─ Booking                          │  │
│  │  ├─ Guest                 ├─ Booking Venue Assignment         │  │
│  │  ├─ Hotel Room            ├─ Activity                         │  │
│  │  ├─ Guest Folio           ├─ Party Package                    │  │
│  │  └─ Folio Line Item       └─ Membership Plan                  │  │
│  │                                                                │  │
│  │  🎴 Game Card Module      🍕 F&B Module                       │  │
│  │  ├─ Game Card             ├─ POS Order                        │  │
│  │  ├─ Game Card Transaction ├─ KDS Order                        │  │
│  │  └─ Loyalty Points        └─ Table Reservation                │  │
│  │                                                                │  │
│  │  💳 Payment Module        📊 Analytics Module                 │  │
│  │  ├─ Payment Gateway Config├─ Revenue Report                   │  │
│  │  ├─ Multi-Gateway Support └─ Cross-Service Analytics          │  │
│  │  └─ Unified Wallet                                            │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                 Existing: ScooterBug Module                   │  │
│  │  ├─ Scooter Items (SCOOTER-001, SCOOTER-LITE-*, etc.)        │  │
│  │  └─ Locker Items (LOCKER-SMALL, LOCKER-MEDIUM, LOCKER-LARGE) │  │
│  └──────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ API
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    FRONTEND OPTIONS                                  │
│                                                                      │
│  Option A: ERPNext Web UI (Standard Frappe Desk)                    │
│  Option B: Next.js Frontend (hospitality_suite/erp-frontend)        │
│  Option C: Mobile App (React Native / Flutter)                      │
│  Option D: Customer Portal (Public booking widget)                  │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 📦 MODULE SPECIFICATIONS

### **1. Hotel Management Module (NEW)**

#### DocTypes to Create on Frappe Cloud:

```json
{
  "Hotel Reservation": {
    "fields": [
      "confirmation_number", "status", "source", "ota_name",
      "guest (Link→Guest)", "adults", "children", "guest_email", "guest_phone",
      "room_type (Link→Room Type)", "room_number (Link→Hotel Room)",
      "check_in_date", "check_out_date", "nights",
      "rate_plan", "nightly_rate", "total_room_charges", "total_tax", "total_amount",
      "deposit_amount", "deposit_paid", "credit_card_authorized", "authorization_code",
      "special_requests", "arrival_time", "additional_guests (Table)"
    ],
    "naming_rule": "format:RES-{YYYY}-{#####}",
    "statuses": ["Confirmed", "Checked In", "Checked Out", "Cancelled", "No Show"]
  },
  
  "Guest": {
    "fields": [
      "guest_name", "email", "phone", "date_of_birth", "gender",
      "id_type", "id_number", "nationality", "address",
      "vip_status", "loyalty_tier", "loyalty_points",
      "preferences (Text)", "allergies", "special_notes"
    ],
    "naming_rule": "format:GST-{#####}"
  },
  
  "Hotel Room": {
    "fields": [
      "room_number", "room_type (Link→Room Type)", "floor", "building",
      "status", "housekeeping_status", "last_cleaned", "amenities (Table)",
      "max_occupancy", "base_rate", "is_smoking", "view_type"
    ],
    "statuses": ["Available", "Occupied", "Maintenance", "Out of Order"]
  },
  
  "Guest Folio": {
    "fields": [
      "guest (Link→Guest)", "reservation (Link→Hotel Reservation)",
      "folio_number", "open_date", "close_date", "status",
      "total_charges", "total_payments", "balance",
      "line_items (Table→Folio Line Item)", "payments (Table→Folio Payment)"
    ]
  },
  
  "Room Type": {
    "fields": [
      "room_type_name", "description", "base_rate", "max_occupancy",
      "bed_type", "square_footage", "amenities (Text)"
    ]
  }
}
```

---

### **2. Entertainment Booking Module (NEW)**

#### DocTypes to Create:

```json
{
  "Booking": {
    "fields": [
      "booking_id", "customer (Link→Customer)", "booking_date", "booking_time",
      "status", "total_amount", "deposit_amount", "deposit_paid",
      "venue_assignments (Table→Booking Venue Assignment)",
      "services (Table→Booking Service)", "addons (Table→Booking Addon)",
      "special_requests", "waiver_signed", "waiver_signed_date"
    ],
    "naming_rule": "format:BK-{YYYY}-{#####}",
    "statuses": ["Draft", "Confirmed", "Checked In", "Completed", "Cancelled", "No Show"]
  },
  
  "Booking Venue Assignment": {
    "fields": [
      "venue_type", "venue_name", "start_time", "end_time",
      "duration_hours", "rate_per_hour", "total_rate"
    ],
    "venue_types": ["Bowling Lane", "Party Room", "VR Station", "Laser Tag Arena", "Arcade Zone"]
  },
  
  "Activity": {
    "fields": [
      "activity_name", "activity_type", "description",
      "duration_minutes", "min_participants", "max_participants",
      "base_price", "price_per_person", "is_active",
      "requires_waiver", "age_restriction", "equipment_needed"
    ],
    "activity_types": ["Bowling", "Arcade", "Laser Tag", "VR Experience", "Axe Throwing", "Go Karts"]
  },
  
  "Party Package": {
    "fields": [
      "package_name", "description", "duration_hours",
      "included_activities (Table)", "included_food (Table)",
      "min_guests", "max_guests", "base_price", "price_per_additional_guest",
      "deposit_required", "deposit_percentage"
    ]
  }
}
```

---

### **3. Game Card / Unified Wallet Module (NEW)**

#### DocTypes to Create:

```json
{
  "Game Card": {
    "fields": [
      "card_number", "card_type", "customer (Link→Customer)",
      "dollar_balance", "credit_balance", "ticket_balance", "loyalty_points",
      "time_balance_minutes", "status", "activation_date", "expiry_date",
      "auto_reload_enabled", "auto_reload_amount", "auto_reload_threshold",
      "linked_payment_method", "is_family_card", "parent_card (Link→Game Card)"
    ],
    "card_types": ["Standard", "Premium", "VIP", "Family", "Event"],
    "statuses": ["Active", "Inactive", "Lost", "Expired", "Suspended"]
  },
  
  "Game Card Transaction": {
    "fields": [
      "game_card (Link→Game Card)", "transaction_type", "balance_type",
      "amount", "previous_balance", "new_balance",
      "reference_type", "reference_name", "station_id", "staff (Link→User)"
    ],
    "transaction_types": ["Load", "Deduct", "Redeem", "Transfer", "Refund", "Adjustment"]
  }
}
```

---

### **4. F&B / POS Module (NEW)**

#### DocTypes to Create:

```json
{
  "POS Order": {
    "fields": [
      "order_number", "order_type", "table_number", "customer (Link→Customer)",
      "items (Table→POS Order Item)", "subtotal", "tax_amount", "discount_amount",
      "total_amount", "payment_status", "order_status",
      "assigned_server (Link→User)", "kitchen_printed", "printed_at"
    ],
    "order_types": ["Dine In", "Takeout", "Delivery", "Room Service"],
    "statuses": ["Draft", "Sent to Kitchen", "Preparing", "Ready", "Served", "Paid", "Cancelled"]
  },
  
  "KDS Order": {
    "fields": [
      "pos_order (Link→POS Order)", "station", "status",
      "items (Table→KDS Order Item)", "fire_time", "start_time", "completion_time",
      "expediter_notes", "priority"
    ],
    "stations": ["Grill", "Fry", "Salad", "Dessert", "Bar", "Expo"]
  },
  
  "Table Reservation": {
    "fields": [
      "customer (Link→Customer)", "reservation_date", "reservation_time",
      "party_size", "table_number", "status",
      "special_requests", "occasion", "confirmed_via"
    ],
    "statuses": ["Pending", "Confirmed", "Seated", "Completed", "Cancelled", "No Show"]
  }
}
```

---

### **5. Payment Gateway Module (NEW)**

#### DocTypes to Create:

```json
{
  "Payment Gateway Configuration": {
    "fields": [
      "gateway_name", "gateway_type", "is_active", "is_default",
      "api_key", "api_secret", "merchant_id", "environment",
      "supported_currencies", "supported_payment_methods",
      "fee_percentage", "flat_fee", "routing_priority"
    ],
    "gateway_types": ["Stripe", "Square", "PayPal", "DataCap", "Magensa", "Plaid"]
  }
}
```

---

## 🔧 IMPLEMENTATION ROADMAP

### **Phase 1: Frappe App Creation (Week 1-2)**

#### Step 1: Create BookingZone Frappe App Structure

```bash
# On Frappe Cloud or local development environment
bench new-app bookingzone_hospitality

# App structure:
bookingzone_hospitality/
├── bookingzone_hospitality/
│   ├── __init__.py
│   ├── hooks.py
│   ├── hotel/
│   │   ├── __init__.py
│   │   └── doctype/
│   │       ├── hotel_reservation/
│   │       ├── guest/
│   │       ├── hotel_room/
│   │       ├── room_type/
│   │       └── guest_folio/
│   ├── entertainment/
│   │   ├── __init__.py
│   │   └── doctype/
│   │       ├── booking/
│   │       ├── booking_venue_assignment/
│   │       ├── activity/
│   │       └── party_package/
│   ├── game_card/
│   │   ├── __init__.py
│   │   └── doctype/
│   │       ├── game_card/
│   │       └── game_card_transaction/
│   ├── fnb/
│   │   ├── __init__.py
│   │   └── doctype/
│   │       ├── pos_order/
│   │       ├── kds_order/
│   │       └── table_reservation/
│   ├── payments/
│   │   ├── __init__.py
│   │   └── doctype/
│   │       └── payment_gateway_configuration/
│   └── public/
│       ├── css/
│       │   └── bookingzone-theme.css
│       └── js/
│           └── bookingzone-custom.js
├── setup.py
└── requirements.txt
```

#### Step 2: hooks.py Configuration

```python
# bookingzone_hospitality/hooks.py

app_name = "bookingzone_hospitality"
app_title = "BookingZone Hospitality"
app_publisher = "BookingZone"
app_description = "Unified Hospitality & Entertainment Management Platform"
app_icon = "octicon octicon-rocket"
app_color = "#667eea"
app_email = "admin@bookingzone.com"
app_license = "MIT"

# Includes in <head>
app_include_css = [
    "/assets/bookingzone_hospitality/css/bookingzone-theme.css"
]

app_include_js = [
    "/assets/bookingzone_hospitality/js/bookingzone-custom.js"
]

# Document Events
doc_events = {
    "Hotel Reservation": {
        "on_submit": "bookingzone_hospitality.hotel.events.on_reservation_submit",
        "on_cancel": "bookingzone_hospitality.hotel.events.on_reservation_cancel"
    },
    "Booking": {
        "on_submit": "bookingzone_hospitality.entertainment.events.on_booking_submit",
        "on_cancel": "bookingzone_hospitality.entertainment.events.on_booking_cancel"
    },
    "POS Order": {
        "on_submit": "bookingzone_hospitality.fnb.events.on_pos_order_submit"
    },
    "Game Card Transaction": {
        "after_insert": "bookingzone_hospitality.game_card.events.update_card_balance"
    }
}

# Scheduled Tasks
scheduler_events = {
    "hourly": [
        "bookingzone_hospitality.tasks.send_booking_reminders",
        "bookingzone_hospitality.tasks.check_expiring_reservations"
    ],
    "daily": [
        "bookingzone_hospitality.tasks.update_analytics",
        "bookingzone_hospitality.tasks.process_auto_reloads",
        "bookingzone_hospitality.tasks.housekeeping_daily_report"
    ]
}

# Fixtures (for default data)
fixtures = [
    {"doctype": "Role", "filters": [["name", "in", [
        "Hotel Manager", "Front Desk Agent", "Housekeeping",
        "Entertainment Manager", "Booking Agent",
        "F&B Manager", "Kitchen Staff", "Server",
        "Game Card Manager"
    ]]]},
    {"doctype": "Room Type"},
    {"doctype": "Activity"}
]
```

---

### **Phase 2: Frappe Cloud Deployment (Week 3-4)**

#### Option A: Via Frappe Cloud Dashboard

1. Go to https://frappecloud.com
2. Navigate to your site (bzone.v.erpnext.com)
3. Go to **Apps** → **Add App**
4. Add from GitHub repository (create a repo with the app)
5. Install on site

#### Option B: Via Frappe Cloud CLI

```bash
# Push app to GitHub first
cd bookingzone_hospitality
git init
git add .
git commit -m "Initial BookingZone Hospitality app"
git remote add origin https://github.com/yourorg/bookingzone_hospitality.git
git push -u origin main

# Then install via Frappe Cloud API or dashboard
```

#### Option C: Local Development + TMDL Export

```bash
# Use Power BI Modeling MCP to export as TMDL if applicable
# Or manually create DocTypes via JSON files

# Export DocType definitions
bench export-fixtures --doctype "DocType" --filters '[["module", "=", "BookingZone Hospitality"]]'
```

---

### **Phase 3: Data Migration (Week 5-6)**

#### Migrate Existing ScooterBug Data

The existing ERPNext instance has:
- Items: LOCKER-LARGE, LOCKER-MEDIUM, LOCKER-SMALL, SCOOTER-001, SCOOTER-002, SCOOTER-LITE-*
- Modules: ScooterBug, scooterbug_erpnext

#### Data Mapping Strategy

```python
# Migration script: migrate_existing_data.py

import frappe

def migrate_scooter_items_to_equipment():
    """Map existing scooter items to rental equipment"""
    
    scooter_items = frappe.get_all("Item", filters={
        "name": ["like", "SCOOTER%"]
    })
    
    for item in scooter_items:
        # Create Equipment record
        equipment = frappe.new_doc("Rental Equipment")
        equipment.equipment_id = item.name
        equipment.equipment_type = "Mobility Scooter"
        equipment.status = "Available"
        equipment.item_link = item.name
        equipment.insert()
    
    locker_items = frappe.get_all("Item", filters={
        "name": ["like", "LOCKER%"]
    })
    
    for item in locker_items:
        equipment = frappe.new_doc("Rental Equipment")
        equipment.equipment_id = item.name
        equipment.equipment_type = "Locker"
        equipment.status = "Available"
        equipment.item_link = item.name
        equipment.insert()
```

---

### **Phase 4: Frontend Integration (Week 7-10)**

#### Option A: Use Existing Next.js Frontend

```bash
# Deploy hospitality_suite/erp-frontend to Vercel

cd hospitality_suite/erp-frontend

# Update .env with Frappe Cloud credentials
echo "ERPNEXT_URL=https://bzone.v.erpnext.com" > .env.local
echo "ERPNEXT_API_KEY=1361fca71dab116" >> .env.local
echo "ERPNEXT_API_SECRET=a5072ed7d0c86ca" >> .env.local
echo "NEXTAUTH_SECRET=your-secret-here" >> .env.local
echo "NEXTAUTH_URL=https://your-vercel-deployment.vercel.app" >> .env.local

# Update frappe-client.ts to use Frappe Cloud
# Deploy
vercel deploy --prod
```

#### Option B: Embed in Frappe Desk

```python
# Create custom pages within Frappe
# hospitality_dashboard.py

@frappe.whitelist()
def get_hospitality_dashboard_data():
    return {
        "hotel_reservations": frappe.db.count("Hotel Reservation", {"status": "Confirmed"}),
        "active_bookings": frappe.db.count("Booking", {"status": "Checked In"}),
        "pos_orders_today": frappe.db.count("POS Order", {
            "order_date": frappe.utils.today(),
            "payment_status": "Paid"
        }),
        "active_game_cards": frappe.db.count("Game Card", {"status": "Active"})
    }
```

---

### **Phase 5: API Integration (Week 11-12)**

#### Frappe REST API Endpoints

```javascript
// frontend/lib/frappe-client.ts

const FRAPPE_URL = process.env.ERPNEXT_URL;
const API_KEY = process.env.ERPNEXT_API_KEY;
const API_SECRET = process.env.ERPNEXT_API_SECRET;

export async function frappeRequest(method: string, args: any = {}) {
  const response = await fetch(`${FRAPPE_URL}/api/method/${method}`, {
    method: 'POST',
    headers: {
      'Authorization': `token ${API_KEY}:${API_SECRET}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(args)
  });
  return response.json();
}

// Example: Create Hotel Reservation
export async function createHotelReservation(data: HotelReservationInput) {
  return frappeRequest('frappe.client.insert', {
    doc: {
      doctype: 'Hotel Reservation',
      ...data
    }
  });
}

// Example: Get Bookings
export async function getBookings(filters: any = {}) {
  return frappeRequest('frappe.client.get_list', {
    doctype: 'Booking',
    filters: filters,
    fields: ['name', 'customer', 'booking_date', 'status', 'total_amount']
  });
}

// Example: Process Game Card Transaction
export async function processGameCardTransaction(cardNumber: string, amount: number, transactionType: string) {
  return frappeRequest('bookingzone_hospitality.game_card.api.process_transaction', {
    card_number: cardNumber,
    amount: amount,
    transaction_type: transactionType
  });
}
```

---

## 📊 INTEGRATION WITH EXISTING ERPNEXT MODULES

### **Customer Integration**

```python
# Link hospitality guests to ERPNext customers

def link_guest_to_customer(guest_doc):
    """Create/link ERPNext Customer when Guest is created"""
    
    existing_customer = frappe.db.exists("Customer", {"email": guest_doc.email})
    
    if existing_customer:
        guest_doc.customer_link = existing_customer
    else:
        customer = frappe.new_doc("Customer")
        customer.customer_name = guest_doc.guest_name
        customer.customer_type = "Individual"
        customer.email_id = guest_doc.email
        customer.mobile_no = guest_doc.phone
        customer.customer_group = "Guest"
        customer.territory = "United States"
        customer.insert()
        guest_doc.customer_link = customer.name
    
    guest_doc.save()
```

### **Inventory Integration**

```python
# Link F&B items to ERPNext Stock

def create_pos_order_stock_entries(pos_order):
    """Create stock entries when POS order is completed"""
    
    for item in pos_order.items:
        # Check if item has stock tracking
        if frappe.db.get_value("Item", item.item_code, "is_stock_item"):
            stock_entry = frappe.new_doc("Stock Entry")
            stock_entry.stock_entry_type = "Material Issue"
            stock_entry.append("items", {
                "item_code": item.item_code,
                "qty": item.qty,
                "s_warehouse": "Stores - BZ"
            })
            stock_entry.insert()
            stock_entry.submit()
```

### **Accounting Integration**

```python
# Create journal entries for hospitality transactions

def create_booking_journal_entry(booking):
    """Create accounting entry when booking is paid"""
    
    je = frappe.new_doc("Journal Entry")
    je.voucher_type = "Journal Entry"
    je.posting_date = frappe.utils.today()
    je.company = frappe.defaults.get_defaults().get("company")
    
    # Debit: Cash/Bank
    je.append("accounts", {
        "account": "Cash - BZ",
        "debit_in_account_currency": booking.total_amount
    })
    
    # Credit: Revenue
    je.append("accounts", {
        "account": "Entertainment Revenue - BZ",
        "credit_in_account_currency": booking.total_amount
    })
    
    je.insert()
    je.submit()
```

---

## 🔐 SECURITY & PERMISSIONS

### **Role Definitions**

| Role | Permissions |
|------|-------------|
| **Hotel Manager** | Full access to Hotel module |
| **Front Desk Agent** | Create/modify reservations, check-in/out |
| **Housekeeping** | View reservations, update room status |
| **Entertainment Manager** | Full access to Booking module |
| **Booking Agent** | Create/modify bookings |
| **F&B Manager** | Full access to POS, KDS modules |
| **Kitchen Staff** | View KDS orders, update status |
| **Server** | Create POS orders, process payments |
| **Game Card Manager** | Full access to Game Card module |

### **API Security**

```python
# Whitelist methods with proper permission checks

@frappe.whitelist()
def get_guest_info(guest_id):
    # Check permissions
    if not frappe.has_permission("Guest", "read"):
        frappe.throw("Not permitted", frappe.PermissionError)
    
    return frappe.get_doc("Guest", guest_id)
```

---

## 📈 SUCCESS METRICS

### **Technical KPIs**

| Metric | Target | Measurement |
|--------|--------|-------------|
| API Response Time | < 200ms | Average response time |
| System Uptime | 99.9% | Frappe Cloud SLA |
| Data Sync Latency | < 5 seconds | Real-time dashboard updates |
| Mobile Performance | > 90 Lighthouse | Frontend performance |

### **Business KPIs**

| Metric | Target | Measurement |
|--------|--------|-------------|
| Booking Conversion | 30% increase | Online bookings vs. phone |
| Check-in Time | < 2 minutes | Average guest check-in |
| Cross-sell Rate | 25% increase | Add-on purchases per booking |
| Customer Lifetime Value | 40% increase | Revenue per customer |

---

## 💰 COST ANALYSIS

### **Frappe Cloud Pricing**

| Plan | Monthly Cost | Features |
|------|-------------|----------|
| **Business** | $75-150/mo | Current ERPNext instance |
| **+ Custom Apps** | +$50/mo | BookingZone Hospitality app |
| **+ Storage** | Variable | Based on usage |

### **Development Costs**

| Phase | Effort | Cost Estimate |
|-------|--------|---------------|
| App Development | 4-6 weeks | $15,000-25,000 |
| Data Migration | 2 weeks | $5,000-8,000 |
| Frontend Integration | 4 weeks | $10,000-15,000 |
| Testing & QA | 2 weeks | $5,000-8,000 |
| **TOTAL** | 12-14 weeks | **$35,000-56,000** |

### **ROI Projection**

- **Year 1 Revenue Impact:** +$150,000-300,000 (from unified booking system)
- **Operational Savings:** +$50,000/year (reduced manual processes)
- **Break-even:** 4-6 months after launch

---

## 🚀 NEXT STEPS

### **Immediate Actions (This Week)**

1. ☐ Create GitHub repository for `bookingzone_hospitality` app
2. ☐ Set up local Frappe development environment
3. ☐ Create initial DocType JSON files
4. ☐ Test API connectivity to bzone.v.erpnext.com

### **Week 2-4**

5. ☐ Complete all DocType definitions
6. ☐ Implement hooks and business logic
7. ☐ Create fixtures for default data
8. ☐ Deploy to Frappe Cloud staging

### **Week 5-8**

9. ☐ Migrate existing data
10. ☐ Integrate Next.js frontend
11. ☐ User acceptance testing
12. ☐ Go live!

---

## 📚 REFERENCES

- **Frappe Bench Documentation:** https://docs.frappe.io/framework/user/en/bench
- **ERPNext API Documentation:** https://docs.frappe.io/framework/user/en/api
- **Frappe Cloud Documentation:** https://frappecloud.com/docs
- **Local Codebase:**
  - BookingZone App: `C:\Users\ryanw\Downloads\bookingzone\bookingzone-app`
  - Hospitality Suite: `C:\Users\ryanw\Downloads\bookingzone\hospitality_suite`
  - Hotel DocTypes: `C:\Users\ryanw\Downloads\bookingzone\hospitality_suite\frappe-apps\hotel`

---

**Document Status:** ✅ Ready for Review  
**Last Updated:** December 27, 2024  
**Author:** AI Assistant  
**Reviewer:** [Pending]


