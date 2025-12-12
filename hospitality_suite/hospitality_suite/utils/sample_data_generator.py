"""
Comprehensive Sample Data Generator
Creates realistic data from major entertainment venues:
- Disney (Theme Parks, Resorts, Cruise Lines)
- Bowlero (Bowling Centers)
- AMC Theaters (Cinemas)
- Regal Cinemas (Cinemas)
- Dave & Buster's (Entertainment Centers)
- Topgolf (Golf Entertainment)
- Five Star Parks (RV Parks)
- And more...
"""

import frappe
from frappe.utils import nowdate, add_days, add_months, getdate, flt, random_string
from datetime import datetime, timedelta
import random

# Major Entertainment Brands Data
BRANDS = {
    'disney': {
        'name': 'Disney',
        'outlets': [
            {'name': 'Walt Disney World Resort', 'type': 'Theme Park', 'location': 'Orlando, FL', 'capacity': 50000},
            {'name': 'Disneyland Resort', 'type': 'Theme Park', 'location': 'Anaheim, CA', 'capacity': 30000},
            {'name': 'Disney Cruise Line - Magic', 'type': 'Cruise', 'location': 'Port Canaveral, FL', 'capacity': 2400},
            {'name': 'Disney Springs', 'type': 'Shopping & Dining', 'location': 'Orlando, FL', 'capacity': 10000},
            {'name': 'Disney's Grand Floridian Resort', 'type': 'Resort', 'location': 'Orlando, FL', 'capacity': 900},
        ],
        'services': [
            {'name': 'Magic Kingdom Day Pass', 'price': 109.00, 'duration': 480},
            {'name': 'EPCOT Day Pass', 'price': 109.00, 'duration': 480},
            {'name': 'Disney Genie+', 'price': 15.00, 'duration': 0},
            {'name': 'Character Dining Experience', 'price': 65.00, 'duration': 90},
            {'name': 'VIP Tour Guide', 'price': 450.00, 'duration': 480},
        ]
    },
    'bowlero': {
        'name': 'Bowlero',
        'outlets': [
            {'name': 'Bowlero Times Square', 'type': 'Bowling Center', 'location': 'New York, NY', 'capacity': 200},
            {'name': 'Bowlero LA', 'type': 'Bowling Center', 'location': 'Los Angeles, CA', 'capacity': 180},
            {'name': 'Bowlero Chicago', 'type': 'Bowling Center', 'location': 'Chicago, IL', 'capacity': 160},
            {'name': 'Bowlero Miami', 'type': 'Bowling Center', 'location': 'Miami, FL', 'capacity': 150},
            {'name': 'Bowlero Las Vegas', 'type': 'Bowling Center', 'location': 'Las Vegas, NV', 'capacity': 220},
        ],
        'services': [
            {'name': 'Lane Rental (per hour)', 'price': 45.00, 'duration': 60},
            {'name': 'Shoe Rental', 'price': 5.00, 'duration': 0},
            {'name': 'Arcade Game Card', 'price': 25.00, 'duration': 0},
            {'name': 'Party Package (2 hours)', 'price': 299.00, 'duration': 120},
            {'name': 'League Registration', 'price': 150.00, 'duration': 0},
        ]
    },
    'amc': {
        'name': 'AMC Theaters',
        'outlets': [
            {'name': 'AMC Times Square 42nd Street', 'type': 'Cinema', 'location': 'New York, NY', 'capacity': 2000},
            {'name': 'AMC Century City 15', 'type': 'Cinema', 'location': 'Los Angeles, CA', 'capacity': 3500},
            {'name': 'AMC River East 21', 'type': 'Cinema', 'location': 'Chicago, IL', 'capacity': 4200},
            {'name': 'AMC Aventura 24', 'type': 'Cinema', 'location': 'Miami, FL', 'capacity': 4800},
            {'name': 'AMC The Grove 14', 'type': 'Cinema', 'location': 'Los Angeles, CA', 'capacity': 2800},
        ],
        'services': [
            {'name': 'Standard Ticket', 'price': 15.99, 'duration': 0},
            {'name': 'IMAX Ticket', 'price': 19.99, 'duration': 0},
            {'name': 'Dolby Cinema Ticket', 'price': 22.99, 'duration': 0},
            {'name': 'AMC Stubs A-List (Monthly)', 'price': 24.99, 'duration': 0},
            {'name': 'Private Theater Rental', 'price': 299.00, 'duration': 180},
        ]
    },
    'regal': {
        'name': 'Regal Cinemas',
        'outlets': [
            {'name': 'Regal Union Square', 'type': 'Cinema', 'location': 'New York, NY', 'capacity': 1800},
            {'name': 'Regal LA Live', 'type': 'Cinema', 'location': 'Los Angeles, CA', 'capacity': 3200},
            {'name': 'Regal Waterfront', 'type': 'Cinema', 'location': 'Seattle, WA', 'capacity': 2400},
            {'name': 'Regal Atlantic Station', 'type': 'Cinema', 'location': 'Atlanta, GA', 'capacity': 2800},
        ],
        'services': [
            {'name': 'Standard Ticket', 'price': 14.99, 'duration': 0},
            {'name': 'RPX Ticket', 'price': 18.99, 'duration': 0},
            {'name': '4DX Ticket', 'price': 24.99, 'duration': 0},
            {'name': 'ScreenX Ticket', 'price': 19.99, 'duration': 0},
        ]
    },
    'dave_busters': {
        'name': "Dave & Buster's",
        'outlets': [
            {'name': "Dave & Buster's Times Square", 'type': 'Entertainment Center', 'location': 'New York, NY', 'capacity': 500},
            {'name': "Dave & Buster's Hollywood", 'type': 'Entertainment Center', 'location': 'Los Angeles, CA', 'capacity': 450},
            {'name': "Dave & Buster's Chicago", 'type': 'Entertainment Center', 'location': 'Chicago, IL', 'capacity': 400},
            {'name': "Dave & Buster's Miami", 'type': 'Entertainment Center', 'location': 'Miami, FL', 'capacity': 380},
        ],
        'services': [
            {'name': 'Power Card ($20)', 'price': 20.00, 'duration': 0},
            {'name': 'Power Card ($50)', 'price': 50.00, 'duration': 0},
            {'name': 'Eat & Play Combo', 'price': 35.00, 'duration': 0},
            {'name': 'Private Party Room', 'price': 499.00, 'duration': 180},
            {'name': 'VIP Experience', 'price': 199.00, 'duration': 240},
        ]
    },
    'topgolf': {
        'name': 'Topgolf',
        'outlets': [
            {'name': 'Topgolf Las Vegas', 'type': 'Golf Entertainment', 'location': 'Las Vegas, NV', 'capacity': 300},
            {'name': 'Topgolf Orlando', 'type': 'Golf Entertainment', 'location': 'Orlando, FL', 'capacity': 280},
            {'name': 'Topgolf Dallas', 'type': 'Golf Entertainment', 'location': 'Dallas, TX', 'capacity': 250},
            {'name': 'Topgolf Scottsdale', 'type': 'Golf Entertainment', 'location': 'Scottsdale, AZ', 'capacity': 240},
        ],
        'services': [
            {'name': 'Bay Rental (per hour)', 'price': 45.00, 'duration': 60},
            {'name': 'Bay Rental (peak hour)', 'price': 65.00, 'duration': 60},
            {'name': 'Golf Club Rental', 'price': 5.00, 'duration': 0},
            {'name': 'Private Event (3 hours)', 'price': 899.00, 'duration': 180},
            {'name': 'Golf Lesson', 'price': 75.00, 'duration': 60},
        ]
    },
    'five_star': {
        'name': 'Five Star Parks',
        'outlets': [
            {'name': 'Five Star RV Resort - Orlando', 'type': 'RV Park', 'location': 'Orlando, FL', 'capacity': 500},
            {'name': 'Five Star RV Resort - Las Vegas', 'type': 'RV Park', 'location': 'Las Vegas, NV', 'capacity': 400},
            {'name': 'Five Star RV Resort - Myrtle Beach', 'type': 'RV Park', 'location': 'Myrtle Beach, SC', 'capacity': 350},
            {'name': 'Five Star RV Resort - Branson', 'type': 'RV Park', 'location': 'Branson, MO', 'capacity': 300},
        ],
        'services': [
            {'name': 'RV Site (per night)', 'price': 65.00, 'duration': 0},
            {'name': 'Premium RV Site', 'price': 85.00, 'duration': 0},
            {'name': 'Cabin Rental (per night)', 'price': 120.00, 'duration': 0},
            {'name': 'Monthly RV Site', 'price': 1200.00, 'duration': 0},
            {'name': 'Golf Cart Rental', 'price': 35.00, 'duration': 24},
        ]
    },
    'main_event': {
        'name': 'Main Event Entertainment',
        'outlets': [
            {'name': 'Main Event - Plano', 'type': 'Entertainment Center', 'location': 'Plano, TX', 'capacity': 350},
            {'name': 'Main Event - Houston', 'type': 'Entertainment Center', 'location': 'Houston, TX', 'capacity': 320},
            {'name': 'Main Event - Atlanta', 'type': 'Entertainment Center', 'location': 'Atlanta, GA', 'capacity': 300},
        ],
        'services': [
            {'name': 'Unlimited Play Pass', 'price': 29.99, 'duration': 120},
            {'name': 'Laser Tag Session', 'price': 12.99, 'duration': 30},
            {'name': 'Escape Room Experience', 'price': 24.99, 'duration': 60},
            {'name': 'Bowling Lane (per game)', 'price': 8.99, 'duration': 0},
            {'name': 'Birthday Party Package', 'price': 299.00, 'duration': 120},
        ]
    },
    'round1': {
        'name': 'Round1',
        'outlets': [
            {'name': 'Round1 - Puente Hills', 'type': 'Entertainment Center', 'location': 'City of Industry, CA', 'capacity': 280},
            {'name': 'Round1 - Stonecrest', 'type': 'Entertainment Center', 'location': 'Lithonia, GA', 'capacity': 250},
        ],
        'services': [
            {'name': 'Game Card ($10)', 'price': 10.00, 'duration': 0},
            {'name': 'Karaoke Room (per hour)', 'price': 25.00, 'duration': 60},
            {'name': 'Bowling Lane (per game)', 'price': 7.99, 'duration': 0},
            {'name': 'Billiards Table (per hour)', 'price': 15.00, 'duration': 60},
        ]
    }
}

# Popular Movies for Theaters
MOVIES = [
    {'title': 'Avatar: The Way of Water', 'duration': 192, 'rating': 'PG-13', 'genre': 'Action, Adventure, Sci-Fi', 'release_date': '2022-12-16'},
    {'title': 'Top Gun: Maverick', 'duration': 130, 'rating': 'PG-13', 'genre': 'Action, Drama', 'release_date': '2022-05-27'},
    {'title': 'Spider-Man: No Way Home', 'duration': 148, 'rating': 'PG-13', 'genre': 'Action, Adventure, Fantasy', 'release_date': '2021-12-17'},
    {'title': 'Black Panther: Wakanda Forever', 'duration': 161, 'rating': 'PG-13', 'genre': 'Action, Adventure, Drama', 'release_date': '2022-11-11'},
    {'title': 'Doctor Strange in the Multiverse of Madness', 'duration': 126, 'rating': 'PG-13', 'genre': 'Action, Adventure, Fantasy', 'release_date': '2022-05-06'},
    {'title': 'The Batman', 'duration': 176, 'rating': 'PG-13', 'genre': 'Action, Crime, Drama', 'release_date': '2022-03-04'},
    {'title': 'Jurassic World Dominion', 'duration': 147, 'rating': 'PG-13', 'genre': 'Action, Adventure, Sci-Fi', 'release_date': '2022-06-10'},
    {'title': 'Minions: The Rise of Gru', 'duration': 87, 'rating': 'PG', 'genre': 'Animation, Adventure, Comedy', 'release_date': '2022-07-01'},
]

# Sample Customers
CUSTOMER_NAMES = [
    'John Smith', 'Sarah Johnson', 'Michael Brown', 'Emily Davis', 'David Wilson',
    'Jessica Martinez', 'Christopher Anderson', 'Amanda Taylor', 'Matthew Thomas', 'Ashley Jackson',
    'James White', 'Michelle Harris', 'Robert Martin', 'Stephanie Thompson', 'William Garcia',
    'Nicole Martinez', 'Joseph Robinson', 'Lauren Clark', 'Daniel Rodriguez', 'Kimberly Lewis',
    'Mark Lee', 'Rachel Walker', 'Andrew Hall', 'Samantha Allen', 'Ryan Young',
    'Megan King', 'Kevin Wright', 'Brittany Lopez', 'Brian Hill', 'Amanda Green',
    'Steven Adams', 'Heather Baker', 'Jason Gonzalez', 'Melissa Nelson', 'Eric Carter',
    'Lisa Mitchell', 'Joshua Perez', 'Angela Roberts', 'Justin Turner', 'Stephanie Phillips',
    'Brandon Campbell', 'Rebecca Parker', 'Tyler Evans', 'Michelle Edwards', 'Sean Collins',
]

def generate_all_sample_data():
    """Generate comprehensive sample data for all major entertainment venues"""
    
    frappe.clear_cache()
    
    print("🎬 Generating sample data from major entertainment venues...")
    print("=" * 60)
    
    # Generate in order
    generate_customers()
    generate_outlets()
    generate_services()
    generate_bookings()
    generate_movies()
    generate_showtimes()
    generate_crm_data()
    generate_projects()
    generate_ecommerce_products()
    generate_appointments()
    
    print("=" * 60)
    print("✅ Sample data generation complete!")
    print(f"   Created data for: Disney, Bowlero, AMC, Regal, Dave & Buster's, Topgolf, Five Star Parks, and more!")
    
    frappe.db.commit()

def generate_customers():
    """Generate customer records"""
    print("\n👥 Creating customers...")
    
    created = 0
    for name in CUSTOMER_NAMES:
        if not frappe.db.exists('Customer', name):
            first_name, last_name = name.split(' ', 1)
            email = f"{first_name.lower()}.{last_name.lower()}@example.com"
            
            frappe.get_doc({
                'doctype': 'Customer',
                'customer_name': name,
                'customer_type': 'Individual',
                'customer_group': 'Individual',
                'territory': 'United States',
                'email_id': email,
                'mobile_no': f"555-{random.randint(100,999)}-{random.randint(1000,9999)}",
            }).insert()
            created += 1
    
    print(f"   ✅ Created {created} customers")

def generate_outlets():
    """Generate outlet records for all brands"""
    print("\n🏢 Creating outlets...")
    
    created = 0
    for brand_key, brand_data in BRANDS.items():
        for outlet_data in brand_data['outlets']:
            outlet_name = f"{brand_data['name']} - {outlet_data['name']}"
            
            if not frappe.db.exists('Outlet', outlet_name):
                frappe.get_doc({
                    'doctype': 'Outlet',
                    'outlet_name': outlet_name,
                    'outlet_type': outlet_data['type'],
                    'location': outlet_data['location'],
                    'capacity': outlet_data['capacity'],
                    'status': 'Active',
                    'phone': f"555-{random.randint(100,999)}-{random.randint(1000,9999)}",
                    'email': f"{outlet_data['name'].lower().replace(' ', '')}@{brand_key}.com",
                }).insert()
                created += 1
    
    print(f"   ✅ Created {created} outlets")

def generate_services():
    """Generate service records for all brands"""
    print("\n🎯 Creating services...")
    
    created = 0
    for brand_key, brand_data in BRANDS.items():
        for service_data in brand_data['services']:
            service_name = f"{brand_data['name']} - {service_data['name']}"
            
            if not frappe.db.exists('Service', service_name):
                frappe.get_doc({
                    'doctype': 'Service',
                    'service_name': service_name,
                    'service_type': brand_data['outlets'][0]['type'],
                    'price': service_data['price'],
                    'duration_minutes': service_data.get('duration', 0),
                    'description': f"{service_data['name']} at {brand_data['name']}",
                    'status': 'Active',
                }).insert()
                created += 1
    
    print(f"   ✅ Created {created} services")

def generate_bookings():
    """Generate booking records"""
    print("\n📅 Creating bookings...")
    
    customers = frappe.get_all('Customer', limit=40)
    outlets = frappe.get_all('Outlet', limit=50)
    services = frappe.get_all('Service', limit=50)
    
    created = 0
    statuses = ['Pending', 'Confirmed', 'Checked In', 'Completed', 'Cancelled']
    
    # Generate bookings for past 30 days and next 30 days
    for i in range(200):
        customer = random.choice(customers) if customers else None
        outlet = random.choice(outlets) if outlets else None
        service = random.choice(services) if services else None
        
        if not all([customer, outlet, service]):
            continue
        
        # Random date within range
        days_offset = random.randint(-30, 30)
        booking_date = add_days(nowdate(), days_offset)
        booking_time = f"{random.randint(10, 21)}:00"
        
        # Status based on date
        if days_offset < 0:
            status = random.choice(['Completed', 'Cancelled'])
        elif days_offset == 0:
            status = random.choice(['Confirmed', 'Checked In'])
        else:
            status = random.choice(['Pending', 'Confirmed'])
        
        booking_number = f"BK-{random.randint(1000, 9999)}"
        
        if not frappe.db.exists('Booking', booking_number):
            try:
                frappe.get_doc({
                    'doctype': 'Booking',
                    'booking_number': booking_number,
                    'customer': customer.name,
                    'outlet': outlet.name,
                    'service': service.name,
                    'booking_date': booking_date,
                    'booking_time': booking_time,
                    'number_of_guests': random.randint(1, 8),
                    'status': status,
                    'total_amount': flt(random.uniform(50, 500), 2),
                }).insert()
                created += 1
            except:
                pass
    
    print(f"   ✅ Created {created} bookings")

def generate_movies():
    """Generate movie records"""
    print("\n🎬 Creating movies...")
    
    if not frappe.db.exists('DocType', 'Movie'):
        print("   ⚠️  Movie DocType not found, skipping...")
        return
    
    created = 0
    for movie_data in MOVIES:
        if not frappe.db.exists('Movie', movie_data['title']):
            try:
                frappe.get_doc({
                    'doctype': 'Movie',
                    'title': movie_data['title'],
                    'release_date': movie_data['release_date'],
                    'duration_minutes': movie_data['duration'],
                    'rating': movie_data['rating'],
                    'genre': movie_data['genre'],
                    'ticket_price': flt(random.uniform(12, 25), 2),
                    'status': 'Now Showing',
                }).insert()
                created += 1
            except:
                pass
    
    print(f"   ✅ Created {created} movies")

def generate_showtimes():
    """Generate showtime records for theaters"""
    print("\n⏰ Creating showtimes...")
    
    if not frappe.db.exists('DocType', 'Showtime'):
        print("   ⚠️  Showtime DocType not found, skipping...")
        return
    
    movies = frappe.get_all('Movie', limit=8) if frappe.db.exists('DocType', 'Movie') else []
    theater_outlets = frappe.get_all('Outlet', filters={'outlet_type': 'Cinema'}, limit=10)
    
    created = 0
    for outlet in theater_outlets:
        for movie in movies[:3]:  # 3 movies per theater
            for day_offset in range(7):  # Next 7 days
                show_date = add_days(nowdate(), day_offset)
                
                # Multiple showtimes per day
                for show_num in range(4):
                    show_time = f"{10 + show_num * 3}:00"
                    showtime_name = f"{outlet.name} - {movie.name} - {show_date} {show_time}"
                    
                    if not frappe.db.exists('Showtime', showtime_name):
                        try:
                            frappe.get_doc({
                                'doctype': 'Showtime',
                                'showtime_name': showtime_name,
                                'movie': movie.name,
                                'outlet': outlet.name,
                                'show_date': show_date,
                                'show_time': show_time,
                                'available_seats': random.randint(50, 200),
                                'total_seats': random.randint(200, 300),
                            }).insert()
                            created += 1
                        except:
                            pass
    
    print(f"   ✅ Created {created} showtimes")

def generate_crm_data():
    """Generate CRM pipeline and deals"""
    print("\n💼 Creating CRM data...")
    
    if not frappe.db.exists('DocType', 'CRM Pipeline'):
        print("   ⚠️  CRM DocType not found, skipping...")
        return
    
    # Create pipeline
    pipeline_name = "Entertainment Sales Pipeline"
    if not frappe.db.exists('CRM Pipeline', pipeline_name):
        try:
            pipeline = frappe.get_doc({
                'doctype': 'CRM Pipeline',
                'pipeline_name': pipeline_name,
            }).insert()
            
            # Create stages
            stages = ['Lead', 'Qualified', 'Proposal', 'Negotiation', 'Won']
            for stage_name in stages:
                frappe.get_doc({
                    'doctype': 'CRM Pipeline Stage',
                    'stage_name': stage_name,
                    'pipeline': pipeline.name,
                    'order': stages.index(stage_name) + 1,
                }).insert()
            
            # Create deals
            customers = frappe.get_all('Customer', limit=20)
            outlets = frappe.get_all('Outlet', limit=30)
            
            for i in range(50):
                customer = random.choice(customers) if customers else None
                outlet = random.choice(outlets) if outlets else None
                
                if customer and outlet:
                    deal_name = f"Deal - {outlet.name} - {customer.name}"
                    if not frappe.db.exists('CRM Deal', deal_name):
                        try:
                            frappe.get_doc({
                                'doctype': 'CRM Deal',
                                'deal_name': deal_name,
                                'pipeline': pipeline.name,
                                'stage': random.choice(stages),
                                'customer': customer.name,
                                'outlet': outlet.name,
                                'deal_value': flt(random.uniform(1000, 50000), 2),
                                'probability': random.randint(10, 100),
                            }).insert()
                        except:
                            pass
        except:
            pass
    
    print("   ✅ Created CRM pipeline and deals")

def generate_projects():
    """Generate project records"""
    print("\n📋 Creating projects...")
    
    if not frappe.db.exists('DocType', 'Project'):
        print("   ⚠️  Project DocType not found, skipping...")
        return
    
    project_names = [
        'Disney World Expansion',
        'AMC Theater Renovation',
        'Bowlero New Location Launch',
        'Topgolf Technology Upgrade',
        'Dave & Buster\'s Menu Refresh',
        'Five Star Parks Facility Upgrade',
    ]
    
    created = 0
    for project_name in project_names:
        if not frappe.db.exists('Project', project_name):
            try:
                frappe.get_doc({
                    'doctype': 'Project',
                    'project_name': project_name,
                    'project_type': random.choice(['Internal', 'Client', 'Development']),
                    'status': random.choice(['Planning', 'Active', 'On Hold', 'Completed']),
                    'priority': random.choice(['Low', 'Medium', 'High']),
                    'start_date': add_days(nowdate(), -random.randint(0, 90)),
                    'end_date': add_days(nowdate(), random.randint(30, 180)),
                    'budget': flt(random.uniform(50000, 500000), 2),
                    'progress': random.randint(0, 100),
                }).insert()
                created += 1
            except:
                pass
    
    print(f"   ✅ Created {created} projects")

def generate_ecommerce_products():
    """Generate e-commerce products"""
    print("\n🛍️ Creating e-commerce products...")
    
    if not frappe.db.exists('DocType', 'E-commerce Product'):
        print("   ⚠️  E-commerce Product DocType not found, skipping...")
        return
    
    products = [
        {'name': 'Disney Magic Band', 'price': 34.99, 'type': 'Physical'},
        {'name': 'AMC Stubs Gift Card', 'price': 50.00, 'type': 'Digital'},
        {'name': 'Bowlero Party Package Voucher', 'price': 299.00, 'type': 'Service'},
        {'name': 'Topgolf Bay Rental Gift Card', 'price': 100.00, 'type': 'Service'},
        {'name': 'Dave & Buster\'s Power Card', 'price': 50.00, 'type': 'Digital'},
        {'name': 'Five Star Parks Monthly Pass', 'price': 1200.00, 'type': 'Service'},
        {'name': 'Movie Theater Concession Combo', 'price': 18.99, 'type': 'Physical'},
        {'name': 'Theme Park FastPass', 'price': 15.00, 'type': 'Service'},
    ]
    
    created = 0
    for product_data in products:
        if not frappe.db.exists('E-commerce Product', product_data['name']):
            try:
                frappe.get_doc({
                    'doctype': 'E-commerce Product',
                    'product_name': product_data['name'],
                    'product_type': product_data['type'],
                    'price': product_data['price'],
                    'status': 'Active',
                }).insert()
                created += 1
            except:
                pass
    
    print(f"   ✅ Created {created} e-commerce products")

def generate_appointments():
    """Generate appointment records"""
    print("\n📅 Creating appointments...")
    
    if not frappe.db.exists('DocType', 'Appointment'):
        print("   ⚠️  Appointment DocType not found, skipping...")
        return
    
    customers = frappe.get_all('Customer', limit=30)
    outlets = frappe.get_all('Outlet', limit=40)
    services = frappe.get_all('Service', limit=40)
    
    created = 0
    for i in range(100):
        customer = random.choice(customers) if customers else None
        outlet = random.choice(outlets) if outlets else None
        service = random.choice(services) if services else None
        
        if not all([customer, outlet, service]):
            continue
        
        days_offset = random.randint(-7, 30)
        appointment_date = add_days(nowdate(), days_offset)
        appointment_time = f"{random.randint(9, 20)}:00"
        
        appointment_name = f"{customer.name} - {outlet.name} - {appointment_date}"
        
        if not frappe.db.exists('Appointment', appointment_name):
            try:
                frappe.get_doc({
                    'doctype': 'Appointment',
                    'appointment_name': appointment_name,
                    'customer': customer.name,
                    'service_type': service.name,
                    'outlet': outlet.name,
                    'appointment_date': appointment_date,
                    'appointment_time': appointment_time,
                    'duration': random.randint(30, 120),
                    'status': random.choice(['Scheduled', 'Confirmed', 'Completed', 'Cancelled']),
                    'amount': flt(random.uniform(25, 200), 2),
                }).insert()
                created += 1
            except:
                pass
    
    print(f"   ✅ Created {created} appointments")

if __name__ == '__main__':
    generate_all_sample_data()
