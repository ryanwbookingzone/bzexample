#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
BookingZone Demo Data Population Script
Creates realistic entertainment venue data in ERPNext
"""

import requests
import json
from datetime import datetime, timedelta
import random
import sys
import io

# Fix Windows console encoding
if sys.platform == 'win32':
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

# ERPNext Configuration
BASE_URL = "http://localhost:8080"
API_KEY = ""  # Will use session-based auth
API_SECRET = ""

class BookingZoneDataPopulator:
    def __init__(self):
        self.session = requests.Session()
        self.base_url = BASE_URL
        
    def login(self, username="Administrator", password="admin"):
        """Login to ERPNext"""
        login_url = f"{self.base_url}/api/method/login"
        data = {
            "usr": username,
            "pwd": password
        }
        response = self.session.post(login_url, data=data)
        if response.status_code == 200:
            print("✅ Logged in successfully")
            return True
        else:
            print(f"❌ Login failed: {response.text}")
            return False
    
    def create_item_groups(self):
        """Create service categories"""
        groups = [
            {"name": "Bowling", "parent": "All Item Groups"},
            {"name": "Arcade", "parent": "All Item Groups"},
            {"name": "Laser Tag", "parent": "All Item Groups"},
            {"name": "Virtual Reality", "parent": "All Item Groups"},
            {"name": "Food & Beverage", "parent": "All Item Groups"},
            {"name": "Party Packages", "parent": "All Item Groups"},
        ]
        
        for group in groups:
            self.create_doc("Item Group", group)
        
        print("✅ Created item groups")
    
    def create_services(self):
        """Create all services/items"""
        services = [
            # Bowling
            {"item_code": "BWL-30MIN", "item_name": "Bowling Lane (30 minutes)", "item_group": "Bowling", "standard_rate": 12.00},
            {"item_code": "BWL-1HR", "item_name": "Bowling Lane (1 hour)", "item_group": "Bowling", "standard_rate": 20.00},
            {"item_code": "BWL-SHOES", "item_name": "Bowling Shoes Rental", "item_group": "Bowling", "standard_rate": 5.00},
            {"item_code": "BWL-COSMIC", "item_name": "Cosmic Bowling (1 hour)", "item_group": "Bowling", "standard_rate": 25.00},
            
            # Arcade
            {"item_code": "ARC-10", "item_name": "$10 Game Card (80 credits)", "item_group": "Arcade", "standard_rate": 10.00},
            {"item_code": "ARC-25", "item_name": "$25 Game Card (220 credits)", "item_group": "Arcade", "standard_rate": 25.00},
            {"item_code": "ARC-50", "item_name": "$50 Power Card (500 credits)", "item_group": "Arcade", "standard_rate": 50.00},
            {"item_code": "ARC-100", "item_name": "$100 Power Card (1,200 credits)", "item_group": "Arcade", "standard_rate": 100.00},
            
            # Laser Tag
            {"item_code": "LT-SINGLE", "item_name": "Laser Tag Single Session (15 min)", "item_group": "Laser Tag", "standard_rate": 10.00},
            {"item_code": "LT-3PACK", "item_name": "Laser Tag 3-Session Pack", "item_group": "Laser Tag", "standard_rate": 25.00},
            {"item_code": "LT-UNLIM", "item_name": "Laser Tag Unlimited (2 hours)", "item_group": "Laser Tag", "standard_rate": 30.00},
            
            # VR
            {"item_code": "VR-15MIN", "item_name": "VR Experience (15 minutes)", "item_group": "Virtual Reality", "standard_rate": 15.00},
            {"item_code": "VR-30MIN", "item_name": "VR Premium (30 minutes)", "item_group": "Virtual Reality", "standard_rate": 25.00},
            {"item_code": "VR-PARTY", "item_name": "VR Party Package (1 hour, 10 people)", "item_group": "Virtual Reality", "standard_rate": 200.00},
            
            # Food & Beverage
            {"item_code": "FOOD-PIZZA", "item_name": "Large Pizza (14 inch)", "item_group": "Food & Beverage", "standard_rate": 18.00},
            {"item_code": "FOOD-BURGER", "item_name": "Burger & Fries", "item_group": "Food & Beverage", "standard_rate": 14.00},
            {"item_code": "FOOD-TENDERS", "item_name": "Chicken Tenders Basket", "item_group": "Food & Beverage", "standard_rate": 12.00},
            {"item_code": "FOOD-NACHOS", "item_name": "Nachos Grande", "item_group": "Food & Beverage", "standard_rate": 11.00},
            {"item_code": "BEV-SODA", "item_name": "Soda (Unlimited Refills)", "item_group": "Food & Beverage", "standard_rate": 4.00},
            {"item_code": "BEV-BEER-DOM", "item_name": "Domestic Beer", "item_group": "Food & Beverage", "standard_rate": 6.00},
            {"item_code": "BEV-BEER-CRAFT", "item_name": "Craft Beer", "item_group": "Food & Beverage", "standard_rate": 8.00},
            
            # Party Packages
            {"item_code": "PKG-KIDS-BASIC", "item_name": "Kids Birthday Basic (10 guests)", "item_group": "Party Packages", "standard_rate": 199.00},
            {"item_code": "PKG-KIDS-DELUX", "item_name": "Kids Birthday Deluxe (15 guests)", "item_group": "Party Packages", "standard_rate": 299.00},
            {"item_code": "PKG-ADULT", "item_name": "Adult Party Package (20 guests)", "item_group": "Party Packages", "standard_rate": 499.00},
            {"item_code": "PKG-CORPORATE", "item_name": "Corporate Team Building (50 guests)", "item_group": "Party Packages", "standard_rate": 1999.00},
        ]
        
        for service in services:
            service["is_sales_item"] = 1
            service["is_stock_item"] = 0
            service["stock_uom"] = "Nos"
            service["description"] = service["item_name"]
            self.create_doc("Item", service)
        
        print(f"✅ Created {len(services)} services")
    
    def create_customers(self):
        """Create customer profiles"""
        customers = [
            {"customer_name": "Sarah Johnson", "customer_type": "Individual", "customer_group": "Individual", "territory": "All Territories"},
            {"customer_name": "Michael Chen", "customer_type": "Company", "customer_group": "Commercial", "territory": "All Territories"},
            {"customer_name": "Emily Rodriguez", "customer_type": "Individual", "customer_group": "Individual", "territory": "All Territories"},
            {"customer_name": "David Thompson", "customer_type": "Individual", "customer_group": "Individual", "territory": "All Territories"},
            {"customer_name": "Jessica Martinez", "customer_type": "Company", "customer_group": "Commercial", "territory": "All Territories"},
            {"customer_name": "Robert Williams", "customer_type": "Individual", "customer_group": "Individual", "territory": "All Territories"},
            {"customer_name": "Jennifer Lee", "customer_type": "Individual", "customer_group": "Individual", "territory": "All Territories"},
            {"customer_name": "Christopher Garcia", "customer_type": "Company", "customer_group": "Commercial", "territory": "All Territories"},
            {"customer_name": "Amanda Taylor", "customer_type": "Individual", "customer_group": "Individual", "territory": "All Territories"},
            {"customer_name": "Daniel Anderson", "customer_type": "Individual", "customer_group": "Individual", "territory": "All Territories"},
        ]
        
        for customer in customers:
            self.create_doc("Customer", customer)
        
        print(f"✅ Created {len(customers)} customers")
    
    def create_bookings(self):
        """Create sample bookings (Sales Orders)"""
        customers = ["Sarah Johnson", "Michael Chen", "Emily Rodriguez", "David Thompson", "Jessica Martinez"]
        
        bookings = []
        
        # Create bookings for next 30 days
        for i in range(20):
            booking_date = datetime.now() + timedelta(days=random.randint(1, 30))
            customer = random.choice(customers)
            
            # Random service combination
            items = []
            if random.random() > 0.5:
                items.append({"item_code": "BWL-1HR", "qty": 2, "rate": 20.00})
                items.append({"item_code": "BWL-SHOES", "qty": 4, "rate": 5.00})
            
            if random.random() > 0.6:
                items.append({"item_code": "ARC-25", "qty": random.randint(2, 4), "rate": 25.00})
            
            if random.random() > 0.7:
                items.append({"item_code": "FOOD-PIZZA", "qty": 2, "rate": 18.00})
                items.append({"item_code": "BEV-SODA", "qty": 4, "rate": 4.00})
            
            if items:
                booking = {
                    "doctype": "Sales Order",
                    "customer": customer,
                    "delivery_date": booking_date.strftime("%Y-%m-%d"),
                    "items": items
                }
                
                doc = self.create_doc("Sales Order", booking)
                if doc:
                    # Submit the sales order
                    self.submit_doc("Sales Order", doc.get("name"))
                    bookings.append(doc.get("name"))
        
        print(f"✅ Created {len(bookings)} bookings")
        return bookings
    
    def create_doc(self, doctype, data):
        """Create a document"""
        url = f"{self.base_url}/api/resource/{doctype}"
        
        # Check if exists
        if "name" in data or "item_code" in data or "customer_name" in data:
            name = data.get("name") or data.get("item_code") or data.get("customer_name")
            check_url = f"{url}/{name}"
            response = self.session.get(check_url)
            if response.status_code == 200:
                print(f"⏭️  {doctype} '{name}' already exists")
                return response.json().get("data")
        
        response = self.session.post(url, json=data)
        if response.status_code in [200, 201]:
            doc_name = response.json().get("data", {}).get("name")
            print(f"✅ Created {doctype}: {doc_name}")
            return response.json().get("data")
        else:
            print(f"⚠️  Could not create {doctype}: {response.text[:200]}")
            return None
    
    def submit_doc(self, doctype, name):
        """Submit a document"""
        url = f"{self.base_url}/api/method/frappe.client.submit"
        data = {
            "doc": json.dumps({
                "doctype": doctype,
                "name": name
            })
        }
        response = self.session.post(url, json=data)
        if response.status_code == 200:
            print(f"✅ Submitted {doctype}: {name}")
            return True
        return False
    
    def populate_all(self):
        """Populate all demo data"""
        print("\n🎮 BookingZone Data Population Starting...")
        print("=" * 50)
        
        if not self.login():
            print("❌ Cannot continue without login")
            return
        
        print("\n📦 Creating Item Groups...")
        self.create_item_groups()
        
        print("\n🎯 Creating Services...")
        self.create_services()
        
        print("\n👥 Creating Customers...")
        self.create_customers()
        
        print("\n📅 Creating Sample Bookings...")
        self.create_bookings()
        
        print("\n" + "=" * 50)
        print("✅ BookingZone Demo Data Population Complete!")
        print("\n🔗 Access Points:")
        print(f"   Admin Panel: {BASE_URL}/app/home")
        print(f"   AI Assistant: {BASE_URL}/ai-assistant.html")
        print(f"   Portal: {BASE_URL}/")
        print("\n🎉 Ready to use!")

if __name__ == "__main__":
    populator = BookingZoneDataPopulator()
    populator.populate_all()

