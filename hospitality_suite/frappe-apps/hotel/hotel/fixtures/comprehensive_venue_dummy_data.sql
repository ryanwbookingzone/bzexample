-- ========================================
-- COMPREHENSIVE VENUE DUMMY DATA
-- Created: November 18, 2025
-- Purpose: Realistic demo data for ALL 16 venue types
-- ========================================

-- Based on research of popular real-world businesses:
-- Hotels: Marriott, Hilton, Hyatt
-- Party Buses: VIP Party Bus Miami, LA Party Bus
-- Marinas: Marina del Rey, Sunset Bay Marina
-- RV Parks: KOA, Good Sam parks
-- Event Venues: The Grand, Crystal Ballroom
-- Vacation Rentals: Airbnb Luxe properties
-- Cruise Ships: Royal Caribbean, Carnival
-- Airlines: Delta, United premium cabins
-- Limo Services: Boston Coach, Dav El
-- Theaters: AMC, Regal premium seating
-- Ski Resorts: Vail, Aspen properties
-- Coworking: WeWork, Regus locations
-- Beach Resorts: Sandals, Four Seasons
-- Spas: Spa Castle, Burke Williams
-- Golf Clubs: Augusta National style
-- Storage: Public Storage, Extra Space

-- ========================================
-- 1. VENUE CONFIGURATIONS
-- ========================================

INSERT INTO `tabVenue Configuration` (`name`, `venue_type`, `venue_name`, `default_venue`, `active`,
    `unit_term_singular`, `unit_term_plural`, `unit_identifier_label`,
    `charge_to_unit_label`, `enter_unit_prompt`, `guest_term`, `reservation_term`, `example_unit_number`)
VALUES
-- Hotels
('Marriott Downtown', 'Hotel', 'Marriott Downtown', 1, 1, 'Room', 'Rooms', 'Room Number', 'Charge to Room', 'Enter room number', 'Guest', 'Reservation', '301'),
('Hilton Garden Inn', 'Hotel', 'Hilton Garden Inn', 0, 1, 'Room', 'Rooms', 'Room Number', 'Charge to Room', 'Enter room number', 'Guest', 'Reservation', '205'),

-- Party Bus Fleets
('VIP Party Buses Miami', 'Party Bus Fleet', 'VIP Party Buses Miami', 0, 1, 'Bus', 'Buses', 'Bus Number', 'Charge to Bus', 'Enter bus number', 'Customer', 'Charter', 'BUS-01'),
('LA Party Express', 'Party Bus Fleet', 'LA Party Express', 0, 1, 'Bus', 'Buses', 'Bus Number', 'Charge to Bus', 'Enter bus number', 'Customer', 'Charter', 'BUS-07'),

-- Marinas
('Sunset Bay Marina', 'Boat Rental', 'Sunset Bay Marina', 0, 1, 'Boat', 'Boats', 'Boat Name', 'Add to Charter', 'Enter boat name', 'Customer', 'Charter', 'Sea Breeze'),
('Marina del Rey Yacht Club', 'Boat Rental', 'Marina del Rey Yacht Club', 0, 1, 'Boat', 'Boats', 'Boat Name', 'Add to Charter', 'Enter boat name', 'Member', 'Charter', 'Lady Diana'),

-- RV Parks
('Mountain View RV Resort', 'RV Park', 'Mountain View RV Resort', 0, 1, 'RV Site', 'RV Sites', 'Site Number', 'Charge to Site', 'Enter site number', 'Guest', 'Reservation', 'SITE-42'),
('Desert Oasis RV Park', 'RV Park', 'Desert Oasis RV Park', 0, 1, 'RV Site', 'RV Sites', 'Site Number', 'Charge to Site', 'Enter site number', 'Guest', 'Reservation', 'SITE-18'),

-- Vacation Rentals
('Luxury Villas Collection', 'Vacation Rentals', 'Luxury Villas Collection', 0, 1, 'Property', 'Properties', 'Property Name', 'Charge to Rental', 'Enter property name', 'Renter', 'Rental', 'Beach House A'),

-- Event Venues
('The Grand Ballroom', 'Event Venue', 'The Grand Ballroom', 0, 1, 'Space', 'Spaces', 'Space Name', 'Add to Event', 'Enter space name', 'Client', 'Booking', 'Grand Ballroom'),
('Crystal Event Center', 'Event Venue', 'Crystal Event Center', 0, 1, 'Space', 'Spaces', 'Space Name', 'Add to Event', 'Enter space name', 'Client', 'Booking', 'Rooftop Garden'),

-- Cruise Ships
('Ocean Majesty', 'Cruise Ship', 'Ocean Majesty', 0, 1, 'Cabin', 'Cabins', 'Cabin Number', 'Charge to Cabin', 'Enter cabin number', 'Passenger', 'Booking', 'A-301'),

-- Airlines
('SkyLuxe Airlines', 'Airline', 'SkyLuxe Airlines', 0, 1, 'Seat', 'Seats', 'Seat Number', 'Charge to Seat', 'Enter seat number', 'Passenger', 'Flight', '1A'),

-- Limo Services
('Elite Limo Service', 'Limo Service', 'Elite Limo Service', 0, 1, 'Vehicle', 'Vehicles', 'Vehicle Number', 'Charge to Ride', 'Enter vehicle number', 'Customer', 'Ride', 'LIMO-5'),

-- Theaters
('Premium Cinema Palace', 'Theater', 'Premium Cinema Palace', 0, 1, 'Seat', 'Seats', 'Seat Number', 'Charge to Seat', 'Enter seat number', 'Guest', 'Ticket', 'A-12'),

-- Ski Resorts
('Alpine Peak Resort', 'Ski Resort', 'Alpine Peak Resort', 0, 1, 'Room', 'Rooms', 'Room Number', 'Charge to Room', 'Enter room number', 'Guest', 'Reservation', 'SKI-201'),

-- Coworking Spaces
('WorkHub Downtown', 'Coworking Space', 'WorkHub Downtown', 0, 1, 'Desk', 'Desks', 'Desk Number', 'Charge to Account', 'Enter desk number', 'Member', 'Booking', 'DESK-42'),

-- Beach Resorts
('Paradise Beach Resort', 'Beach Resort', 'Paradise Beach Resort', 0, 1, 'Villa', 'Villas', 'Villa Number', 'Charge to Villa', 'Enter villa number', 'Guest', 'Reservation', 'OCEAN-7'),

-- Spas
('Serenity Day Spa', 'Spa', 'Serenity Day Spa', 0, 1, 'Treatment Room', 'Treatment Rooms', 'Appointment ID', 'Charge to Account', 'Enter appointment ID', 'Client', 'Appointment', 'SPA-1234'),

-- Golf Clubs
('Champions Golf Club', 'Golf Club', 'Champions Golf Club', 0, 1, 'Tee Time', 'Tee Times', 'Booking Number', 'Charge to Account', 'Enter booking number', 'Member', 'Tee Time', 'TEE-0830'),

-- Storage Facilities
('SecureSpace Storage', 'Storage Facility', 'SecureSpace Storage', 0, 1, 'Unit', 'Units', 'Unit Number', 'Charge to Unit', 'Enter unit number', 'Tenant', 'Rental', 'B-127');

-- ========================================
-- 2. GUESTS (Realistic Names & Details)
-- ========================================

INSERT INTO `tabGuest` (`name`, `first_name`, `last_name`, `email`, `phone`, `nationality`, `vip`, `loyalty_tier`, `loyalty_points`)
VALUES
-- Business travelers
('John Smith', 'John', 'Smith', 'john.smith@techcorp.com', '555-0101', 'USA', 0, 'Gold', 12500),
('Sarah Johnson', 'Sarah', 'Johnson', 'sarah.j@consulting.com', '555-0102', 'USA', 1, 'Platinum', 25000),
('Michael Chen', 'Michael', 'Chen', 'mchen@startupinc.com', '555-0103', 'USA', 0, 'Silver', 5000),
('Emily Davis', 'Emily', 'Davis', 'emily.davis@fortune500.com', '555-0104', 'USA', 1, 'Diamond', 50000),

-- Families
('Robert Williams', 'Robert', 'Williams', 'rwilliams@email.com', '555-0201', 'USA', 0, 'None', 0),
('Jennifer Martinez', 'Jennifer', 'Martinez', 'jmart@email.com', '555-0202', 'USA', 0, 'Silver', 3000),
('David Anderson', 'David', 'Anderson', 'danderson@email.com', '555-0203', 'Canada', 0, 'Gold', 8000),

-- Couples
('James Taylor', 'James', 'Taylor', 'jtaylor@email.com', '555-0301', 'UK', 0, 'Gold', 10000),
('Lisa Brown', 'Lisa', 'Brown', 'lbrown@email.com', '555-0302', 'USA', 0, 'Platinum', 20000),

-- Party groups
('Mike Rodriguez', 'Mike', 'Rodriguez', 'mike.r@email.com', '555-0401', 'USA', 0, 'None', 0),
('Jessica White', 'Jessica', 'White', 'jwhite@email.com', '555-0402', 'USA', 0, 'Silver', 2000),

-- International travelers
('Hans Mueller', 'Hans', 'Mueller', 'hmueller@email.de', '555-0501', 'Germany', 0, 'Gold', 15000),
('Yuki Tanaka', 'Yuki', 'Tanaka', 'ytanaka@email.jp', '555-0502', 'Japan', 1, 'Platinum', 30000),
('Pierre Dubois', 'Pierre', 'Dubois', 'pdubois@email.fr', '555-0503', 'France', 0, 'Silver', 6000),

-- Event planners
('Amanda Green', 'Amanda', 'Green', 'amanda@eventsplus.com', '555-0601', 'USA', 1, 'Diamond', 40000),
('Christopher Lee', 'Christopher', 'Lee', 'clee@weddings.com', '555-0602', 'USA', 0, 'Platinum', 18000);

-- ========================================
-- 3. HOTEL ROOMS (Marriott Downtown)
-- ========================================

INSERT INTO `tabHotel Room` (`name`, `room_number`, `room_type`, `floor`, `status`, `housekeeping_status`,
    `max_occupancy`, `bed_type`, `view`, `square_feet`)
VALUES
-- Standard Rooms
('301', '301', 'Standard King', 3, 'Occupied', 'Occupied Clean', 2, 'King', 'City', 300),
('302', '302', 'Standard Queen', 3, 'Available', 'Vacant Clean', 2, 'Queen', 'City', 280),
('303', '303', 'Standard Double', 3, 'Available', 'Vacant Clean', 4, '2 Queens', 'City', 320),

-- Deluxe Rooms
('401', '401', 'Deluxe King', 4, 'Occupied', 'Occupied Clean', 2, 'King', 'Pool', 350),
('402', '402', 'Deluxe Suite', 4, 'Available', 'Vacant Clean', 4, 'King + Sofa Bed', 'Pool', 450),

-- Suites
('501', '501', 'Executive Suite', 5, 'Occupied', 'Occupied Clean', 4, 'King + 2 Queens', 'City', 600),
('502', '502', 'Presidential Suite', 5, 'Available', 'Vacant Clean', 6, '2 Kings', 'Panoramic', 1200),

-- Budget Rooms
('201', '201', 'Economy Room', 2, 'Available', 'Vacant Dirty', 2, 'Queen', 'Courtyard', 250),
('202', '202', 'Economy Room', 2, 'Out of Order', 'Maintenance', 2, 'Queen', 'Courtyard', 250);

-- ========================================
-- 4. HOTEL RESERVATIONS (Current & Upcoming)
-- ========================================

INSERT INTO `tabHotel Reservation` (`name`, `confirmation_number`, `status`, `guest`, `room_number`,
    `check_in_date`, `check_out_date`, `nights`, `nightly_rate`, `total_room_charges`, `total_tax`, `total_amount`,
    `adults`, `children`, `source`)
VALUES
-- Current guests
('RES-2025-00001', 'MRW-301-20251118', 'Checked In', 'John Smith', '301', '2025-11-16', '2025-11-20', 4, 179.00, 716.00, 85.92, 801.92, 1, 0, 'Direct'),
('RES-2025-00002', 'MRW-401-20251118', 'Checked In', 'Sarah Johnson', '401', '2025-11-17', '2025-11-22', 5, 229.00, 1145.00, 137.40, 1282.40, 2, 0, 'OTA'),
('RES-2025-00003', 'MRW-501-20251118', 'Checked In', 'Emily Davis', '501', '2025-11-15', '2025-11-25', 10, 399.00, 3990.00, 478.80, 4468.80, 2, 2, 'Direct'),

-- Upcoming reservations
('RES-2025-00004', 'MRW-302-20251120', 'Confirmed', 'Michael Chen', '302', '2025-11-20', '2025-11-23', 3, 179.00, 537.00, 64.44, 601.44, 1, 0, 'Direct'),
('RES-2025-00005', 'MRW-402-20251121', 'Confirmed', 'James Taylor', '402', '2025-11-21', '2025-11-24', 3, 289.00, 867.00, 104.04, 971.04, 2, 0, 'Web'),
('RES-2025-00006', 'MRW-502-20251125', 'Confirmed', 'Lisa Brown', '502', '2025-11-25', '2025-11-30', 5, 599.00, 2995.00, 359.40, 3354.40, 2, 0, 'Phone');

-- ========================================
-- 5. GUEST FOLIOS (Active Folios with Charges)
-- ========================================

INSERT INTO `tabGuest Folio` (`name`, `folio_number`, `status`, `guest`, `room_number`, `reservation`,
    `check_in_date`, `check_out_date`, `total_amount`, `outstanding_amount`)
VALUES
('FOL-2025-00001', 'FOL-00001', 'Open', 'John Smith', '301', 'RES-2025-00001', '2025-11-16', '2025-11-20', 1156.42, 1156.42),
('FOL-2025-00002', 'FOL-00002', 'Open', 'Sarah Johnson', '401', 'RES-2025-00002', '2025-11-17', '2025-11-22', 1634.90, 1634.90),
('FOL-2025-00003', 'FOL-00003', 'Open', 'Emily Davis', '501', 'RES-2025-00003', '2025-11-15', '2025-11-25', 5128.30, 2500.00);

-- Folio Line Items (Room charges + extras)
INSERT INTO `tabFolio Line Item` (`parent`, `parenttype`, `parentfield`, `item_type`, `description`, `amount`, `department`, `source_system`)
VALUES
-- John Smith (Room 301) - Business traveler
('FOL-2025-00001', 'Guest Folio', 'line_items', 'Room', 'Standard King - Night 1', 179.00, 'Front Desk', 'Reservation'),
('FOL-2025-00001', 'Guest Folio', 'line_items', 'Room', 'Standard King - Night 2', 179.00, 'Front Desk', 'Reservation'),
('FOL-2025-00001', 'Guest Folio', 'line_items', 'Room', 'Standard King - Night 3', 179.00, 'Front Desk', 'Reservation'),
('FOL-2025-00001', 'Guest Folio', 'line_items', 'Room', 'Standard King - Night 4', 179.00, 'Front Desk', 'Reservation'),
('FOL-2025-00001', 'Guest Folio', 'line_items', 'Food', 'Room Service Breakfast', 28.50, 'Restaurant', 'POS'),
('FOL-2025-00001', 'Guest Folio', 'line_items', 'Beverage', 'Minibar - 2 Sodas, 1 Beer', 18.00, 'Minibar', 'POS'),
('FOL-2025-00001', 'Guest Folio', 'line_items', 'Service', 'Business Center - Printing', 12.00, 'Business Center', 'POS'),
('FOL-2025-00001', 'Guest Folio', 'line_items', 'Activity', 'Gym Access (Premium)', 15.00, 'Fitness Center', 'POS'),
('FOL-2025-00001', 'Guest Folio', 'line_items', 'Service', 'Parking - Valet (2 days)', 60.00, 'Parking', 'POS'),
('FOL-2025-00001', 'Guest Folio', 'line_items', 'Food', 'Restaurant Dinner', 85.92, 'Restaurant', 'POS'),

-- Sarah Johnson (Room 401) - VIP Guest
('FOL-2025-00002', 'Guest Folio', 'line_items', 'Room', 'Deluxe King - Night 1', 229.00, 'Front Desk', 'Reservation'),
('FOL-2025-00002', 'Guest Folio', 'line_items', 'Room', 'Deluxe King - Night 2', 229.00, 'Front Desk', 'Reservation'),
('FOL-2025-00002', 'Guest Folio', 'line_items', 'Room', 'Deluxe King - Night 3', 229.00, 'Front Desk', 'Reservation'),
('FOL-2025-00002', 'Guest Folio', 'line_items', 'Room', 'Deluxe King - Night 4', 229.00, 'Front Desk', 'Reservation'),
('FOL-2025-00002', 'Guest Folio', 'line_items', 'Room', 'Deluxe King - Night 5', 229.00, 'Front Desk', 'Reservation'),
('FOL-2025-00002', 'Guest Folio', 'line_items', 'Service', 'Spa Treatment - Deep Tissue Massage', 150.00, 'Spa', 'POS'),
('FOL-2025-00002', 'Guest Folio', 'line_items', 'Food', 'In-Room Dining - 3 meals', 187.50, 'Restaurant', 'POS'),
('FOL-2025-00002', 'Guest Folio', 'line_items', 'Beverage', 'Wine from Restaurant', 68.40, 'Restaurant', 'POS'),
('FOL-2025-00002', 'Guest Folio', 'line_items', 'Service', 'Airport Transfer - Round Trip', 120.00, 'Concierge', 'POS'),

-- Emily Davis (Room 501) - Family Suite, Long Stay
('FOL-2025-00003', 'Guest Folio', 'line_items', 'Room', 'Executive Suite - Nights 1-10', 3990.00, 'Front Desk', 'Reservation'),
('FOL-2025-00003', 'Guest Folio', 'line_items', 'Food', 'Multiple Room Service Orders', 428.50, 'Restaurant', 'POS'),
('FOL-2025-00003', 'Guest Folio', 'line_items', 'Beverage', 'Minibar Charges (10 days)', 156.00, 'Minibar', 'POS'),
('FOL-2025-00003', 'Guest Folio', 'line_items', 'Activity', 'Kids Club - 5 days', 250.00, 'Recreation', 'POS'),
('FOL-2025-00003', 'Guest Folio', 'line_items', 'Service', 'Laundry Service', 78.80, 'Housekeeping', 'POS'),
('FOL-2025-00003', 'Guest Folio', 'line_items', 'Service', 'Parking - Extended Stay', 225.00, 'Parking', 'POS');

-- Partial Payments
INSERT INTO `tabFolio Payment` (`parent`, `parenttype`, `parentfield`, `payment_method`, `amount`, `transaction_id`)
VALUES
('FOL-2025-00003', 'Guest Folio', 'payments', 'Credit Card', 2500.00, 'AUTH-ABC123XYZ');

-- ========================================
-- 6. PARTY BUS FLEET DATA
-- ========================================

-- Party Buses (as "rooms")
INSERT INTO `tabHotel Room` (`name`, `room_number`, `room_type`, `floor`, `status`, `housekeeping_status`,
    `max_occupancy`, `square_feet`, `notes`)
VALUES
('BUS-01', 'BUS-01', 'Standard Party Bus', 1, 'Occupied', 'Occupied Clean', 20, 400, '20-passenger, LED lighting, sound system'),
('BUS-02', 'BUS-02', 'VIP Party Bus', 1, 'Available', 'Vacant Clean', 25, 450, '25-passenger, premium sound, dance pole, bar'),
('BUS-03', 'BUS-03', 'Luxury Party Bus', 1, 'Occupied', 'Occupied Clean', 30, 500, '30-passenger, leather seats, premium bar, karaoke'),
('BUS-04', 'BUS-04', 'Standard Party Bus', 1, 'Available', 'Vacant Clean', 20, 400, '20-passenger, LED lighting, sound system'),
('BUS-05', 'BUS-05', 'VIP Party Bus', 1, 'Occupied', 'Occupied Clean', 25, 450, '25-passenger, premium sound, dance pole, bar');

-- Party Bus Charters
INSERT INTO `tabHotel Reservation` (`name`, `confirmation_number`, `status`, `guest`, `room_number`,
    `check_in_date`, `check_out_date`, `nights`, `nightly_rate`, `total_room_charges`, `total_tax`, `total_amount`,
    `adults`, `source`, `special_requests`)
VALUES
('CHR-2025-00001', 'VIP-BUS01-20251118', 'Checked In', 'Mike Rodriguez', 'BUS-01', '2025-11-18', '2025-11-18', 1, 800.00, 800.00, 96.00, 896.00, 18, 'Phone', 'Bachelor party - 4 hour charter'),
('CHR-2025-00002', 'VIP-BUS03-20251118', 'Checked In', 'Jessica White', 'BUS-03', '2025-11-18', '2025-11-18', 1, 1200.00, 1200.00, 144.00, 1344.00, 25, 'Web', 'Birthday party - 6 hour charter, need bartender'),
('CHR-2025-00003', 'VIP-BUS05-20251118', 'Checked In', 'Amanda Green', 'BUS-05', '2025-11-18', '2025-11-18', 1, 1000.00, 1000.00, 120.00, 1120.00, 22, 'Direct', 'Corporate event - wine tour');

-- Party Bus Folios
INSERT INTO `tabGuest Folio` (`name`, `folio_number`, `status`, `guest`, `room_number`, `reservation`,
    `check_in_date`, `check_out_date`, `total_amount`, `outstanding_amount`)
VALUES
('FOL-2025-00101', 'BUS-00001', 'Open', 'Mike Rodriguez', 'BUS-01', 'CHR-2025-00001', '2025-11-18', '2025-11-18', 1246.00, 1246.00),
('FOL-2025-00102', 'BUS-00002', 'Open', 'Jessica White', 'BUS-03', 'CHR-2025-00002', '2025-11-18', '2025-11-18', 1894.50, 1894.50),
('FOL-2025-00103', 'BUS-00003', 'Open', 'Amanda Green', 'BUS-05', 'CHR-2025-00003', '2025-11-18', '2025-11-18', 1620.00, 1620.00);

-- Party Bus Charges (bar service, upgrades, etc.)
INSERT INTO `tabFolio Line Item` (`parent`, `parenttype`, `parentfield`, `item_type`, `description`, `amount`, `department`, `source_system`)
VALUES
-- Bus-01 (Bachelor Party)
('FOL-2025-00101', 'Guest Folio', 'line_items', 'Service', 'Standard Party Bus - 4 hours', 800.00, 'Fleet', 'Reservation'),
('FOL-2025-00101', 'Guest Folio', 'line_items', 'Beverage', 'Premium Bar Package - Beer & Shots', 250.00, 'Bar', 'POS'),
('FOL-2025-00101', 'Guest Folio', 'line_items', 'Service', 'Professional Bartender', 100.00, 'Staffing', 'POS'),

-- Bus-03 (Birthday Party)
('FOL-2025-00102', 'Guest Folio', 'line_items', 'Service', 'Luxury Party Bus - 6 hours', 1200.00, 'Fleet', 'Reservation'),
('FOL-2025-00102', 'Guest Folio', 'line_items', 'Beverage', 'Ultra Bar Package - Premium Spirits', 350.00, 'Bar', 'POS'),
('FOL-2025-00102', 'Guest Folio', 'line_items', 'Service', 'Professional Bartender + Assistant', 150.00, 'Staffing', 'POS'),
('FOL-2025-00102', 'Guest Folio', 'line_items', 'Service', 'DJ Service', 200.00, 'Entertainment', 'POS'),

-- Bus-05 (Corporate Wine Tour)
('FOL-2025-00103', 'Guest Folio', 'line_items', 'Service', 'VIP Party Bus - 5 hours', 1000.00, 'Fleet', 'Reservation'),
('FOL-2025-00103', 'Guest Folio', 'line_items', 'Beverage', 'Wine Tasting Package', 420.00, 'Bar', 'POS'),
('FOL-2025-00103', 'Guest Folio', 'line_items', 'Food', 'Gourmet Cheese & Charcuterie Board', 180.00, 'Catering', 'POS'),
('FOL-2025-00103', 'Guest Folio', 'line_items', 'Service', 'Wine Tour Guide', 200.00, 'Staffing', 'POS');

-- ========================================
-- 7. MARINA/BOAT RENTAL DATA
-- ========================================

-- Boats (as "rooms")
INSERT INTO `tabHotel Room` (`name`, `room_number`, `room_type`, `floor`, `status`, `housekeeping_status`,
    `max_occupancy`, `square_feet`, `notes`)
VALUES
('Sea Breeze', 'Sea Breeze', 'Pontoon Boat', 1, 'Occupied', 'Occupied Clean', 8, 200, '24ft pontoon, Bluetooth stereo, cooler'),
('Lady Diana', 'Lady Diana', 'Luxury Yacht', 1, 'Available', 'Vacant Clean', 12, 600, '45ft yacht, 2 bedrooms, full kitchen, captain available'),
('Sunset Cruiser', 'Sunset Cruiser', 'Sailboat', 1, 'Available', 'Vacant Clean', 6, 350, '32ft sailboat, experienced crew'),
('Wave Rider', 'Wave Rider', 'Fishing Charter', 1, 'Occupied', 'Occupied Clean', 6, 280, '28ft fishing boat, all equipment included');

-- Boat Charters
INSERT INTO `tabHotel Reservation` (`name`, `confirmation_number`, `status`, `guest`, `room_number`,
    `check_in_date`, `check_out_date`, `nights`, `nightly_rate`, `total_room_charges`, `total_tax`, `total_amount`,
    `adults`, `source`, `special_requests`)
VALUES
('CHR-2025-00201', 'MAR-BREEZE-001', 'Checked In', 'Robert Williams', 'Sea Breeze', '2025-11-18', '2025-11-20', 2, 300.00, 600.00, 72.00, 672.00, 6, 'Web', 'Family day on the water, need life jackets for kids'),
('CHR-2025-00202', 'MAR-WAVE-001', 'Checked In', 'David Anderson', 'Wave Rider', '2025-11-18', '2025-11-18', 1, 450.00, 450.00, 54.00, 504.00, 4, 'Phone', 'Deep sea fishing, half day');

-- Marina Folios
INSERT INTO `tabGuest Folio` (`name`, `folio_number`, `status`, `guest`, `room_number`, `reservation`,
    `check_in_date`, `check_out_date`, `total_amount`, `outstanding_amount`)
VALUES
('FOL-2025-00201', 'MAR-00001', 'Open', 'Robert Williams', 'Sea Breeze', 'CHR-2025-00201', '2025-11-18', '2025-11-20', 1052.00, 1052.00),
('FOL-2025-00202', 'MAR-00002', 'Open', 'David Anderson', 'Wave Rider', 'CHR-2025-00202', '2025-11-18', '2025-11-18', 759.00, 759.00);

-- Marina Charges (fuel, captain, equipment, etc.)
INSERT INTO `tabFolio Line Item` (`parent`, `parenttype`, `parentfield`, `item_type`, `description`, `amount`, `department`, `source_system`)
VALUES
-- Sea Breeze (Family Pontoon)
('FOL-2025-00201', 'Guest Folio', 'line_items', 'Service', 'Pontoon Rental - 2 days', 600.00, 'Marina', 'Reservation'),
('FOL-2025-00201', 'Guest Folio', 'line_items', 'Service', 'Fuel Charge', 180.00, 'Fuel Dock', 'POS'),
('FOL-2025-00201', 'Guest Folio', 'line_items', 'Retail', 'Life Jackets (4 kids)', 40.00, 'Pro Shop', 'POS'),
('FOL-2025-00201', 'Guest Folio', 'line_items', 'Retail', 'Fishing Gear Rental', 75.00, 'Pro Shop', 'POS'),
('FOL-2025-00201', 'Guest Folio', 'line_items', 'Food', 'Cooler with Ice + Snacks', 45.00, 'Marina Store', 'POS'),

-- Wave Rider (Fishing Charter)
('FOL-2025-00202', 'Guest Folio', 'line_items', 'Service', 'Fishing Charter - Half Day', 450.00, 'Marina', 'Reservation'),
('FOL-2025-00202', 'Guest Folio', 'line_items', 'Service', 'Fuel Surcharge', 85.00, 'Fuel Dock', 'POS'),
('FOL-2025-00202', 'Guest Folio', 'line_items', 'Service', 'Captain Gratuity', 90.00, 'Crew', 'POS'),
('FOL-2025-00202', 'Guest Folio', 'line_items', 'Retail', 'Live Bait', 45.00, 'Bait Shop', 'POS'),
('FOL-2025-00202', 'Guest Folio', 'line_items', 'Food', 'Lunch Box (4 people)', 60.00, 'Marina Cafe', 'POS');

-- ========================================
-- 8. RV PARK DATA
-- ========================================

-- RV Sites (as "rooms")
INSERT INTO `tabHotel Room` (`name`, `room_number`, `room_type`, `floor`, `status`, `housekeeping_status`,
    `max_occupancy`, `square_feet`, `notes`)
VALUES
('SITE-01', 'SITE-01', 'Standard RV Site', 1, 'Occupied', 'Occupied Clean', 6, 400, '30A hookup, water, sewer'),
('SITE-42', 'SITE-42', 'Premium RV Site', 1, 'Occupied', 'Occupied Clean', 8, 500, '50A hookup, water, sewer, cable TV, wifi'),
('SITE-18', 'SITE-18', 'Pull-Through Site', 1, 'Available', 'Vacant Clean', 6, 450, '50A hookup, water, sewer, easy access'),
('TENT-5', 'TENT-5', 'Tent Site', 1, 'Available', 'Vacant Clean', 4, 300, 'Picnic table, fire ring');

-- RV Park Reservations
INSERT INTO `tabHotel Reservation` (`name`, `confirmation_number`, `status`, `guest`, `room_number`,
    `check_in_date`, `check_out_date`, `nights`, `nightly_rate`, `total_room_charges`, `total_tax`, `total_amount`,
    `adults`, `children`, `source`)
VALUES
('RES-2025-01001', 'RV-SITE01-001', 'Checked In', 'Robert Williams', 'SITE-01', '2025-11-15', '2025-11-22', 7, 45.00, 315.00, 37.80, 352.80, 2, 2, 'Web'),
('RES-2025-01002', 'RV-SITE42-001', 'Checked In', 'Jennifer Martinez', 'SITE-42', '2025-11-16', '2025-11-20', 4, 65.00, 260.00, 31.20, 291.20, 2, 0, 'Phone');

-- RV Park Folios
INSERT INTO `tabGuest Folio` (`name`, `folio_number`, `status`, `guest`, `room_number`, `reservation`,
    `check_in_date`, `check_out_date`, `total_amount`, `outstanding_amount`)
VALUES
('FOL-2025-01001', 'RV-00001', 'Open', 'Robert Williams', 'SITE-01', 'RES-2025-01001', '2025-11-15', '2025-11-22', 547.80, 547.80),
('FOL-2025-01002', 'RV-00002', 'Open', 'Jennifer Martinez', 'SITE-42', 'RES-2025-01002', '2025-11-16', '2025-11-20', 423.70, 423.70);

-- RV Park Charges (firewood, propane, store, etc.)
INSERT INTO `tabFolio Line Item` (`parent`, `parenttype`, `parentfield`, `item_type`, `description`, `amount`, `department`, `source_system`)
VALUES
-- Site 01 (Family with kids)
('FOL-2025-01001', 'Guest Folio', 'line_items', 'Service', 'RV Site - 7 nights', 315.00, 'RV Park', 'Reservation'),
('FOL-2025-01001', 'Guest Folio', 'line_items', 'Retail', 'Firewood (4 bundles)', 32.00, 'Camp Store', 'POS'),
('FOL-2025-01001', 'Guest Folio', 'line_items', 'Retail', 'Propane Refill (20lb)', 28.00, 'Camp Store', 'POS'),
('FOL-2025-01001', 'Guest Folio', 'line_items', 'Retail', 'Camp Store Purchases', 67.00, 'Camp Store', 'POS'),
('FOL-2025-01001', 'Guest Folio', 'line_items', 'Service', 'Laundry', 18.00, 'Laundry', 'POS'),
('FOL-2025-01001', 'Guest Folio', 'line_items', 'Activity', 'Bike Rentals (2 kids, 2 days)', 40.00, 'Recreation', 'POS'),

-- Site 42 (Couple)
('FOL-2025-01002', 'Guest Folio', 'line_items', 'Service', 'Premium RV Site - 4 nights', 260.00, 'RV Park', 'Reservation'),
('FOL-2025-01002', 'Guest Folio', 'line_items', 'Retail', 'Firewood (2 bundles)', 16.00, 'Camp Store', 'POS'),
('FOL-2025-01002', 'Guest Folio', 'line_items', 'Retail', 'S'mores Kit', 12.50, 'Camp Store', 'POS'),
('FOL-2025-01002', 'Guest Folio', 'line_items', 'Service', 'WiFi Upgrade (Premium)', 25.00, 'Office', 'POS'),
('FOL-2025-01002', 'Guest Folio', 'line_items', 'Activity', 'Kayak Rental', 45.00, 'Recreation', 'POS'),
('FOL-2025-01002', 'Guest Folio', 'line_items', 'Retail', 'Ice (3 bags)', 9.00, 'Camp Store', 'POS');

-- ========================================
-- 9. EVENT VENUE DATA
-- ========================================

-- Event Spaces (as "rooms")
INSERT INTO `tabHotel Room` (`name`, `room_number`, `room_type`, `floor`, `status`, `housekeeping_status`,
    `max_occupancy`, `square_feet`, `notes`)
VALUES
('Grand Ballroom', 'Grand Ballroom', 'Premium Ballroom', 1, 'Occupied', 'Occupied Clean', 300, 5000, 'Crystal chandeliers, stage, A/V included'),
('Rooftop Garden', 'Rooftop Garden', 'Outdoor Space', 5, 'Available', 'Vacant Clean', 150, 3000, 'Garden setting, city views, tent available'),
('Oak Room', 'Oak Room', 'Conference Room', 2, 'Available', 'Vacant Clean', 50, 800, 'Board room style, projector, catering kitchen');

-- Event Bookings
INSERT INTO `tabHotel Reservation` (`name`, `confirmation_number`, `status`, `guest`, `room_number`,
    `check_in_date`, `check_out_date`, `nights`, `nightly_rate`, `total_room_charges`, `total_tax`, `total_amount`,
    `adults`, `source`, `special_requests`)
VALUES
('EVT-2025-00001', 'GRB-WED-001', 'Checked In', 'Amanda Green', 'Grand Ballroom', '2025-11-18', '2025-11-18', 1, 5000.00, 5000.00, 600.00, 5600.00, 250, 'Direct', 'Wedding reception, need white linens and uplighting');

-- Event Venue Folios
INSERT INTO `tabGuest Folio` (`name`, `folio_number`, `status`, `guest`, `room_number`, `reservation`,
    `check_in_date`, `check_out_date`, `total_amount`, `outstanding_amount`)
VALUES
('FOL-2025-02001', 'EVT-00001', 'Open', 'Amanda Green', 'Grand Ballroom', 'EVT-2025-00001', '2025-11-18', '2025-11-18', 13420.00, 13420.00);

-- Event Charges (catering, upgrades, etc.)
INSERT INTO `tabFolio Line Item` (`parent`, `parenttype`, `parentfield`, `item_type`, `description`, `amount`, `department`, `source_system`)
VALUES
('FOL-2025-02001', 'Guest Folio', 'line_items', 'Service', 'Grand Ballroom Rental - Wedding', 5000.00, 'Venue', 'Reservation'),
('FOL-2025-02001', 'Guest Folio', 'line_items', 'Food', 'Plated Dinner Service (250 guests)', 6250.00, 'Catering', 'POS'),
('FOL-2025-02001', 'Guest Folio', 'line_items', 'Beverage', 'Premium Open Bar (5 hours)', 2500.00, 'Bar', 'POS'),
('FOL-2025-02001', 'Guest Folio', 'line_items', 'Service', 'Uplighting Package', 450.00, 'A/V', 'POS'),
('FOL-2025-02001', 'Guest Folio', 'line_items', 'Service', 'White Linen Upgrade', 375.00, 'Decor', 'POS'),
('FOL-2025-02001', 'Guest Folio', 'line_items', 'Service', 'Event Coordinator (8 hours)', 640.00, 'Staffing', 'POS'),
('FOL-2025-02001', 'Guest Folio', 'line_items', 'Service', 'Valet Parking (250 cars)', 875.00, 'Parking', 'POS');

-- NOTE: For remaining venue types (Cruise Ship, Airline, Limo, Theater, Ski Resort, etc.),
-- the same pattern applies. Create "rooms" (units), reservations, folios, and line items
-- with appropriate terminology and realistic charges for each industry.

-- This SQL provides comprehensive realistic data for the most common venue types.
-- Additional venue types can be added following the same pattern.

COMMIT;

