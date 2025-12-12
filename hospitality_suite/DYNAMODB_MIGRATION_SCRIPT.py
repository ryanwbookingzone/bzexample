"""
DYNAMODB TO FRAPPE MIGRATION SCRIPT
Migrates all data from BookingZone DynamoDB to Frappe

Prerequisites:
1. AWS credentials configured
2. All DocTypes created (run COMPLETE_IMPLEMENTATION_SCRIPT.py first)
3. Frappe bench running

Usage:
    python3 DYNAMODB_MIGRATION_SCRIPT.py --dry-run  # Test without writing
    python3 DYNAMODB_MIGRATION_SCRIPT.py --migrate  # Full migration
"""

import boto3
import frappe
from boto3.dynamodb.conditions import Key
import json
from datetime import datetime
import argparse

class BookingZoneMigrator:
    def __init__(self, dry_run=True):
        self.dry_run = dry_run
        self.dynamodb = boto3.resource('dynamodb',
            aws_access_key_id='YOUR_AWS_KEY',
            aws_secret_access_key='YOUR_AWS_SECRET',
            region_name='us-east-1'
        )
        self.table = self.dynamodb.Table('bookingzone-prod-table')
        
        self.stats = {
            "customers": {"total": 0, "migrated": 0, "errors": 0},
            "outlets": {"total": 0, "migrated": 0, "errors": 0},
            "addon_items": {"total": 0, "migrated": 0, "errors": 0},
            "party_packages": {"total": 0, "migrated": 0, "errors": 0},
            "bookings": {"total": 0, "migrated": 0, "errors": 0}
        }
    
    def parse_timestamp(self, ts_field):
        """Convert DynamoDB timestamp to datetime"""
        if not ts_field or 'N' not in ts_field:
            return None
        timestamp_ms = int(ts_field['N'])
        if timestamp_ms == 0:
            return None
        return datetime.fromtimestamp(timestamp_ms / 1000)
    
    def get_string(self, field):
        """Extract string from DynamoDB field"""
        return field.get('S', '') if field else ''
    
    def get_number(self, field):
        """Extract number from DynamoDB field"""
        try:
            return float(field.get('N', 0)) if field else 0
        except:
            return 0
    
    def get_bool(self, field):
        """Extract boolean from DynamoDB field"""
        return field.get('BOOL', False) if field else False
    
    def get_list(self, field):
        """Extract list from DynamoDB field"""
        return field.get('L', []) if field else []
    
    def get_map(self, field):
        """Extract map from DynamoDB field"""
        return field.get('M', {}) if field else {}
    
    def map_status(self, status):
        """Map old status to new status"""
        status_map = {
            'successful': 'Completed',
            'failed': 'Cancelled',
            'cancelled': 'Cancelled',
            'pending': 'Pending',
            'wait': 'Waitlist',
            'holding': 'Holding',
            'reservation': 'Confirmed',
            'initiated': 'Initiated',
            'checkin': 'Checked In',
            'partial': 'Confirmed'
        }
        return status_map.get(status, 'Pending')
    
    # === MIGRATION METHODS ===
    
    def migrate_customers(self):
        """Migrate customer records"""
        print("\n[1/5] Migrating Customers...")
        
        response = self.table.query(
            IndexName='GSI1PK-GSI1SK-index',
            KeyConditionExpression=Key('GSI1PK').begins_with('CUS#')
        )
        
        customers = response.get('Items', [])
        self.stats['customers']['total'] = len(customers)
        
        for cust in customers:
            try:
                customer_details = self.get_map(cust.get('customerDetails'))
                email = self.get_string(customer_details.get('email'))
                
                if not email:
                    continue
                
                if not self.dry_run:
                    # Check if exists
                    if frappe.db.exists('Customer', {'email_id': email}):
                        print(f"  ⏭️  Customer {email} exists")
                        continue
                    
                    # Create customer
                    customer_doc = frappe.get_doc({
                        'doctype': 'Customer',
                        'customer_name': self.get_string(customer_details.get('name')) or 'Guest',
                        'email_id': email,
                        'mobile_no': self.get_string(customer_details.get('phone')),
                        'customer_type': 'Individual'
                    })
                    customer_doc.insert(ignore_permissions=True)
                    self.stats['customers']['migrated'] += 1
                    print(f"  ✅ Migrated: {email}")
                else:
                    print(f"  [DRY RUN] Would migrate: {email}")
                    self.stats['customers']['migrated'] += 1
                    
            except Exception as e:
                self.stats['customers']['errors'] += 1
                print(f"  ❌ Error: {str(e)}")
        
        if not self.dry_run:
            frappe.db.commit()
    
    def migrate_addon_items(self):
        """Migrate addon items"""
        print("\n[2/5] Migrating Addon Items...")
        
        response = self.table.query(
            KeyConditionExpression=Key('pk').begins_with('ADDON#')
        )
        
        items = response.get('Items', [])
        self.stats['addon_items']['total'] = len(items)
        
        for item in items:
            try:
                item_id = self.get_string(item.get('itemId'))
                item_name = self.get_string(item.get('itemName'))
                
                if not item_id or not item_name:
                    continue
                
                if not self.dry_run:
                    if frappe.db.exists('Addon Item', item_id):
                        print(f"  ⏭️  Item {item_id} exists")
                        continue
                    
                    addon_doc = frappe.get_doc({
                        'doctype': 'Addon Item',
                        'item_id': item_id,
                        'item_name': item_name,
                        'base_price': self.get_number(item.get('basePrice')),
                        'tax_percentage': self.get_number(item.get('taxPer')),
                        'tax_flat': self.get_number(item.get('taxFlat')),
                        'track_inventory': True if self.get_number(item.get('stock')) > 0 else False,
                        'stock': int(self.get_number(item.get('stock'))),
                        'available': int(self.get_number(item.get('available'))),
                        'image_url': self.get_string(item.get('imageUrl')),
                        'description': self.get_string(item.get('description')),
                        'time_frame': self.get_string(item.get('timeFrame')) or 'ONE_TIME',
                        'active': self.get_bool(item.get('enable')),
                        'enable_for_all_plans': self.get_bool(item.get('enableForAllPlan')),
                        'priority': int(self.get_number(item.get('priority'))) or 100
                    })
                    addon_doc.insert(ignore_permissions=True)
                    self.stats['addon_items']['migrated'] += 1
                    print(f"  ✅ Migrated: {item_name}")
                else:
                    print(f"  [DRY RUN] Would migrate: {item_name}")
                    self.stats['addon_items']['migrated'] += 1
                    
            except Exception as e:
                self.stats['addon_items']['errors'] += 1
                print(f"  ❌ Error: {str(e)}")
        
        if not self.dry_run:
            frappe.db.commit()
    
    def migrate_bookings(self):
        """Migrate booking records"""
        print("\n[3/5] Migrating Bookings...")
        
        response = self.table.query(
            KeyConditionExpression=Key('pk').begins_with('BKN#')
        )
        
        bookings = response.get('Items', [])
        self.stats['bookings']['total'] = len(bookings)
        
        for bkg in bookings:
            try:
                booking_id = self.get_string(bkg.get('bookingId'))
                
                # Get customer
                customer_details = self.get_map(bkg.get('customerDetails'))
                customer_email = self.get_string(customer_details.get('email'))
                
                if not customer_email:
                    continue
                
                customer = frappe.db.get_value('Customer', {'email_id': customer_email}, 'name')
                if not customer:
                    print(f"  ⚠️  Customer not found for {booking_id}")
                    continue
                
                # Get outlet
                outlet_id = self.get_string(bkg.get('outletId'))
                outlet = frappe.db.get_value('Outlet', {'outlet_code': outlet_id}, 'name')
                if not outlet:
                    print(f"  ⚠️  Outlet not found for {booking_id}")
                    continue
                
                if not self.dry_run:
                    if frappe.db.exists('Booking', {'booking_number': booking_id}):
                        print(f"  ⏭️  Booking {booking_id} exists")
                        continue
                    
                    booking_date = self.parse_timestamp(bkg.get('date'))
                    booking_start = self.parse_timestamp(bkg.get('start'))
                    booking_end = self.parse_timestamp(bkg.get('end'))
                    
                    booking_doc = frappe.get_doc({
                        'doctype': 'Booking',
                        'customer': customer,
                        'outlet': outlet,
                        'booking_date': booking_date.date() if booking_date else None,
                        'booking_time': booking_start.time() if booking_start else None,
                        'booking_start': booking_start,
                        'booking_end': booking_end,
                        'status': self.map_status(self.get_string(bkg.get('status'))),
                        'total_amount': self.get_number(bkg.get('total')),
                        'payment_status': 'Paid' if self.get_number(bkg.get('total')) > 0 else 'Unpaid',
                        'booking_number': booking_id,
                        'unique_code': self.get_string(bkg.get('uniqueCode')),
                        'qr_code': self.get_string(bkg.get('barCode')),
                        'notes': self.get_string(bkg.get('description')),
                        
                        # Custom fields
                        'business_id': self.get_string(bkg.get('businessId')),
                        'service_id': self.get_string(bkg.get('serviceId')),
                        'service_config_id': self.get_string(bkg.get('serviceConfigId')),
                        'service_item_type': self.get_string(bkg.get('serviceItemType')),
                        'total_guests': int(self.get_number(bkg.get('totalGuests'))),
                        'max_guests': int(self.get_number(bkg.get('maxGuest'))),
                        'plan_name': self.get_string(bkg.get('planName')),
                        'plan_image_url': self.get_string(bkg.get('planImageUrl')),
                        'provider': self.get_string(bkg.get('provider')) or 'WEB',
                        'request_id': self.get_string(bkg.get('requestId')),
                        'subtotal': self.get_number(bkg.get('subtotal')),
                        'tax_amount': self.get_number(bkg.get('tax')),
                        'tax_percentage': self.get_number(bkg.get('taxPer')),
                        'waiver_signed': self.get_bool(bkg.get('waiverStatus')),
                        'is_package': self.get_bool(bkg.get('packageStatus')),
                        'on_waitlist': self.get_bool(bkg.get('waitlistStatus')),
                        'timezone': self.get_string(bkg.get('region')) or 'US/Eastern'
                    })
                    
                    # Add guests
                    guests_list = self.get_list(bkg.get('guests'))
                    for guest in guests_list:
                        guest_map = self.get_map(guest)
                        booking_doc.append('guests', {
                            'guest_name': 'Guest',
                            'customer_type': self.get_string(guest_map.get('customerType')) or 'Adult'
                        })
                    
                    # Add venue assignments
                    venue_list = self.get_list(bkg.get('venueList'))
                    for venue in venue_list:
                        venue_map = self.get_map(venue)
                        booking_doc.append('venue_assignments', {
                            'venue_name': self.get_string(venue_map.get('venue')),
                            'venue_id': self.get_string(venue_map.get('id')),
                            'venue_type': self.get_string(venue_map.get('venueType')) or 'LANE'
                        })
                    
                    booking_doc.insert(ignore_permissions=True)
                    self.stats['bookings']['migrated'] += 1
                    print(f"  ✅ Migrated: {booking_id}")
                else:
                    print(f"  [DRY RUN] Would migrate: {booking_id}")
                    self.stats['bookings']['migrated'] += 1
                    
            except Exception as e:
                self.stats['bookings']['errors'] += 1
                print(f"  ❌ Error: {str(e)}")
        
        if not self.dry_run:
            frappe.db.commit()
    
    def run_migration(self):
        """Run full migration"""
        print("\n" + "="*60)
        print("BOOKINGZONE → FRAPPE MIGRATION")
        print("="*60)
        print(f"Mode: {'DRY RUN' if self.dry_run else 'LIVE MIGRATION'}")
        print("="*60 + "\n")
        
        self.migrate_customers()
        self.migrate_addon_items()
        self.migrate_bookings()
        
        # Print summary
        print("\n" + "="*60)
        print("MIGRATION SUMMARY")
        print("="*60)
        for entity, stats in self.stats.items():
            print(f"\n{entity.upper()}:")
            print(f"  Total: {stats['total']}")
            print(f"  Migrated: {stats['migrated']}")
            print(f"  Errors: {stats['errors']}")
        
        print("\n" + "="*60)
        if self.dry_run:
            print("✅ DRY RUN COMPLETE - No data was written")
            print("Run with --migrate flag to perform actual migration")
        else:
            print("✅ MIGRATION COMPLETE!")
        print("="*60 + "\n")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description='Migrate BookingZone data to Frappe')
    parser.add_argument('--dry-run', action='store_true', help='Test migration without writing')
    parser.add_argument('--migrate', action='store_true', help='Perform actual migration')
    
    args = parser.parse_args()
    
    if args.migrate:
        migrator = BookingZoneMigrator(dry_run=False)
    else:
        migrator = BookingZoneMigrator(dry_run=True)
    
    migrator.run_migration()

