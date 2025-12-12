# Frappe Implementation Guide - BookingZone Migration

## Quick Start: Adding Custom Fields to Existing DocTypes

### Step 1: Add Custom Fields to Booking DocType

```python
# Run this in Frappe console or create a fixture

from frappe.custom.doctype.custom_field.custom_field import create_custom_fields

def add_booking_custom_fields():
    custom_fields = {
        "Booking": [
            # Business & Service Identification
            {
                "fieldname": "business_id",
                "label": "Business ID",
                "fieldtype": "Data",
                "insert_after": "booking_number"
            },
            {
                "fieldname": "service_id",
                "label": "Service ID",
                "fieldtype": "Select",
                "options": "\nBOWLING\nGOLF\nARCADE\nFOOD\nLASER_TAG\nMINI_GOLF",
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
                "label": "Service Item Type",
                "fieldtype": "Select",
                "options": "\nBUY_NOW\nPARTY_EVENTS\nMEMBERSHIP",
                "insert_after": "service_config_id"
            },
            {
                "fieldname": "item_entity_type",
                "label": "Item Entity Type",
                "fieldtype": "Select",
                "options": "\nSERVICE_ITEMS\nGIFT_CARDS\nMERCHANDISE",
                "insert_after": "service_item_type"
            },
            
            # Timing Fields
            {
                "fieldname": "booking_start",
                "label": "Booking Start (Timestamp)",
                "fieldtype": "Datetime",
                "insert_after": "booking_time",
                "description": "Unix timestamp for exact start time"
            },
            {
                "fieldname": "booking_end",
                "label": "Booking End (Timestamp)",
                "fieldtype": "Datetime",
                "insert_after": "booking_start",
                "description": "Unix timestamp for exact end time"
            },
            {
                "fieldname": "buffer_time",
                "label": "Buffer Time (minutes)",
                "fieldtype": "Int",
                "default": 10,
                "insert_after": "booking_end"
            },
            {
                "fieldname": "hold_expiry",
                "label": "Hold Expiry Time",
                "fieldtype": "Datetime",
                "insert_after": "buffer_time",
                "description": "When unpaid booking expires"
            },
            
            # Guest Capacity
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
            
            # Package/Plan Information
            {
                "fieldname": "plan_name",
                "label": "Plan/Package Name",
                "fieldtype": "Data",
                "insert_after": "service_item"
            },
            {
                "fieldname": "plan_type",
                "label": "Plan Type",
                "fieldtype": "Data",
                "insert_after": "plan_name"
            },
            {
                "fieldname": "plan_image_url",
                "label": "Plan Image URL",
                "fieldtype": "Data",
                "insert_after": "plan_type"
            },
            
            # Service Categorization
            {
                "fieldname": "service_category",
                "label": "Service Category",
                "fieldtype": "Data",
                "insert_after": "service_item"
            },
            {
                "fieldname": "tag_name",
                "label": "Tag Name",
                "fieldtype": "Data",
                "insert_after": "service_category"
            },
            
            # Booking Source
            {
                "fieldname": "provider",
                "label": "Provider",
                "fieldtype": "Select",
                "options": "\nAPP\nWEB\nKIOSK\nADMIN\nAPI\nWALK_IN",
                "default": "WEB",
                "insert_after": "booking_number"
            },
            {
                "fieldname": "request_id",
                "label": "Request ID",
                "fieldtype": "Data",
                "insert_after": "provider"
            },
            
            # Slot & Venue
            {
                "fieldname": "slot_number",
                "label": "Slot Number",
                "fieldtype": "Data",
                "insert_after": "booking_time"
            },
            {
                "fieldname": "venue_type",
                "label": "Venue Type",
                "fieldtype": "Select",
                "options": "\nLANE\nBAY\nROOM\nTABLE\nCOURT\nARENA",
                "insert_after": "outlet"
            },
            {
                "fieldname": "venue_service_count",
                "label": "Venue Service Count",
                "fieldtype": "Int",
                "default": 1,
                "insert_after": "venue_type"
            },
            {
                "fieldname": "resource_ids",
                "label": "Resource IDs",
                "fieldtype": "Small Text",
                "insert_after": "venue_service_count",
                "description": "Comma-separated resource IDs"
            },
            
            # Financial Fields
            {
                "fieldname": "subtotal",
                "label": "Subtotal (Before Tax)",
                "fieldtype": "Currency",
                "insert_after": "total_amount"
            },
            {
                "fieldname": "tax_amount",
                "label": "Tax Amount",
                "fieldtype": "Currency",
                "insert_after": "subtotal"
            },
            {
                "fieldname": "tax_percentage",
                "label": "Tax Percentage",
                "fieldtype": "Percent",
                "insert_after": "tax_amount"
            },
            
            # Payment Details
            {
                "fieldname": "payment_method",
                "label": "Payment Method",
                "fieldtype": "Select",
                "options": "\nCARD\nCASH\nGIFT_CARD\nCHECK\nMOBILE_WALLET\nBANK_TRANSFER",
                "insert_after": "payment_status"
            },
            {
                "fieldname": "transaction_id",
                "label": "Transaction ID",
                "fieldtype": "Data",
                "insert_after": "payment_method"
            },
            {
                "fieldname": "customer_trans_id",
                "label": "Customer Transaction ID",
                "fieldtype": "Data",
                "insert_after": "transaction_id"
            },
            {
                "fieldname": "payment_source",
                "label": "Payment Source",
                "fieldtype": "Select",
                "options": "\nSTRIPE\nSQUARE\nPAYPAL\nAUTHORIZE_NET\nBRAINTREE\nMANUAL",
                "insert_after": "payment_method"
            },
            {
                "fieldname": "split_payment",
                "label": "Split Payment",
                "fieldtype": "Check",
                "insert_after": "payment_source"
            },
            {
                "fieldname": "transaction_balance",
                "label": "Transaction Balance",
                "fieldtype": "Currency",
                "insert_after": "total_amount"
            },
            {
                "fieldname": "paid_amount",
                "label": "Paid Amount",
                "fieldtype": "Currency",
                "insert_after": "transaction_balance"
            },
            
            # URLs & QR Codes
            {
                "fieldname": "booking_url",
                "label": "Booking URL",
                "fieldtype": "Data",
                "insert_after": "booking_number",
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
                "label": "PDF Receipt URL",
                "fieldtype": "Data",
                "insert_after": "checkin_url",
                "read_only": 1
            },
            {
                "fieldname": "guest_list_report_url",
                "label": "Guest List Report URL",
                "fieldtype": "Data",
                "insert_after": "pdf_url",
                "read_only": 1
            },
            {
                "fieldname": "bar_code",
                "label": "QR/Bar Code",
                "fieldtype": "Data",
                "insert_after": "booking_number",
                "read_only": 1
            },
            {
                "fieldname": "unique_code",
                "label": "Unique Short Code",
                "fieldtype": "Data",
                "insert_after": "bar_code",
                "read_only": 1,
                "description": "Customer-facing 8-digit code"
            },
            
            # Flags & Status
            {
                "fieldname": "waiver_status",
                "label": "Waiver Signed",
                "fieldtype": "Check",
                "insert_after": "status"
            },
            {
                "fieldname": "package_status",
                "label": "Is Party Package",
                "fieldtype": "Check",
                "insert_after": "waiver_status"
            },
            {
                "fieldname": "waitlist_status",
                "label": "On Waitlist",
                "fieldtype": "Check",
                "insert_after": "package_status"
            },
            {
                "fieldname": "session_status",
                "label": "Is Session Booking",
                "fieldtype": "Check",
                "insert_after": "waitlist_status"
            },
            {
                "fieldname": "admin_auto_assign_status",
                "label": "Auto-Assign Venues",
                "fieldtype": "Check",
                "default": 1,
                "insert_after": "session_status"
            },
            
            # Metadata
            {
                "fieldname": "booking_title",
                "label": "Booking Title",
                "fieldtype": "Data",
                "insert_after": "customer"
            },
            {
                "fieldname": "description_text",
                "label": "Description",
                "fieldtype": "Text",
                "insert_after": "booking_title"
            },
            {
                "fieldname": "background_color",
                "label": "Calendar Color",
                "fieldtype": "Color",
                "insert_after": "status"
            },
            {
                "fieldname": "region_timezone",
                "label": "Timezone",
                "fieldtype": "Data",
                "default": "US/Eastern",
                "insert_after": "outlet"
            },
            {
                "fieldname": "per_game_duration",
                "label": "Duration Per Game (minutes)",
                "fieldtype": "Int",
                "insert_after": "booking_end"
            },
            
            # Email Notification Triggers
            {
                "fieldname": "bef_add_email",
                "label": "Before Add to Cart Email Sent",
                "fieldtype": "Check",
                "insert_after": "notes",
                "read_only": 1
            },
            {
                "fieldname": "aft_add_email",
                "label": "After Add to Cart Email Sent",
                "fieldtype": "Check",
                "insert_after": "bef_add_email",
                "read_only": 1
            },
            {
                "fieldname": "aft_book_email",
                "label": "After Booking Confirmation Email Sent",
                "fieldtype": "Check",
                "insert_after": "aft_add_email",
                "read_only": 1
            },
            {
                "fieldname": "post_book1_email",
                "label": "Post-Booking Email 1 Sent",
                "fieldtype": "Check",
                "insert_after": "aft_book_email",
                "read_only": 1
            },
            {
                "fieldname": "post_book2_email",
                "label": "Post-Booking Email 2 Sent",
                "fieldtype": "Check",
                "insert_after": "post_book1_email",
                "read_only": 1
            },
            {
                "fieldname": "post_book3_email",
                "label": "Post-Booking Email 3 Sent",
                "fieldtype": "Check",
                "insert_after": "post_book2_email",
                "read_only": 1
            },
        ]
    }
    
    create_custom_fields(custom_fields)
    print("✅ Added all custom fields to Booking DocType!")

# Run in bench console:
# bench console
# >>> from hospitality_suite.setup import add_booking_custom_fields
# >>> add_booking_custom_fields()
```

---

## Step 2: Create New Child Table - Booking Venue Assignment

```json
// Create new DocType: Booking Venue Assignment
// File: hospitality_suite/doctype/booking_venue_assignment/booking_venue_assignment.json

{
 "actions": [],
 "creation": "2025-01-30 10:00:00",
 "doctype": "DocType",
 "editable_grid": 1,
 "engine": "InnoDB",
 "field_order": [
  "venue_name",
  "venue_id",
  "venue_type",
  "assignment_type",
  "column_break_5",
  "start_time",
  "end_time",
  "duration",
  "section_break_9",
  "auto_assigned",
  "index",
  "description"
 ],
 "fields": [
  {
   "fieldname": "venue_name",
   "fieldtype": "Data",
   "in_list_view": 1,
   "label": "Venue Name",
   "reqd": 1
  },
  {
   "fieldname": "venue_id",
   "fieldtype": "Data",
   "in_list_view": 1,
   "label": "Venue ID",
   "reqd": 1
  },
  {
   "fieldname": "venue_type",
   "fieldtype": "Select",
   "in_list_view": 1,
   "label": "Venue Type",
   "options": "LANE\nBAY\nROOM\nTABLE\nCOURT\nARENA\nFIELD",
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
   "fieldname": "column_break_5",
   "fieldtype": "Column Break"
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
   "fieldname": "duration",
   "fieldtype": "Int",
   "label": "Duration (minutes)"
  },
  {
   "fieldname": "section_break_9",
   "fieldtype": "Section Break"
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
  },
  {
   "fieldname": "description",
   "fieldtype": "Small Text",
   "label": "Description"
  }
 ],
 "istable": 1,
 "modified": "2025-01-30 10:00:00",
 "modified_by": "Administrator",
 "module": "Hospitality Suite",
 "name": "Booking Venue Assignment",
 "owner": "Administrator",
 "permissions": [],
 "quick_entry": 1,
 "sort_field": "modified",
 "sort_order": "DESC",
 "states": [],
 "track_changes": 1
}
```

---

## Step 3: Create Addon Item Master DocType

```json
// File: hospitality_suite/doctype/addon_item/addon_item.json

{
 "actions": [],
 "allow_rename": 1,
 "creation": "2025-01-30 11:00:00",
 "doctype": "DocType",
 "editable_grid": 1,
 "engine": "InnoDB",
 "field_order": [
  "item_name",
  "item_id",
  "category",
  "column_break_4",
  "base_price",
  "time_frame",
  "active",
  "section_break_8",
  "stock",
  "available",
  "enable_for_all_plan",
  "section_break_12",
  "image_url",
  "video_url",
  "description",
  "section_break_16",
  "tax_flat",
  "tax_percentage",
  "column_break_19",
  "priority",
  "tags",
  "item_deal_tags",
  "section_break_23",
  "outlet"
 ],
 "fields": [
  {
   "fieldname": "item_name",
   "fieldtype": "Data",
   "label": "Item Name",
   "reqd": 1
  },
  {
   "fieldname": "item_id",
   "fieldtype": "Data",
   "label": "Item ID",
   "reqd": 1,
   "unique": 1
  },
  {
   "fieldname": "category",
   "fieldtype": "Data",
   "label": "Category"
  },
  {
   "fieldname": "column_break_4",
   "fieldtype": "Column Break"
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
   "options": "PER_HOUR\nPER_GAME\nONE_TIME\nPER_PERSON\nPER_DAY",
   "default": "ONE_TIME",
   "reqd": 1
  },
  {
   "fieldname": "active",
   "fieldtype": "Check",
   "label": "Active",
   "default": 1
  },
  {
   "fieldname": "section_break_8",
   "fieldtype": "Section Break",
   "label": "Inventory"
  },
  {
   "fieldname": "stock",
   "fieldtype": "Int",
   "label": "Total Stock",
   "default": 0
  },
  {
   "fieldname": "available",
   "fieldtype": "Int",
   "label": "Available Quantity",
   "default": 0
  },
  {
   "fieldname": "enable_for_all_plan",
   "fieldtype": "Check",
   "label": "Available for All Packages",
   "default": 1
  },
  {
   "fieldname": "section_break_12",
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
   "fieldname": "section_break_16",
   "fieldtype": "Section Break",
   "label": "Tax & Pricing"
  },
  {
   "fieldname": "tax_flat",
   "fieldtype": "Currency",
   "label": "Flat Tax Amount"
  },
  {
   "fieldname": "tax_percentage",
   "fieldtype": "Percent",
   "label": "Tax Percentage"
  },
  {
   "fieldname": "column_break_19",
   "fieldtype": "Column Break"
  },
  {
   "fieldname": "priority",
   "fieldtype": "Int",
   "label": "Display Priority",
   "default": 1
  },
  {
   "fieldname": "tags",
   "fieldtype": "Small Text",
   "label": "Tags (comma-separated)"
  },
  {
   "fieldname": "item_deal_tags",
   "fieldtype": "Small Text",
   "label": "Deal Tags (comma-separated)"
  },
  {
   "fieldname": "section_break_23",
   "fieldtype": "Section Break",
   "label": "Location"
  },
  {
   "fieldname": "outlet",
   "fieldtype": "Link",
   "label": "Outlet",
   "options": "Outlet"
  }
 ],
 "index_web_pages_for_search": 1,
 "links": [],
 "modified": "2025-01-30 11:00:00",
 "modified_by": "Administrator",
 "module": "Hospitality Suite",
 "name": "Addon Item",
 "naming_rule": "By fieldname",
 "autoname": "field:item_id",
 "owner": "Administrator",
 "permissions": [
  {
   "create": 1,
   "delete": 1,
   "email": 1,
   "export": 1,
   "print": 1,
   "read": 1,
   "report": 1,
   "role": "System Manager",
   "share": 1,
   "write": 1
  }
 ],
 "sort_field": "modified",
 "sort_order": "DESC",
 "states": [],
 "track_changes": 1
}
```

---

## Step 4: Data Migration Script

```python
# File: hospitality_suite/migrations/migrate_bookingzone_data.py

import frappe
import boto3
from boto3.dynamodb.conditions import Key, Attr
import json
from datetime import datetime
from nanoid import generate

class BookingZoneMigrator:
    def __init__(self):
        self.dynamodb = boto3.resource('dynamodb',
            aws_access_key_id='YOUR_KEY',
            aws_secret_access_key='YOUR_SECRET',
            region_name='us-east-1'
        )
        self.table = self.dynamodb.Table('bookingzone-prod')
        
    def migrate_all(self):
        """Main migration orchestration"""
        print("Starting BookingZone → Frappe Migration...")
        
        # Step 1: Migrate Customers
        print("\n[1/5] Migrating Customers...")
        self.migrate_customers()
        
        # Step 2: Migrate Outlets
        print("\n[2/5] Migrating Outlets...")
        self.migrate_outlets()
        
        # Step 3: Migrate Addon Items
        print("\n[3/5] Migrating Addon Items...")
        self.migrate_addon_items()
        
        # Step 4: Migrate Party Packages
        print("\n[4/5] Migrating Party Packages...")
        self.migrate_party_packages()
        
        # Step 5: Migrate Bookings (most complex)
        print("\n[5/5] Migrating Bookings...")
        self.migrate_bookings()
        
        print("\n✅ Migration Complete!")
        
    def migrate_customers(self):
        """Migrate customer records"""
        response = self.table.query(
            IndexName='GSI1PK-GSI1SK-index',
            KeyConditionExpression=Key('GSI1PK').begins_with('CUS#')
        )
        
        customers = response.get('Items', [])
        print(f"Found {len(customers)} customers to migrate")
        
        for cust in customers:
            try:
                # Check if customer already exists
                email = cust.get('email', {}).get('S', '')
                existing = frappe.db.exists('Customer', {'email_id': email})
                
                if existing:
                    print(f"  ⏭️  Customer {email} already exists, skipping")
                    continue
                
                # Create new customer
                customer_doc = frappe.get_doc({
                    'doctype': 'Customer',
                    'customer_name': cust.get('name', {}).get('S', 'Unknown'),
                    'email_id': email,
                    'mobile_no': cust.get('phone', {}).get('S', ''),
                    'customer_type': 'Individual',
                    # Custom fields
                    'date_of_birth': self.parse_dob(cust.get('dob')),
                    'emergency_contact': cust.get('emergencyContact', {}).get('S', ''),
                    'emergency_phone': cust.get('emergencyPhone', {}).get('S', ''),
                    'profile_image_url': cust.get('profileImage', {}).get('S', ''),
                    'loyalty_points': int(cust.get('loyaltyPoints', {}).get('N', 0)),
                    'membership_level': cust.get('membershipLevel', {}).get('S', ''),
                    'total_bookings': int(cust.get('totalBookings', {}).get('N', 0)),
                    'total_spend': float(cust.get('totalSpend', {}).get('N', 0)),
                    'marketing_opt_in': cust.get('marketingOptIn', {}).get('BOOL', False),
                    'sms_opt_in': cust.get('smsOptIn', {}).get('BOOL', False),
                })
                customer_doc.insert(ignore_permissions=True)
                print(f"  ✅ Migrated customer: {email}")
                
            except Exception as e:
                print(f"  ❌ Error migrating customer {email}: {str(e)}")
                
        frappe.db.commit()
        
    def migrate_addon_items(self):
        """Migrate addon items"""
        response = self.table.query(
            KeyConditionExpression=Key('pk').begins_with('ADDON#')
        )
        
        items = response.get('Items', [])
        print(f"Found {len(items)} addon items to migrate")
        
        for item in items:
            try:
                item_id = item.get('itemId', {}).get('S', '')
                existing = frappe.db.exists('Addon Item', item_id)
                
                if existing:
                    print(f"  ⏭️  Addon item {item_id} already exists, skipping")
                    continue
                
                addon_doc = frappe.get_doc({
                    'doctype': 'Addon Item',
                    'item_id': item_id,
                    'item_name': item.get('itemName', {}).get('S', ''),
                    'base_price': float(item.get('basePrice', {}).get('N', 0)),
                    'tax_flat': float(item.get('taxFlat', {}).get('N', 0)),
                    'tax_percentage': float(item.get('taxPer', {}).get('N', 0)),
                    'stock': int(item.get('stock', {}).get('N', 0)),
                    'available': int(item.get('available', {}).get('N', 0)),
                    'image_url': item.get('imageUrl', {}).get('S', ''),
                    'description': item.get('description', {}).get('S', ''),
                    'time_frame': item.get('timeFrame', {}).get('S', 'ONE_TIME'),
                    'active': item.get('enable', {}).get('BOOL', True),
                    'enable_for_all_plan': item.get('enableForAllPlan', {}).get('BOOL', True),
                    'priority': int(item.get('priority', {}).get('N', 1)),
                    'tags': self.parse_tags(item.get('tags')),
                })
                addon_doc.insert(ignore_permissions=True)
                print(f"  ✅ Migrated addon item: {item_id}")
                
            except Exception as e:
                print(f"  ❌ Error migrating addon item: {str(e)}")
                
        frappe.db.commit()
        
    def migrate_bookings(self):
        """Migrate booking records (most complex)"""
        response = self.table.query(
            KeyConditionExpression=Key('pk').begins_with('BKN#')
        )
        
        bookings = response.get('Items', [])
        print(f"Found {len(bookings)} bookings to migrate")
        
        for bkg in bookings:
            try:
                booking_id = bkg.get('bookingId', {}).get('S', '')
                
                # Check if already migrated
                existing = frappe.db.exists('Booking', {'booking_number': booking_id})
                if existing:
                    print(f"  ⏭️  Booking {booking_id} already exists, skipping")
                    continue
                
                # Map customer
                customer_email = self.get_customer_email(bkg)
                customer = frappe.db.get_value('Customer', {'email_id': customer_email}, 'name')
                if not customer:
                    print(f"  ⚠️  Customer not found for booking {booking_id}, skipping")
                    continue
                
                # Map outlet
                outlet_id = bkg.get('outletId', {}).get('S', '')
                outlet = frappe.db.get_value('Outlet', {'outlet_code': outlet_id}, 'name')
                if not outlet:
                    print(f"  ⚠️  Outlet not found for booking {booking_id}, skipping")
                    continue
                
                # Create booking
                booking_doc = frappe.get_doc({
                    'doctype': 'Booking',
                    'customer': customer,
                    'outlet': outlet,
                    'booking_date': self.parse_date(bkg.get('date')),
                    'booking_time': self.parse_time(bkg.get('start')),
                    'status': self.map_status(bkg.get('status', {}).get('S', 'pending')),
                    'total_amount': float(bkg.get('total', {}).get('N', 0)),
                    'payment_status': self.map_payment_status(bkg),
                    'booking_number': booking_id,
                    
                    # Custom fields
                    'business_id': bkg.get('businessId', {}).get('S', ''),
                    'service_id': bkg.get('serviceId', {}).get('S', ''),
                    'service_config_id': bkg.get('serviceConfigId', {}).get('S', ''),
                    'service_item_type': bkg.get('serviceItemType', {}).get('S', ''),
                    'item_entity_type': bkg.get('itemEntityType', {}).get('S', ''),
                    'booking_start': self.parse_timestamp(bkg.get('start')),
                    'booking_end': self.parse_timestamp(bkg.get('end')),
                    'buffer_time': int(bkg.get('buffer', {}).get('N', 10)),
                    'hold_expiry': self.parse_timestamp(bkg.get('expiry')),
                    'total_guests': int(bkg.get('totalGuests', {}).get('N', 0)),
                    'max_guests': int(bkg.get('maxGuest', {}).get('N', 0)),
                    'plan_name': bkg.get('planName', {}).get('S', ''),
                    'plan_type': bkg.get('planType', {}).get('S', ''),
                    'plan_image_url': bkg.get('planImageUrl', {}).get('S', ''),
                    'service_category': bkg.get('serviceCategory', {}).get('S', ''),
                    'tag_name': bkg.get('tagName', {}).get('S', ''),
                    'provider': bkg.get('provider', {}).get('S', 'WEB'),
                    'request_id': bkg.get('requestId', {}).get('S', ''),
                    'slot_number': bkg.get('slot', {}).get('S', ''),
                    'venue_type': bkg.get('venueType', {}).get('S', ''),
                    'venue_service_count': int(bkg.get('venueServiceCount', {}).get('N', 1)),
                    'resource_ids': self.parse_resource_ids(bkg.get('resourceIds')),
                    'subtotal': float(bkg.get('subtotal', {}).get('N', 0)),
                    'tax_amount': float(bkg.get('tax', {}).get('N', 0)),
                    'tax_percentage': float(bkg.get('taxPer', {}).get('N', 0)),
                    'payment_method': self.get_payment_method(bkg),
                    'transaction_id': self.get_transaction_id(bkg),
                    'customer_trans_id': self.get_customer_trans_id(bkg),
                    'payment_source': self.get_payment_source(bkg),
                    'split_payment': self.get_split_payment(bkg),
                    'transaction_balance': self.get_transaction_balance(bkg),
                    'paid_amount': self.get_paid_amount(bkg),
                    'booking_url': bkg.get('bookingUrl', {}).get('S', ''),
                    'payment_url': bkg.get('paymentUrl', {}).get('S', ''),
                    'checkin_url': bkg.get('checkInUrl', {}).get('S', ''),
                    'pdf_url': bkg.get('pdfUrl', {}).get('S', ''),
                    'guest_list_report_url': bkg.get('guestListReportUrl', {}).get('S', ''),
                    'bar_code': bkg.get('barCode', {}).get('S', ''),
                    'unique_code': bkg.get('uniqueCode', {}).get('S', ''),
                    'waiver_status': bkg.get('waiverStatus', {}).get('BOOL', False),
                    'package_status': bkg.get('packageStatus', {}).get('BOOL', False),
                    'waitlist_status': bkg.get('waitlistStatus', {}).get('BOOL', False),
                    'session_status': bkg.get('sessionStatus', {}).get('BOOL', False),
                    'admin_auto_assign_status': bkg.get('adminAutoAssignStatus', {}).get('BOOL', True),
                    'booking_title': bkg.get('title', {}).get('S', ''),
                    'description_text': self.parse_description(bkg.get('description')),
                    'background_color': bkg.get('backgroundColor', {}).get('S', '#7cb342'),
                    'region_timezone': bkg.get('region', {}).get('S', 'US/Eastern'),
                    'per_game_duration': int(bkg.get('perGameDuration', {}).get('N', 0)),
                })
                
                # Add guests
                self.add_guests(booking_doc, bkg.get('guests', {}).get('L', []))
                
                # Add addon items
                self.add_addon_items(booking_doc, bkg)
                
                # Add venue assignments
                self.add_venue_assignments(booking_doc, bkg.get('venueList', {}).get('L', []))
                
                booking_doc.insert(ignore_permissions=True)
                print(f"  ✅ Migrated booking: {booking_id}")
                
            except Exception as e:
                print(f"  ❌ Error migrating booking: {str(e)}")
                import traceback
                traceback.print_exc()
                
        frappe.db.commit()
        
    # Helper methods
    def parse_timestamp(self, ts):
        if not ts:
            return None
        timestamp = int(ts.get('N', 0))
        if timestamp == 0:
            return None
        return datetime.fromtimestamp(timestamp / 1000)
    
    def parse_date(self, ts):
        dt = self.parse_timestamp(ts)
        return dt.date() if dt else None
    
    def parse_time(self, ts):
        dt = self.parse_timestamp(ts)
        return dt.time() if dt else None
    
    def map_status(self, status):
        status_map = {
            'successful': 'Completed',
            'failed': 'Cancelled',
            'cancelled': 'Cancelled',
            'pending': 'Pending',
            'wait': 'Pending',  # Waitlist → Pending for now
            'holding': 'Pending',
            'reservation': 'Confirmed',
            'initiated': 'Pending',
            'checkin': 'Checked In',
            'partial': 'Confirmed',
        }
        return status_map.get(status, 'Pending')
    
    def add_guests(self, booking_doc, guests_list):
        for guest in guests_list:
            guest_map = guest.get('M', {})
            booking_doc.append('guests', {
                'customer_type': guest_map.get('customerType', {}).get('S', 'Adult'),
                # Add other guest fields
            })
    
    def add_addon_items(self, booking_doc, bkg):
        # Extract addon items from booking data
        # This depends on how addon items are stored in DynamoDB
        pass
    
    def add_venue_assignments(self, booking_doc, venue_list):
        for venue in venue_list:
            venue_map = venue.get('M', {})
            booking_doc.append('venue_assignments', {
                'venue_name': venue_map.get('venue', {}).get('S', ''),
                'venue_id': venue_map.get('id', {}).get('S', ''),
                'venue_type': venue_map.get('venueType', {}).get('S', ''),
                'assignment_type': venue_map.get('booking', {}).get('S', 'Reservation'),
                'description': venue_map.get('description', {}).get('S', ''),
                'index': int(venue_map.get('index', {}).get('N', 1)),
            })

# Run migration
# bench console
# >>> from hospitality_suite.migrations.migrate_bookingzone_data import BookingZoneMigrator
# >>> migrator = BookingZoneMigrator()
# >>> migrator.migrate_all()
```

---

## Step 5: Add Status Values to Booking

```python
# Add these status values to the Booking DocType status field options:

Pending
Confirmed
Initiated
Holding
Waitlist
Checked In
Completed
Cancelled
Partial Payment
```

---

## Deployment Checklist

### Phase 1: Infrastructure (Week 1)
- [ ] Run custom fields script on Booking DocType
- [ ] Create Booking Venue Assignment child table
- [ ] Create Addon Item Master DocType
- [ ] Add new status values
- [ ] Test all new fields via UI

### Phase 2: Migration Setup (Week 2)
- [ ] Configure AWS credentials for DynamoDB access
- [ ] Test migration script with 10 sample records
- [ ] Validate data integrity
- [ ] Create rollback plan

### Phase 3: Full Migration (Week 3)
- [ ] Run customer migration (estimated: 2 hours)
- [ ] Run outlet migration (estimated: 30 minutes)
- [ ] Run addon items migration (estimated: 1 hour)
- [ ] Run bookings migration (estimated: 4-6 hours)
- [ ] Validate all migrated data

### Phase 4: Testing (Week 4)
- [ ] UAT with sample bookings
- [ ] Test all workflows end-to-end
- [ ] Performance testing
- [ ] Fix any issues

### Phase 5: Cutover (Week 5)
- [ ] Final data sync
- [ ] Switch DNS/traffic to new system
- [ ] Monitor for 48 hours
- [ ] Decommission old system

---

**Estimated Total Time:** 4-6 weeks
**Team Required:** 2-3 developers + 1 QA tester
**Risk Level:** Medium (due to data complexity)


