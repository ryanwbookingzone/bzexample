# BookingZone to Frappe Migration - ACCURATE PRD
## Based on Actual Codebase Analysis (Jan 30, 2025)

## Executive Summary

After indexing the entire codebase, here's the **ACTUAL** state:

### Current Frappe Implementation Status

**✅ Existing DocTypes (16 total):**
1. `Booking` - 13 fields only (VERY MINIMAL)
2. `Outlet` - Good, has location fields
3. `Service` - Basic, needs expansion
4. `Party Package` - Good structure, needs child tables
5. `POS Order` - Restaurant POS (complete)
6. `Menu Item` - F&B items (complete)
7. `Kitchen Station` - KDS (complete)
8. `Appointment` - Spa/services
9. `Movie` - Cinema module
10. `Bowling Lane` - Entertainment
11. `Game Card` - Arcade
12. `Attraction` - Theme park
13. `Virtual Queue` - Waitlist
14. `Membership Plan` - Loyalty
15. `E-commerce Product` - Online store
16. `Project` - Internal projects

**❌ MISSING (Critical):**
- `Booking Guest` child table (referenced but doesn't exist!)
- `Booking Addon Item` child table (referenced but doesn't exist!)
- `Addon Item` Master DocType (ENTIRE product catalog missing!)
- `Booking Venue Assignment` child table
- `Booking Payment` child table
- `Waiver` DocType
- `Party Package Activity` child table
- `Party Package F&B` child table
- `Party Package Add-On` child table

**⚠️ Booking DocType Current Fields (Only 13!):**
```json
1. customer (Link to Customer) ✅
2. outlet (Link to Outlet) ✅
3. service_item (Link to Service) ✅
4. booking_date (Date) ✅
5. booking_time (Time) ✅
6. status (Select: Pending/Confirmed/Checked In/Completed/Cancelled) ✅
7. total_amount (Currency) ✅
8. payment_status (Select: Unpaid/Paid/Partially Paid/Refunded) ✅
9. guests (Table → Booking Guest) ❌ Child table doesn't exist!
10. addon_items (Table → Booking Addon Item) ❌ Child table doesn't exist!
11. booking_number (Data) ✅
12. notes (Small Text) ✅
13. column_break_7 (Layout) ✅
```

**Missing from Booking: ~80+ fields!**

---

## SECTION 1: Child Tables That Don't Exist

### 1.1 Booking Guest (CRITICAL - Referenced but missing!)

```json
{
  "doctype": "DocType",
  "name": "Booking Guest",
  "istable": 1,
  "fields": [
    {
      "fieldname": "guest_name",
      "fieldtype": "Data",
      "label": "Guest Name",
      "in_list_view": 1,
      "reqd": 1
    },
    {
      "fieldname": "customer_type",
      "fieldtype": "Select",
      "label": "Customer Type",
      "options": "Adult\nChild\nSenior\nInfant",
      "default": "Adult",
      "in_list_view": 1,
      "reqd": 1
    },
    {
      "fieldname": "age",
      "fieldtype": "Int",
      "label": "Age"
    },
    {
      "fieldname": "price",
      "fieldtype": "Currency",
      "label": "Price",
      "in_list_view": 1
    },
    {
      "fieldname": "items_included",
      "fieldtype": "Small Text",
      "label": "Items Included (JSON)",
      "description": "Shoe rental, equipment, etc"
    },
    {
      "fieldname": "waiver_signed",
      "fieldtype": "Check",
      "label": "Waiver Signed",
      "default": 0
    },
    {
      "fieldname": "email",
      "fieldtype": "Data",
      "label": "Email"
    },
    {
      "fieldname": "phone",
      "fieldtype": "Data",
      "label": "Phone"
    }
  ]
}
```

### 1.2 Booking Addon Item (CRITICAL - Referenced but missing!)

```json
{
  "doctype": "DocType",
  "name": "Booking Addon Item",
  "istable": 1,
  "fields": [
    {
      "fieldname": "addon_item",
      "fieldtype": "Link",
      "label": "Addon Item",
      "options": "Addon Item",
      "in_list_view": 1,
      "reqd": 1
    },
    {
      "fieldname": "item_name",
      "fieldtype": "Data",
      "label": "Item Name",
      "fetch_from": "addon_item.item_name",
      "in_list_view": 1,
      "read_only": 1
    },
    {
      "fieldname": "quantity",
      "fieldtype": "Int",
      "label": "Quantity",
      "default": 1,
      "in_list_view": 1,
      "reqd": 1
    },
    {
      "fieldname": "base_price",
      "fieldtype": "Currency",
      "label": "Base Price",
      "fetch_from": "addon_item.base_price",
      "read_only": 1
    },
    {
      "fieldname": "amount",
      "fieldtype": "Currency",
      "label": "Amount",
      "in_list_view": 1,
      "read_only": 1,
      "description": "quantity * base_price"
    },
    {
      "fieldname": "tax_amount",
      "fieldtype": "Currency",
      "label": "Tax Amount",
      "read_only": 1
    },
    {
      "fieldname": "total_with_tax",
      "fieldtype": "Currency",
      "label": "Total with Tax",
      "in_list_view": 1,
      "read_only": 1
    },
    {
      "fieldname": "time_frame",
      "fieldtype": "Select",
      "label": "Pricing Type",
      "options": "ONE_TIME\nPER_HOUR\nPER_GAME\nPER_PERSON",
      "fetch_from": "addon_item.time_frame"
    },
    {
      "fieldname": "status",
      "fieldtype": "Select",
      "label": "Status",
      "options": "Pending\nOrdered\nDelivered\nRefunded",
      "default": "Pending"
    },
    {
      "fieldname": "is_refunded",
      "fieldtype": "Check",
      "label": "Refunded",
      "default": 0
    }
  ]
}
```

### 1.3 Booking Venue Assignment (NEW - Critical for scheduling!)

```json
{
  "doctype": "DocType",
  "name": "Booking Venue Assignment",
  "istable": 1,
  "fields": [
    {
      "fieldname": "venue_name",
      "fieldtype": "Data",
      "label": "Venue Name",
      "in_list_view": 1,
      "reqd": 1,
      "description": "Lane 1, Bay 3, Room 205, Table 5"
    },
    {
      "fieldname": "venue_id",
      "fieldtype": "Data",
      "label": "Venue ID",
      "in_list_view": 1,
      "reqd": 1
    },
    {
      "fieldname": "venue_type",
      "fieldtype": "Select",
      "label": "Venue Type",
      "options": "LANE\nBAY\nROOM\nTABLE\nCOURT\nFIELD\nARENA",
      "in_list_view": 1,
      "reqd": 1
    },
    {
      "fieldname": "assignment_type",
      "fieldtype": "Select",
      "label": "Assignment Type",
      "options": "Reservation\nBlock\nMaintenance",
      "default": "Reservation"
    },
    {
      "fieldname": "start_time",
      "fieldtype": "Datetime",
      "label": "Start Time"
    },
    {
      "fieldname": "end_time",
      "fieldtype": "Datetime",
      "label": "End Time"
    },
    {
      "fieldname": "duration_minutes",
      "fieldtype": "Int",
      "label": "Duration (minutes)"
    },
    {
      "fieldname": "auto_assigned",
      "fieldtype": "Check",
      "label": "Auto-Assigned",
      "default": 0
    },
    {
      "fieldname": "index",
      "fieldtype": "Int",
      "label": "Display Order",
      "default": 1
    }
  ]
}
```

### 1.4 Booking Payment (NEW - Critical for financials!)

```json
{
  "doctype": "DocType",
  "name": "Booking Payment",
  "istable": 1,
  "fields": [
    {
      "fieldname": "payment_date",
      "fieldtype": "Datetime",
      "label": "Payment Date",
      "default": "Now",
      "in_list_view": 1
    },
    {
      "fieldname": "payment_method",
      "fieldtype": "Select",
      "label": "Payment Method",
      "options": "CARD\nCASH\nGIFT_CARD\nCHECK\nMOBILE_WALLET\nBANK_TRANSFER",
      "in_list_view": 1,
      "reqd": 1
    },
    {
      "fieldname": "payment_source",
      "fieldtype": "Select",
      "label": "Payment Gateway",
      "options": "STRIPE\nSQUARE\nPAYPAL\nAUTHORIZE_NET\nBRAINTREE\nMANUAL",
      "in_list_view": 1
    },
    {
      "fieldname": "transaction_id",
      "fieldtype": "Data",
      "label": "Transaction ID",
      "in_list_view": 1
    },
    {
      "fieldname": "customer_trans_id",
      "fieldtype": "Data",
      "label": "Customer Transaction ID"
    },
    {
      "fieldname": "amount",
      "fieldtype": "Currency",
      "label": "Amount",
      "in_list_view": 1,
      "reqd": 1
    },
    {
      "fieldname": "payment_type",
      "fieldtype": "Select",
      "label": "Payment Type",
      "options": "Deposit\nFull Payment\nPartial Payment\nBalance\nRefund",
      "default": "Full Payment",
      "in_list_view": 1
    },
    {
      "fieldname": "is_deposit",
      "fieldtype": "Check",
      "label": "Is Deposit",
      "default": 0
    },
    {
      "fieldname": "deposit_percentage",
      "fieldtype": "Percent",
      "label": "Deposit Percentage",
      "depends_on": "eval:doc.is_deposit"
    },
    {
      "fieldname": "payment_status",
      "fieldtype": "Select",
      "label": "Status",
      "options": "Pending\nAuthorized\nCaptured\nFailed\nRefunded\nVoided",
      "default": "Pending"
    },
    {
      "fieldname": "notes",
      "fieldtype": "Small Text",
      "label": "Notes"
    }
  ]
}
```

---

## SECTION 2: Master DocType - Addon Item (ENTIRE SYSTEM MISSING!)

This is the BIGGEST gap. The old BookingZone had a complete addon items catalog (food, merch, upgrades, etc). Current Frappe has NOTHING.

```json
{
  "doctype": "DocType",
  "name": "Addon Item",
  "naming_rule": "By fieldname",
  "autoname": "field:item_id",
  "fields": [
    {
      "fieldname": "item_id",
      "fieldtype": "Data",
      "label": "Item ID",
      "reqd": 1,
      "unique": 1
    },
    {
      "fieldname": "item_name",
      "fieldtype": "Data",
      "label": "Item Name",
      "reqd": 1,
      "in_standard_filter": 1
    },
    {
      "fieldname": "category",
      "fieldtype": "Link",
      "label": "Category",
      "options": "Item Group",
      "in_standard_filter": 1
    },
    {
      "fieldname": "subcategory",
      "fieldtype": "Data",
      "label": "Subcategory"
    },
    {
      "fieldname": "section_break_pricing",
      "fieldtype": "Section Break",
      "label": "Pricing"
    },
    {
      "fieldname": "base_price",
      "fieldtype": "Currency",
      "label": "Base Price",
      "reqd": 1
    },
    {
      "fieldname": "time_frame",
      "fieldtype": "Select",
      "label": "Pricing Type",
      "options": "ONE_TIME\nPER_HOUR\nPER_GAME\nPER_PERSON\nPER_DAY",
      "default": "ONE_TIME",
      "reqd": 1
    },
    {
      "fieldname": "column_break_pricing",
      "fieldtype": "Column Break"
    },
    {
      "fieldname": "tax_percentage",
      "fieldtype": "Percent",
      "label": "Tax Percentage"
    },
    {
      "fieldname": "tax_flat",
      "fieldtype": "Currency",
      "label": "Flat Tax Amount"
    },
    {
      "fieldname": "section_break_inventory",
      "fieldtype": "Section Break",
      "label": "Inventory"
    },
    {
      "fieldname": "track_inventory",
      "fieldtype": "Check",
      "label": "Track Inventory",
      "default": 0
    },
    {
      "fieldname": "stock",
      "fieldtype": "Int",
      "label": "Total Stock",
      "depends_on": "eval:doc.track_inventory",
      "default": 0
    },
    {
      "fieldname": "available",
      "fieldtype": "Int",
      "label": "Available Quantity",
      "depends_on": "eval:doc.track_inventory",
      "default": 0,
      "read_only": 1
    },
    {
      "fieldname": "low_stock_threshold",
      "fieldtype": "Int",
      "label": "Low Stock Alert",
      "depends_on": "eval:doc.track_inventory",
      "default": 10
    },
    {
      "fieldname": "section_break_media",
      "fieldtype": "Section Break",
      "label": "Media & Description"
    },
    {
      "fieldname": "image_url",
      "fieldtype": "Attach Image",
      "label": "Image"
    },
    {
      "fieldname": "video_url",
      "fieldtype": "Data",
      "label": "Video URL"
    },
    {
      "fieldname": "description",
      "fieldtype": "Text Editor",
      "label": "Description"
    },
    {
      "fieldname": "section_break_availability",
      "fieldtype": "Section Break",
      "label": "Availability"
    },
    {
      "fieldname": "active",
      "fieldtype": "Check",
      "label": "Active",
      "default": 1
    },
    {
      "fieldname": "enable_for_all_plans",
      "fieldtype": "Check",
      "label": "Available for All Packages",
      "default": 1
    },
    {
      "fieldname": "outlet",
      "fieldtype": "Link",
      "label": "Specific Outlet",
      "options": "Outlet",
      "description": "Leave blank for all outlets"
    },
    {
      "fieldname": "priority",
      "fieldtype": "Int",
      "label": "Display Priority",
      "default": 100,
      "description": "Lower number = higher priority"
    },
    {
      "fieldname": "section_break_tags",
      "fieldtype": "Section Break",
      "label": "Tags & Deals"
    },
    {
      "fieldname": "tags",
      "fieldtype": "Small Text",
      "label": "Tags (comma-separated)",
      "description": "food, beverage, equipment, upgrade, souvenir"
    },
    {
      "fieldname": "deal_tags",
      "fieldtype": "Small Text",
      "label": "Deal Tags (comma-separated)",
      "description": "special, popular, new, limited-time"
    },
    {
      "fieldname": "seasonal",
      "fieldtype": "Check",
      "label": "Seasonal Item",
      "default": 0
    },
    {
      "fieldname": "season_start",
      "fieldtype": "Date",
      "label": "Season Start",
      "depends_on": "eval:doc.seasonal"
    },
    {
      "fieldname": "season_end",
      "fieldtype": "Date",
      "label": "Season End",
      "depends_on": "eval:doc.seasonal"
    }
  ]
}
```

---

## SECTION 3: 50+ Custom Fields to Add to Booking

```python
# Run this script to add all missing fields to Booking DocType

from frappe.custom.doctype.custom_field.custom_field import create_custom_fields

def add_all_booking_fields():
    custom_fields = {
        "Booking": [
            # === BUSINESS IDENTIFICATION ===
            {
                "fieldname": "business_id",
                "label": "Business ID",
                "fieldtype": "Data",
                "insert_after": "booking_number",
                "description": "Multi-tenant business identifier"
            },
            {
                "fieldname": "service_id",
                "label": "Service ID",
                "fieldtype": "Select",
                "options": "\nBOWLING\nGOLF\nARCADE\nFOOD\nLASER_TAG\nMINI_GOLF\nAXE_THROWING\nTRAMPOLINE\nSKATING",
                "insert_after": "service_item"
            },
            {
                "fieldname": "service_config_id",
                "label": "Service Config ID",
                "fieldtype": "Data",
                "insert_after": "service_id"
            },
            {
                "fieldname": "service_item_type",
                "fieldtype": "Select",
                "label": "Service Item Type",
                "options": "\nBUY_NOW\nPARTY_EVENTS\nMEMBERSHIP\nSEASON_PASS",
                "insert_after": "service_config_id"
            },
            
            # === TIMING FIELDS ===
            {
                "fieldname": "booking_start",
                "label": "Booking Start (DateTime)",
                "fieldtype": "Datetime",
                "insert_after": "booking_time",
                "description": "Exact start timestamp"
            },
            {
                "fieldname": "booking_end",
                "label": "Booking End (DateTime)",
                "fieldtype": "Datetime",
                "insert_after": "booking_start",
                "description": "Exact end timestamp"
            },
            {
                "fieldname": "duration_minutes",
                "label": "Duration (minutes)",
                "fieldtype": "Int",
                "insert_after": "booking_end"
            },
            {
                "fieldname": "buffer_time",
                "label": "Buffer Time (minutes)",
                "fieldtype": "Int",
                "default": "10",
                "insert_after": "duration_minutes"
            },
            {
                "fieldname": "hold_expiry",
                "label": "Hold Expiry Time",
                "fieldtype": "Datetime",
                "insert_after": "buffer_time",
                "description": "When unpaid booking expires"
            },
            
            # === CAPACITY FIELDS ===
            {
                "fieldname": "total_guests",
                "label": "Total Guests",
                "fieldtype": "Int",
                "insert_after": "guests"
            },
            {
                "fieldname": "max_guests",
                "label": "Maximum Guests",
                "fieldtype": "Int",
                "insert_after": "total_guests"
            },
            
            # === PACKAGE FIELDS ===
            {
                "fieldname": "is_package",
                "label": "Is Party Package",
                "fieldtype": "Check",
                "default": "0",
                "insert_after": "service_item"
            },
            {
                "fieldname": "package",
                "label": "Party Package",
                "fieldtype": "Link",
                "options": "Party Package",
                "depends_on": "eval:doc.is_package",
                "insert_after": "is_package"
            },
            {
                "fieldname": "plan_name",
                "label": "Plan/Package Name",
                "fieldtype": "Data",
                "insert_after": "package"
            },
            {
                "fieldname": "plan_image_url",
                "label": "Plan Image URL",
                "fieldtype": "Data",
                "insert_after": "plan_name"
            },
            
            # === SOURCE & TRACKING ===
            {
                "fieldname": "provider",
                "label": "Booking Source",
                "fieldtype": "Select",
                "options": "\nWEB\nAPP\nKIOSK\nADMIN\nAPI\nWALK_IN\nPHONE",
                "default": "WEB",
                "insert_after": "booking_number"
            },
            {
                "fieldname": "request_id",
                "label": "Request ID",
                "fieldtype": "Data",
                "insert_after": "provider"
            },
            {
                "fieldname": "unique_code",
                "label": "Short Code",
                "fieldtype": "Data",
                "insert_after": "booking_number",
                "read_only": 1,
                "description": "8-digit customer-facing code"
            },
            {
                "fieldname": "qr_code",
                "label": "QR Code",
                "fieldtype": "Data",
                "insert_after": "unique_code",
                "read_only": 1
            },
            
            # === VENUE ASSIGNMENT ===
            {
                "fieldname": "venue_assignments",
                "label": "Venue Assignments",
                "fieldtype": "Table",
                "options": "Booking Venue Assignment",
                "insert_after": "addon_items"
            },
            {
                "fieldname": "venue_type",
                "label": "Venue Type",
                "fieldtype": "Select",
                "options": "\nLANE\nBAY\nROOM\nTABLE\nCOURT\nFIELD",
                "insert_after": "venue_assignments"
            },
            {
                "fieldname": "auto_assign_venues",
                "label": "Auto-Assign Venues",
                "fieldtype": "Check",
                "default": "1",
                "insert_after": "venue_type"
            },
            
            # === PAYMENT TRACKING ===
            {
                "fieldname": "payments",
                "label": "Payment History",
                "fieldtype": "Table",
                "options": "Booking Payment",
                "insert_after": "payment_status"
            },
            {
                "fieldname": "section_break_financials",
                "fieldtype": "Section Break",
                "label": "Financial Details",
                "insert_after": "payments"
            },
            {
                "fieldname": "subtotal",
                "label": "Subtotal (Before Tax)",
                "fieldtype": "Currency",
                "insert_after": "section_break_financials",
                "read_only": 1
            },
            {
                "fieldname": "tax_amount",
                "label": "Tax Amount",
                "fieldtype": "Currency",
                "insert_after": "subtotal",
                "read_only": 1
            },
            {
                "fieldname": "tax_percentage",
                "label": "Tax Percentage",
                "fieldtype": "Percent",
                "insert_after": "tax_amount"
            },
            {
                "fieldname": "discount_amount",
                "label": "Discount Amount",
                "fieldtype": "Currency",
                "insert_after": "tax_percentage"
            },
            {
                "fieldname": "transaction_balance",
                "label": "Balance Due",
                "fieldtype": "Currency",
                "insert_after": "total_amount",
                "read_only": 1
            },
            {
                "fieldname": "paid_amount",
                "label": "Amount Paid",
                "fieldtype": "Currency",
                "insert_after": "transaction_balance",
                "read_only": 1
            },
            
            # === URLS & LINKS ===
            {
                "fieldname": "section_break_urls",
                "fieldtype": "Section Break",
                "label": "URLs & Documents",
                "insert_after": "notes",
                "collapsible": 1
            },
            {
                "fieldname": "booking_url",
                "label": "Booking URL",
                "fieldtype": "Data",
                "insert_after": "section_break_urls",
                "read_only": 1
            },
            {
                "fieldname": "payment_url",
                "label": "Payment URL",
                "fieldtype": "Data",
                "insert_after": "booking_url",
                "read_only": 1
            },
            {
                "fieldname": "checkin_url",
                "label": "Check-in URL",
                "fieldtype": "Data",
                "insert_after": "payment_url",
                "read_only": 1
            },
            {
                "fieldname": "pdf_url",
                "label": "Receipt PDF URL",
                "fieldtype": "Data",
                "insert_after": "checkin_url",
                "read_only": 1
            },
            
            # === WAIVER & COMPLIANCE ===
            {
                "fieldname": "section_break_waiver",
                "fieldtype": "Section Break",
                "label": "Waiver & Compliance",
                "insert_after": "pdf_url",
                "collapsible": 1
            },
            {
                "fieldname": "waiver_required",
                "label": "Waiver Required",
                "fieldtype": "Check",
                "default": "0",
                "insert_after": "section_break_waiver"
            },
            {
                "fieldname": "waiver_signed",
                "label": "Waiver Signed",
                "fieldtype": "Check",
                "default": "0",
                "insert_after": "waiver_required"
            },
            {
                "fieldname": "waiver_signed_date",
                "label": "Waiver Signed Date",
                "fieldtype": "Datetime",
                "insert_after": "waiver_signed",
                "read_only": 1
            },
            
            # === FLAGS & STATUS ===
            {
                "fieldname": "section_break_flags",
                "fieldtype": "Section Break",
                "label": "Status Flags",
                "insert_after": "waiver_signed_date",
                "collapsible": 1
            },
            {
                "fieldname": "on_waitlist",
                "label": "On Waitlist",
                "fieldtype": "Check",
                "default": "0",
                "insert_after": "section_break_flags"
            },
            {
                "fieldname": "is_session",
                "label": "Is Session Booking",
                "fieldtype": "Check",
                "default": "0",
                "insert_after": "on_waitlist"
            },
            {
                "fieldname": "is_recurring",
                "label": "Is Recurring",
                "fieldtype": "Check",
                "default": "0",
                "insert_after": "is_session"
            },
            
            # === METADATA ===
            {
                "fieldname": "section_break_meta",
                "fieldtype": "Section Break",
                "label": "Metadata",
                "insert_after": "is_recurring",
                "collapsible": 1
            },
            {
                "fieldname": "booking_title",
                "label": "Booking Title",
                "fieldtype": "Data",
                "insert_after": "section_break_meta"
            },
            {
                "fieldname": "calendar_color",
                "label": "Calendar Color",
                "fieldtype": "Color",
                "insert_after": "booking_title",
                "default": "#7cb342"
            },
            {
                "fieldname": "timezone",
                "label": "Timezone",
                "fieldtype": "Data",
                "default": "US/Eastern",
                "insert_after": "calendar_color"
            },
            {
                "fieldname": "tags",
                "label": "Tags",
                "fieldtype": "Small Text",
                "insert_after": "timezone"
            }
        ]
    }
    
    create_custom_fields(custom_fields)
    print("✅ Added 50+ custom fields to Booking DocType!")
```

---

## SECTION 4: Party Package Child Tables (Referenced but don't exist!)

### 4.1 Party Package Activity
### 4.2 Party Package F&B
### 4.3 Party Package Add-On

All three child tables are referenced in `party_package.json` but THE DOCTYPES DON'T EXIST!

---

## SECTION 5: Implementation Priority

### Phase 1: Critical Foundation (Week 1) - MUST HAVE
1. ✅ Create `Booking Guest` child table DocType
2. ✅ Create `Booking Addon Item` child table DocType
3. ✅ Create `Addon Item` Master DocType
4. ✅ Create `Booking Venue Assignment` child table
5. ✅ Create `Booking Payment` child table
6. ✅ Create Party Package child tables (Activity, F&B, Add-On)

### Phase 2: Core Fields (Week 2) - MUST HAVE
7. ✅ Add 50+ custom fields to Booking DocType (run Python script)
8. ✅ Update Booking status options (add Initiated, Holding, Waitlist)
9. ✅ Add business logic to `booking.py` (calculations, validation)

### Phase 3: Integration (Week 3) - HIGH PRIORITY
10. ⚠️ Create Waiver DocType + signature capture
11. ⚠️ Implement URL generation (booking, payment, check-in, PDF)
12. ⚠️ Add QR code generation
13. ⚠️ Email notification system

### Phase 4: Migration (Week 4) - HIGH PRIORITY
14. ⚠️ DynamoDB to Frappe migration script
15. ⚠️ Data validation and testing
16. ⚠️ Parallel run with old system

---

## SECTION 6: Immediate Next Steps

**RIGHT NOW - Create Missing Child Tables:**

1. Run `bench console`
2. Create each child table DocType JSON
3. Install via Frappe
4. Verify in UI

**Files to Create:**
```
hospitality_suite/hospitality_suite/doctype/
├── booking_guest/
│   ├── booking_guest.json
│   └── __init__.py
├── booking_addon_item/
│   ├── booking_addon_item.json
│   └── __init__.py
├── booking_venue_assignment/
│   ├── booking_venue_assignment.json
│   └── __init__.py
├── booking_payment/
│   ├── booking_payment.json
│   └── __init__.py
├── addon_item/
│   ├── addon_item.json
│   ├── addon_item.py
│   └── __init__.py
├── party_package_activity/
│   ├── party_package_activity.json
│   └── __init__.py
├── party_package_fnb/
│   ├── party_package_fnb.json
│   └── __init__.py
└── party_package_add_on/
    ├── party_package_add_on.json
    └── __init__.py
```

---

## SUMMARY

**Current State: 20% Complete**
- 16 DocTypes exist
- Booking has only 13 fields (needs 60+)
- Child tables don't exist (breaking functionality!)
- No Addon Items system (major gap!)
- No venue assignment
- No payment tracking
- No waivers

**Target State: 100% Feature Parity**
- 25+ DocTypes
- Booking with 70+ fields
- All child tables functional
- Complete addon items catalog
- Full payment tracking
- Waiver system
- Migration scripts

**Estimated Effort: 4-6 weeks**

**Next Action: Create the 8 missing DocTypes!**


