# Frappe DocType Architecture Map - BookingZone Migration

## Visual Hierarchy: Where Everything Goes

```
📦 FRAPPE APPLICATION: Hospitality Suite
│
├─📄 BOOKING (Master DocType) ⭐ PRIMARY
│  ├─ Core Fields (20 existing)
│  ├─ 🔴 Add 50+ Custom Fields
│  │  ├─ Business: businessId, serviceId, serviceConfigId, serviceItemType
│  │  ├─ Timing: end, buffer, expiry, slot
│  │  ├─ Guests: totalGuests, maxGuest
│  │  ├─ Package: planName, planType, planImageUrl
│  │  ├─ Venue: venueType, venueServiceCount, resourceIds
│  │  ├─ Meta: barCode, uniqueCode, region, provider
│  │  ├─ Colors: backgroundColor
│  │  ├─ Finance: subtotal, tax, taxPer
│  │  ├─ Payment: paymentMethod, transactionId, paidAmount
│  │  ├─ URLs: bookingUrl, paymentUrl, checkInUrl, pdfUrl
│  │  ├─ Notifications: befAdd, aftAdd, aftBook, postBook1-3
│  │  └─ Flags: waiverStatus, packageStatus, waitlistStatus
│  │
│  ├─📋 Child Table: Booking Guest (expand)
│  │  ├─ Existing: name
│  │  └─ 🔴 Add: customerType, itemsIncluded (JSON), price
│  │
│  ├─📋 Child Table: Booking Addon Item (expand)
│  │  ├─ Existing: name
│  │  └─ 🔴 Add: count, basePrice, taxFlat, taxPer, amount,
│  │     taxAmount, subTotal, totalWTax, description, itemId,
│  │     timeFrame, status, isRefunded, createdDate
│  │
│  ├─📋 🔴 NEW Child Table: Booking Payment
│  │  ├─ paymentMethod
│  │  ├─ transactionId, customerTransId
│  │  ├─ paymentSource (STRIPE, SQUARE, etc)
│  │  ├─ upfrontDepositAmount, depositSymbol (flat/perc)
│  │  ├─ balance, paidAmount, transactionBalance
│  │  ├─ paymentType (full/partial), splitPayment
│  │  ├─ paymentDate, paymentStatus
│  │  └─ refundAmount, refundDate
│  │
│  ├─📋 🔴 NEW Child Table: Booking Venue Assignment
│  │  ├─ venue (Lane 1, Bay 3, Room 205)
│  │  ├─ venueId, venueType (LANE/BAY/ROOM/TABLE)
│  │  ├─ assignmentType (reservation/block)
│  │  ├─ startTime, endTime, duration
│  │  ├─ autoAssigned (boolean)
│  │  └─ index (display order)
│  │
│  └─📋 🔴 NEW Child Table: Booking URL
│     ├─ urlType (booking/payment/checkin/pdf/guestlist)
│     ├─ url, qrCode (base64)
│     ├─ expiresAt
│     └─ accessToken
│
├─📄 🔴 ADDON ITEM (NEW Master DocType) ⭐ CRITICAL
│  ├─ Core Fields:
│  │  ├─ itemName, itemId (unique)
│  │  ├─ basePrice, taxFlat, taxPer
│  │  ├─ stock, available (inventory tracking)
│  │  ├─ imageUrl, videoUrl, description
│  │  ├─ category, tags (array)
│  │  ├─ timeFrame (PER_HOUR/PER_GAME/ONE_TIME)
│  │  ├─ enable (active/inactive)
│  │  ├─ enableForAllPlan (boolean)
│  │  ├─ outletId (link to Outlet)
│  │  └─ priority (display order)
│  │
│  └─📋 Child Table: Addon Item Pricing Tiers
│     ├─ quantityFrom, quantityTo
│     ├─ discountPercent
│     └─ tierPrice
│
├─📄 PARTY PACKAGE (Existing, expand) ✅ PARTIAL
│  ├─ Existing Fields: ✅ Good
│  │  ├─ package_name, package_code
│  │  ├─ duration_hours, min_guests, max_guests
│  │  ├─ base_price, price_per_additional_guest
│  │  └─ status, available_days, available_start/end_time
│  │
│  ├─ 🔴 Add Fields:
│  │  ├─ isFoodServiceAvailable
│  │  ├─ maxGame, minGuest
│  │  ├─ note, holesDetail (golf), additionalGuest
│  │  ├─ imageUrl, videoUrl
│  │  ├─ customerTypes (array)
│  │  └─ bookingDurationOptions (array)
│  │
│  ├─📋 Child Table: Party Package Activity (expand)
│  │  ├─ Existing: activity_name, duration
│  │  └─ 🔴 Add: activityType, includedInBase, additionalCost
│  │
│  ├─📋 Child Table: Party Package F&B (expand)
│  │  ├─ Existing: item_name, quantity
│  │  └─ 🔴 Add: itemCategory, includedInBase, additionalCost
│  │
│  ├─📋 Child Table: Party Package Add-On (expand)
│  │  ├─ Existing: addon_name, price
│  │  └─ 🔴 Add: addonItemId (link), quantity, optional
│  │
│  └─📋 🔴 NEW Child Table: Package Schedule
│     ├─ days (array: 0-6 for Sun-Sat)
│     ├─ startDate, endDate
│     ├─ reservationSlots (JSON)
│     ├─ purchaseItems (JSON)
│     └─ priceOverrides (JSON)
│
├─📄 🔴 WAIVER (NEW Master DocType) ⭐ LEGAL
│  ├─ waiverName, waiverCode
│  ├─ waiverType (GENERAL/MINOR/EVENT_SPECIFIC)
│  ├─ waiverTemplate (HTML)
│  ├─ outletId (link)
│  ├─ serviceCategory (which activities require)
│  ├─ validityDays (how long valid)
│  ├─ requireGuardianSignature (for minors)
│  ├─ minorAgeThreshold (default 18)
│  └─ active
│  │
│  └─📋 Child Table: Waiver Signature
│     ├─ customerId (link)
│     ├─ bookingId (link)
│     ├─ signedDate, expiryDate
│     ├─ signature (base64)
│     ├─ ipAddress, device
│     ├─ guardianName, guardianSignature
│     ├─ status (active/expired/revoked)
│     └─ pdfUrl
│
├─📄 CUSTOMER (Standard Frappe, extend) ✅ PARTIAL
│  ├─ Existing: ✅ Good
│  │  ├─ customer_name, email_id, mobile_no
│  │  └─ customer_type, territory
│  │
│  └─ 🔴 Add Custom Fields:
│     ├─ Profile: address, city, state, zipCode, country
│     ├─ Personal: dateOfBirth, age, profileImageUrl
│     ├─ Emergency: emergencyContact, emergencyPhone
│     ├─ Loyalty: loyaltyPoints, membershipLevel, membershipId
│     ├─ Analytics: totalBookings, totalSpend, lastVisitDate
│     ├─ Marketing: marketingOptIn, smsOptIn
│     ├─ Notes: customerNotes, preferences (JSON)
│     └─ Integration: externalCustomerId
│
├─📄 OUTLET (Existing, good) ✅ MOSTLY GOOD
│  ├─ outlet_name, outlet_code, outlet_type
│  ├─ address, city, state, zip_code, country
│  ├─ phone, email, website
│  ├─ capacity, operating_hours
│  │
│  ├─ 🔴 Add Fields:
│  │  ├─ timezone (region)
│  │  ├─ taxRate (default tax %)
│  │  ├─ businessId (multi-tenant)
│  │  ├─ venueConfiguration (JSON)
│  │  └─ integrationSettings (JSON)
│  │
│  └─📋 🔴 NEW Child Table: Outlet Resources
│     ├─ resourceId, resourceName
│     ├─ resourceType (LANE/BAY/ROOM/TABLE/EQUIPMENT)
│     ├─ capacity (guests per resource)
│     ├─ status (active/maintenance/inactive)
│     ├─ bookable (boolean)
│     ├─ priority (display order)
│     └─ maintenanceSchedule (JSON)
│
├─📄 SERVICE (Existing, minimal) ⚠️ NEEDS EXPANSION
│  ├─ Existing: ✅ Basic
│  │  ├─ service_name, service_code
│  │  ├─ service_category, base_price
│  │  └─ description, image
│  │
│  ├─ 🔴 Add Fields:
│  │  ├─ serviceId (BOWLING/GOLF/FOOD/etc)
│  │  ├─ serviceItemType (BUY_NOW/PARTY_EVENTS)
│  │  ├─ itemEntityType (SERVICE_ITEMS)
│  │  ├─ minGuests, maxGuests
│  │  ├─ duration, bufferTime
│  │  ├─ requiresWaiver (boolean)
│  │  ├─ waiverTemplateId (link)
│  │  ├─ taxable (boolean), taxCategory
│  │  ├─ imageUrl, videoUrl
│  │  └─ availabilityRules (JSON)
│  │
│  ├─📋 🔴 NEW Child Table: Service Schedule
│  │  ├─ days (0-6 array)
│  │  ├─ startDate, endDate
│  │  ├─ reservationSlots (from-to-increment)
│  │  ├─ bookingDuration (array of durations)
│  │  ├─ customerTypes (array)
│  │  └─ priceOverrides (JSON)
│  │
│  └─📋 🔴 NEW Child Table: Service Pricing
│     ├─ customerType (Adult/Child/Senior)
│     ├─ priceType (PER_HOUR/PER_GAME/FLAT)
│     ├─ basePrice
│     ├─ includedItems (JSON)
│     └─ timeBasedPricing (peak/off-peak)
│
└─📄 🔴 BOOKING SCHEDULE TEMPLATE (NEW) ⚠️ OPTIONAL
   ├─ templateName
   ├─ serviceCategory
   ├─ days (0-6 array)
   ├─ slotDuration (minutes)
   ├─ capacityPerSlot
   └─ breakTimes (JSON)
```

---

## Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     CUSTOMER BOOKING FLOW                    │
└─────────────────────────────────────────────────────────────┘

1. CUSTOMER selects OUTLET + SERVICE + DATE/TIME
   ↓
2. System checks SERVICE.schedule → available slots
   ↓
3. Customer selects PARTY PACKAGE (optional)
   ↓
4. Customer adds ADDON ITEMS from catalog
   ↓
5. Customer adds GUEST details (guest types)
   ↓
6. System auto-assigns or manual select VENUES (lanes/bays)
   ↓
7. Check WAIVER status → prompt signature if needed
   ↓
8. Calculate PRICING:
   - Base price (service/package)
   - Guest type pricing
   - Addon items
   - Tax calculation
   - Total
   ↓
9. PAYMENT:
   - Choose payment method
   - Deposit or full payment
   - Process transaction
   - Create payment record
   ↓
10. Create BOOKING record
   ↓
11. Generate URLs (booking, payment, check-in, PDF)
   ↓
12. Send EMAIL notifications (aftBook)
   ↓
13. Customer receives:
   - Booking confirmation email
   - QR code for check-in
   - PDF receipt
   - Guest list link

┌─────────────────────────────────────────────────────────────┐
│                     CHECK-IN DAY FLOW                        │
└─────────────────────────────────────────────────────────────┘

1. Customer arrives → scans QR code (checkInUrl)
   ↓
2. System validates BOOKING
   ↓
3. Check WAIVER status
   ↓
4. Update BOOKING.status = "Checked In"
   ↓
5. Assign physical VENUE resources
   ↓
6. Send postBook1 email notification
   ↓
7. During visit: Charge additional ADDON ITEMS
   ↓
8. Complete → Update status = "Completed"
   ↓
9. Process final PAYMENT if balance due
   ↓
10. Send postBook2, postBook3 follow-up emails
```

---

## Integration Points

### OLD BOOKINGZONE → FRAPPE MIGRATION MAPPING

```
DynamoDB Table          →  Frappe DocType
══════════════════════     ═════════════════════════════
BKN# (Bookings)         →  Booking (Master)
├─ BKITM# (Items)       →  Booking (fields on master)
├─ customerDetails (M)  →  Customer (Link) + custom fields
├─ paymentDetails (M)   →  Booking Payment (Child Table)
├─ venueList (L)        →  Booking Venue Assignment (Child Table)
├─ guests (L)           →  Booking Guest (Child Table)
└─ addon items          →  Booking Addon Item (Child Table)

ADDON# (Addon Items)    →  Addon Item (NEW Master DocType)
├─ item details         →  Main fields
├─ pricing              →  Pricing child table
└─ tags                 →  Tags field (JSON)

PLAN# (Party Packages)  →  Party Package (Existing, expand)
├─ package details      →  Main fields
├─ schedules (L)        →  Package Schedule (Child Table)
├─ activities (L)       →  Party Package Activity (Child)
├─ F&B (L)              →  Party Package F&B (Child)
└─ addons (L)           →  Party Package Add-On (Child)

OLT# (Outlets)          →  Outlet (Existing, expand)
├─ outlet details       →  Main fields
└─ resources            →  Outlet Resources (Child Table)

CUS# (Customers)        →  Customer (Standard, extend)
├─ basic info           →  Standard Frappe fields
└─ extended data        →  Custom fields

(No DynamoDB equiv)     →  Waiver (NEW Master DocType)
└─ signatures           →  Waiver Signature (Child Table)
```

---

## Key Relationships

```
                    ┌─────────────┐
                    │   Customer  │ (Master)
                    └──────┬──────┘
                           │
                           │ has many bookings
                           │
                    ┌──────▼──────┐
                    │   Booking   │ (Master) ⭐ CENTER OF UNIVERSE
                    └──┬───┬───┬──┘
                       │   │   │
        ┌──────────────┘   │   └──────────────┐
        │                  │                   │
        │ links to         │ links to          │ contains
        │                  │                   │
┌───────▼────────┐  ┌──────▼──────┐   ┌───────▼─────────┐
│     Outlet     │  │   Service   │   │ Child Tables:   │
│   (location)   │  │  (activity) │   │ - Guests        │
└────────────────┘  └─────────────┘   │ - Addon Items   │
                                       │ - Payments      │
                    ┌─────────────┐   │ - Venues        │
                    │Party Package│   │ - URLs          │
                    │  (optional) │   └─────────────────┘
                    └──────┬──────┘
                           │
                           │ links to
                           │
                    ┌──────▼──────┐
                    │ Addon Item  │ (Master) ⭐ NEW
                    │  (product)  │
                    └─────────────┘

                    ┌─────────────┐
                    │   Waiver    │ (Master) ⭐ NEW
                    │  (template) │
                    └──────┬──────┘
                           │
                           │ requires
                           │
                    ┌──────▼────────┐
                    │Waiver Signature│ (Child)
                    │ (per customer) │
                    └────────────────┘
```

---

## Priority Legend

- ⭐ **CRITICAL** - Cannot launch without
- 🔴 **HIGH** - Needed for feature parity
- ⚠️ **MEDIUM** - Important but can phase in
- ✅ **DONE** - Already implemented

---

## Summary Counts

### Current State
- **Existing DocTypes:** 6 (Booking, Customer, Outlet, Service, Party Package, + std Frappe)
- **Fields Implemented:** ~80 fields
- **Feature Coverage:** ~20%

### Target State (Full Migration)
- **Total DocTypes Needed:** 9 (add Addon Item, Waiver, Booking Schedule Template)
- **Total Fields:** ~200+ fields
- **Child Tables:** 12 child tables
- **Feature Coverage:** 100%

### Work Required
- **New DocTypes:** 3
- **New Child Tables:** 5
- **Custom Fields:** 50+
- **Extended Child Tables:** 7
- **Estimated Effort:** 4-6 weeks development + 2 weeks migration


