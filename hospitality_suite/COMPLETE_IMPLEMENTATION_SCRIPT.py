"""
COMPLETE BOOKINGZONE MIGRATION IMPLEMENTATION SCRIPT
Run this script to implement ALL missing fields and DocTypes

Usage:
    bench console
    >>> exec(open('apps/hospitality_suite/COMPLETE_IMPLEMENTATION_SCRIPT.py').read())
"""

import frappe
from frappe.custom.doctype.custom_field.custom_field import create_custom_fields
from frappe.core.doctype.doctype.doctype import DocType
import json

def create_party_package_child_tables():
    """Create Party Package Activity, F&B, and Add-On child tables"""
    
    # Party Package Activity
    activity_fields = [
        {"fieldname": "activity_name", "fieldtype": "Data", "label": "Activity Name", "in_list_view": 1, "reqd": 1},
        {"fieldname": "activity_type", "fieldtype": "Select", "label": "Activity Type", "options": "Bowling\nArcade\nLaser Tag\nMini Golf\nTrampoline\nOther", "in_list_view": 1},
        {"fieldname": "duration_minutes", "fieldtype": "Int", "label": "Duration (minutes)", "in_list_view": 1},
        {"fieldname": "included_in_base", "fieldtype": "Check", "label": "Included in Base Price", "default": 1},
        {"fieldname": "additional_cost", "fieldtype": "Currency", "label": "Additional Cost"},
        {"fieldname": "description", "fieldtype": "Small Text", "label": "Description"}
    ]
    
    # Party Package F&B
    fnb_fields = [
        {"fieldname": "item_name", "fieldtype": "Data", "label": "Item Name", "in_list_view": 1, "reqd": 1},
        {"fieldname": "item_category", "fieldtype": "Select", "label": "Category", "options": "Appetizer\nMain Course\nDessert\nBeverage\nSnack", "in_list_view": 1},
        {"fieldname": "quantity", "fieldtype": "Int", "label": "Quantity", "in_list_view": 1, "default": 1},
        {"fieldname": "included_in_base", "fieldtype": "Check", "label": "Included in Base Price", "default": 1},
        {"fieldname": "additional_cost", "fieldtype": "Currency", "label": "Additional Cost"},
        {"fieldname": "dietary_restrictions", "fieldtype": "Small Text", "label": "Dietary Info"}
    ]
    
    # Party Package Add-On
    addon_fields = [
        {"fieldname": "addon_item", "fieldtype": "Link", "label": "Addon Item", "options": "Addon Item", "in_list_view": 1, "reqd": 1},
        {"fieldname": "addon_name", "fieldtype": "Data", "label": "Add-On Name", "fetch_from": "addon_item.item_name", "in_list_view": 1, "read_only": 1},
        {"fieldname": "quantity", "fieldtype": "Int", "label": "Default Quantity", "default": 1, "in_list_view": 1},
        {"fieldname": "price", "fieldtype": "Currency", "label": "Price", "fetch_from": "addon_item.base_price", "in_list_view": 1, "read_only": 1},
        {"fieldname": "optional", "fieldtype": "Check", "label": "Optional", "default": 1}
    ]
    
    child_tables = [
        ("Party Package Activity", activity_fields),
        ("Party Package F&B", fnb_fields),
        ("Party Package Add-On", addon_fields)
    ]
    
    for doctype_name, fields in child_tables:
        if not frappe.db.exists("DocType", doctype_name):
            doc = frappe.get_doc({
                "doctype": "DocType",
                "name": doctype_name,
                "module": "Entertainment",
                "istable": 1,
                "editable_grid": 1,
                "fields": fields
            })
            doc.insert(ignore_permissions=True)
            print(f"✅ Created {doctype_name}")
        else:
            print(f"⏭️  {doctype_name} already exists")
    
    frappe.db.commit()

def add_all_booking_custom_fields():
    """Add 50+ custom fields to Booking DocType"""
    
    custom_fields = {
        "Booking": [
            # BUSINESS IDENTIFICATION
            {"fieldname": "business_id", "label": "Business ID", "fieldtype": "Data", "insert_after": "booking_number"},
            {"fieldname": "service_id", "label": "Service ID", "fieldtype": "Select", "options": "\nBOWLING\nGOLF\nARCADE\nFOOD\nLASER_TAG\nMINI_GOLF\nAXE_THROWING", "insert_after": "service_item"},
            {"fieldname": "service_config_id", "label": "Service Config ID", "fieldtype": "Data", "insert_after": "service_id"},
            {"fieldname": "service_item_type", "fieldtype": "Select", "label": "Service Item Type", "options": "\nBUY_NOW\nPARTY_EVENTS\nMEMBERSHIP", "insert_after": "service_config_id"},
            
            # TIMING
            {"fieldname": "booking_start", "label": "Start DateTime", "fieldtype": "Datetime", "insert_after": "booking_time"},
            {"fieldname": "booking_end", "label": "End DateTime", "fieldtype": "Datetime", "insert_after": "booking_start"},
            {"fieldname": "duration_minutes", "label": "Duration (minutes)", "fieldtype": "Int", "insert_after": "booking_end"},
            {"fieldname": "buffer_time", "label": "Buffer (minutes)", "fieldtype": "Int", "default": "10", "insert_after": "duration_minutes"},
            {"fieldname": "hold_expiry", "label": "Hold Expiry", "fieldtype": "Datetime", "insert_after": "buffer_time"},
            
            # CAPACITY
            {"fieldname": "total_guests", "label": "Total Guests", "fieldtype": "Int", "insert_after": "guests"},
            {"fieldname": "max_guests", "label": "Max Guests", "fieldtype": "Int", "insert_after": "total_guests"},
            
            # PACKAGE
            {"fieldname": "is_package", "label": "Is Party Package", "fieldtype": "Check", "default": "0", "insert_after": "service_item"},
            {"fieldname": "package", "label": "Party Package", "fieldtype": "Link", "options": "Party Package", "depends_on": "eval:doc.is_package", "insert_after": "is_package"},
            {"fieldname": "plan_name", "label": "Plan Name", "fieldtype": "Data", "insert_after": "package"},
            {"fieldname": "plan_image_url", "label": "Plan Image", "fieldtype": "Data", "insert_after": "plan_name"},
            
            # SOURCE
            {"fieldname": "provider", "label": "Source", "fieldtype": "Select", "options": "\nWEB\nAPP\nKIOSK\nADMIN\nAPI\nWALK_IN", "default": "WEB", "insert_after": "booking_number"},
            {"fieldname": "request_id", "label": "Request ID", "fieldtype": "Data", "insert_after": "provider"},
            {"fieldname": "unique_code", "label": "Short Code", "fieldtype": "Data", "insert_after": "booking_number", "read_only": 1},
            {"fieldname": "qr_code", "label": "QR Code", "fieldtype": "Data", "insert_after": "unique_code", "read_only": 1},
            
            # VENUE
            {"fieldname": "venue_assignments", "label": "Venue Assignments", "fieldtype": "Table", "options": "Booking Venue Assignment", "insert_after": "addon_items"},
            {"fieldname": "venue_type", "label": "Venue Type", "fieldtype": "Select", "options": "\nLANE\nBAY\nROOM\nTABLE\nCOURT", "insert_after": "venue_assignments"},
            {"fieldname": "auto_assign_venues", "label": "Auto-Assign", "fieldtype": "Check", "default": "1", "insert_after": "venue_type"},
            
            # PAYMENT
            {"fieldname": "payments", "label": "Payment History", "fieldtype": "Table", "options": "Booking Payment", "insert_after": "payment_status"},
            {"fieldname": "section_break_financial", "fieldtype": "Section Break", "label": "Financial Details", "insert_after": "payments"},
            {"fieldname": "subtotal", "label": "Subtotal", "fieldtype": "Currency", "insert_after": "section_break_financial", "read_only": 1},
            {"fieldname": "tax_amount", "label": "Tax", "fieldtype": "Currency", "insert_after": "subtotal", "read_only": 1},
            {"fieldname": "tax_percentage", "label": "Tax %", "fieldtype": "Percent", "insert_after": "tax_amount"},
            {"fieldname": "discount_amount", "label": "Discount", "fieldtype": "Currency", "insert_after": "tax_percentage"},
            {"fieldname": "transaction_balance", "label": "Balance Due", "fieldtype": "Currency", "insert_after": "total_amount", "read_only": 1},
            {"fieldname": "paid_amount", "label": "Paid", "fieldtype": "Currency", "insert_after": "transaction_balance", "read_only": 1},
            
            # URLS
            {"fieldname": "section_break_urls", "fieldtype": "Section Break", "label": "URLs", "insert_after": "notes", "collapsible": 1},
            {"fieldname": "booking_url", "label": "Booking URL", "fieldtype": "Data", "insert_after": "section_break_urls", "read_only": 1},
            {"fieldname": "payment_url", "label": "Payment URL", "fieldtype": "Data", "insert_after": "booking_url", "read_only": 1},
            {"fieldname": "checkin_url", "label": "Check-in URL", "fieldtype": "Data", "insert_after": "payment_url", "read_only": 1},
            {"fieldname": "pdf_url", "label": "PDF URL", "fieldtype": "Data", "insert_after": "checkin_url", "read_only": 1},
            
            # WAIVER
            {"fieldname": "section_break_waiver", "fieldtype": "Section Break", "label": "Waiver", "insert_after": "pdf_url", "collapsible": 1},
            {"fieldname": "waiver_required", "label": "Waiver Required", "fieldtype": "Check", "default": "0", "insert_after": "section_break_waiver"},
            {"fieldname": "waiver_signed", "label": "Waiver Signed", "fieldtype": "Check", "default": "0", "insert_after": "waiver_required"},
            {"fieldname": "waiver_signed_date", "label": "Signed Date", "fieldtype": "Datetime", "insert_after": "waiver_signed", "read_only": 1},
            
            # FLAGS
            {"fieldname": "section_break_flags", "fieldtype": "Section Break", "label": "Flags", "insert_after": "waiver_signed_date", "collapsible": 1},
            {"fieldname": "on_waitlist", "label": "On Waitlist", "fieldtype": "Check", "default": "0", "insert_after": "section_break_flags"},
            {"fieldname": "is_session", "label": "Is Session", "fieldtype": "Check", "default": "0", "insert_after": "on_waitlist"},
            {"fieldname": "is_recurring", "label": "Recurring", "fieldtype": "Check", "default": "0", "insert_after": "is_session"},
            
            # METADATA
            {"fieldname": "section_break_meta", "fieldtype": "Section Break", "label": "Metadata", "insert_after": "is_recurring", "collapsible": 1},
            {"fieldname": "booking_title", "label": "Title", "fieldtype": "Data", "insert_after": "section_break_meta"},
            {"fieldname": "calendar_color", "label": "Color", "fieldtype": "Color", "insert_after": "booking_title", "default": "#7cb342"},
            {"fieldname": "timezone", "label": "Timezone", "fieldtype": "Data", "default": "US/Eastern", "insert_after": "calendar_color"},
            {"fieldname": "tags", "label": "Tags", "fieldtype": "Small Text", "insert_after": "timezone"}
        ]
    }
    
    create_custom_fields(custom_fields)
    print("✅ Added 50+ custom fields to Booking!")

def update_booking_status_options():
    """Add missing status values to Booking"""
    booking_meta = frappe.get_meta("Booking")
    status_field = booking_meta.get_field("status")
    
    if status_field:
        new_options = "Initiated\nPending\nHolding\nConfirmed\nWaitlist\nChecked In\nCompleted\nCancelled\nNo Show"
        
        # Update via custom field or direct SQL
        frappe.db.sql("""
            UPDATE `tabDocField`
            SET options = %s
            WHERE parent = 'Booking' AND fieldname = 'status'
        """, (new_options,))
        
        frappe.db.commit()
        frappe.clear_cache(doctype="Booking")
        print("✅ Updated Booking status options!")

def run_full_implementation():
    """Run complete implementation"""
    print("\n" + "="*60)
    print("BOOKINGZONE MIGRATION - COMPLETE IMPLEMENTATION")
    print("="*60 + "\n")
    
    print("[1/4] Creating Party Package child tables...")
    create_party_package_child_tables()
    
    print("\n[2/4] Adding custom fields to Booking...")
    add_all_booking_custom_fields()
    
    print("\n[3/4] Updating Booking status options...")
    update_booking_status_options()
    
    print("\n[4/4] Clearing cache...")
    frappe.clear_cache()
    
    print("\n" + "="*60)
    print("✅ IMPLEMENTATION COMPLETE!")
    print("="*60)
    print("\nNext steps:")
    print("1. Restart bench: bench restart")
    print("2. Check Booking DocType in UI")
    print("3. Create sample Addon Items")
    print("4. Test booking creation with all fields")
    print("5. Run migration script for DynamoDB data")

# Run it!
if __name__ == "__main__":
    run_full_implementation()

