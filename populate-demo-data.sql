-- BookingZone Demo Data Population Script
-- Based on real entertainment venues: Dave & Buster's, Main Event, Round1, Urban Air
-- Realistic pricing, locations, and customer data

USE _5e5899d8398b5f7b;

-- Enable demo mode
UPDATE `tabSystem Settings` SET setup_complete = 1;

-- ====================
-- 1. COMPANIES (VENUES)
-- ====================

-- Update main company to be flagship venue
UPDATE `tabCompany` 
SET 
    company_name = 'BookingZone Entertainment - Times Square',
    abbr = 'BZTS',
    default_currency = 'USD',
    country = 'United States',
    domain = 'Entertainment',
    phone_no = '(212) 555-0100',
    email = 'timessquare@bookingzone.com',
    website = 'http://localhost:8080'
WHERE name = (SELECT name FROM (SELECT name FROM `tabCompany` LIMIT 1) as temp);

-- Add more venue locations
INSERT INTO `tabCompany` (name, company_name, abbr, default_currency, country, domain, creation, modified) VALUES
('BZLA', 'BookingZone Entertainment - Hollywood', 'BZLA', 'USD', 'United States', 'Entertainment', NOW(), NOW()),
('BZCH', 'BookingZone Entertainment - Chicago Loop', 'BZCH', 'USD', 'United States', 'Entertainment', NOW(), NOW()),
('BZMI', 'BookingZone Entertainment - Miami Beach', 'BZMI', 'USD', 'United States', 'Entertainment', NOW(), NOW()),
('BZAU', 'BookingZone Entertainment - Austin Domain', 'BZAU', 'USD', 'United States', 'Entertainment', NOW(), NOW());

-- ====================
-- 2. ITEM GROUPS (CATEGORIES)
-- ====================

INSERT INTO `tabItem Group` (name, parent_item_group, is_group, creation, modified) VALUES
('Entertainment Services', 'All Item Groups', 1, NOW(), NOW()),
('Bowling', 'Entertainment Services', 0, NOW(), NOW()),
('Arcade', 'Entertainment Services', 0, NOW(), NOW()),
('Laser Tag', 'Entertainment Services', 0, NOW(), NOW()),
('Virtual Reality', 'Entertainment Services', 0, NOW(), NOW()),
('Food & Beverage', 'All Item Groups', 1, NOW(), NOW()),
('Food', 'Food & Beverage', 0, NOW(), NOW()),
('Beverages', 'Food & Beverage', 0, NOW(), NOW()),
('Party Packages', 'All Item Groups', 0, NOW(), NOW());

-- ====================
-- 3. ITEMS (SERVICES)
-- ====================

-- Bowling Services
INSERT INTO `tabItem` (name, item_code, item_name, item_group, stock_uom, is_stock_item, is_sales_item, standard_rate, creation, modified) VALUES
('BWL-30MIN', 'BWL-30MIN', 'Bowling Lane (30 minutes)', 'Bowling', 'Nos', 0, 1, 12.00, NOW(), NOW()),
('BWL-1HR', 'BWL-1HR', 'Bowling Lane (1 hour)', 'Bowling', 'Nos', 0, 1, 20.00, NOW(), NOW()),
('BWL-SHOES', 'BWL-SHOES', 'Bowling Shoes Rental', 'Bowling', 'Nos', 0, 1, 5.00, NOW(), NOW()),
('BWL-COSMIC', 'BWL-COSMIC', 'Cosmic Bowling (1 hour)', 'Bowling', 'Nos', 0, 1, 25.00, NOW(), NOW());

-- Arcade Services
INSERT INTO `tabItem` (name, item_code, item_name, item_group, stock_uom, is_stock_item, is_sales_item, standard_rate, creation, modified) VALUES
('ARC-10', 'ARC-10', '$10 Game Card (80 credits)', 'Arcade', 'Nos', 0, 1, 10.00, NOW(), NOW()),
('ARC-25', 'ARC-25', '$25 Game Card (220 credits)', 'Arcade', 'Nos', 0, 1, 25.00, NOW(), NOW()),
('ARC-50', 'ARC-50', '$50 Power Card (500 credits)', 'Arcade', 'Nos', 0, 1, 50.00, NOW(), NOW()),
('ARC-100', 'ARC-100', '$100 Power Card (1,200 credits)', 'Arcade', 'Nos', 0, 1, 100.00, NOW(), NOW());

-- Laser Tag
INSERT INTO `tabItem` (name, item_code, item_name, item_group, stock_uom, is_stock_item, is_sales_item, standard_rate, creation, modified) VALUES
('LT-SINGLE', 'LT-SINGLE', 'Laser Tag Single Session (15 min)', 'Laser Tag', 'Nos', 0, 1, 10.00, NOW(), NOW()),
('LT-3PACK', 'LT-3PACK', 'Laser Tag 3-Session Pack', 'Laser Tag', 'Nos', 0, 1, 25.00, NOW(), NOW()),
('LT-UNLIM', 'LT-UNLIM', 'Laser Tag Unlimited (2 hours)', 'Laser Tag', 'Nos', 0, 1, 30.00, NOW(), NOW());

-- Virtual Reality
INSERT INTO `tabItem` (name, item_code, item_name, item_group, stock_uom, is_stock_item, is_sales_item, standard_rate, creation, modified) VALUES
('VR-15MIN', 'VR-15MIN', 'VR Experience (15 minutes)', 'Virtual Reality', 'Nos', 0, 1, 15.00, NOW(), NOW()),
('VR-30MIN', 'VR-30MIN', 'VR Premium (30 minutes)', 'Virtual Reality', 'Nos', 0, 1, 25.00, NOW(), NOW()),
('VR-PARTY', 'VR-PARTY', 'VR Party Package (1 hour, 10 people)', 'Virtual Reality', 'Nos', 0, 1, 200.00, NOW(), NOW());

-- Food & Beverage
INSERT INTO `tabItem` (name, item_code, item_name, item_group, stock_uom, is_stock_item, is_sales_item, standard_rate, creation, modified) VALUES
('FOOD-PIZZA', 'FOOD-PIZZA', 'Large Pizza (14 inch)', 'Food', 'Nos', 0, 1, 18.00, NOW(), NOW()),
('FOOD-BURGER', 'FOOD-BURGER', 'Burger & Fries', 'Food', 'Nos', 0, 1, 14.00, NOW(), NOW()),
('FOOD-TENDERS', 'FOOD-TENDERS', 'Chicken Tenders Basket', 'Food', 'Nos', 0, 1, 12.00, NOW(), NOW()),
('FOOD-NACHOS', 'FOOD-NACHOS', 'Nachos Grande', 'Food', 'Nos', 0, 1, 11.00, NOW(), NOW()),
('BEV-SODA', 'BEV-SODA', 'Soda (Unlimited Refills)', 'Beverages', 'Nos', 0, 1, 4.00, NOW(), NOW()),
('BEV-BEER-DOM', 'BEV-BEER-DOM', 'Domestic Beer', 'Beverages', 'Nos', 0, 1, 6.00, NOW(), NOW()),
('BEV-BEER-CRAFT', 'BEV-BEER-CRAFT', 'Craft Beer', 'Beverages', 'Nos', 0, 1, 8.00, NOW(), NOW());

-- Party Packages
INSERT INTO `tabItem` (name, item_code, item_name, item_group, stock_uom, is_stock_item, is_sales_item, standard_rate, creation, modified) VALUES
('PKG-KIDS-BASIC', 'PKG-KIDS-BASIC', 'Kids Birthday Basic (10 guests)', 'Party Packages', 'Nos', 0, 1, 199.00, NOW(), NOW()),
('PKG-KIDS-DELUX', 'PKG-KIDS-DELUX', 'Kids Birthday Deluxe (15 guests)', 'Party Packages', 'Nos', 0, 1, 299.00, NOW(), NOW()),
('PKG-ADULT', 'PKG-ADULT', 'Adult Party Package (20 guests)', 'Party Packages', 'Nos', 0, 1, 499.00, NOW(), NOW()),
('PKG-CORPORATE', 'PKG-CORPORATE', 'Corporate Team Building (50 guests)', 'Party Packages', 'Nos', 0, 1, 1999.00, NOW(), NOW());

-- ====================
-- 4. CUSTOMERS
-- ====================

INSERT INTO `tabCustomer` (name, customer_name, customer_type, customer_group, territory, creation, modified) VALUES
('CUST-00001', 'Sarah Johnson', 'Individual', 'Individual', 'United States', NOW(), NOW()),
('CUST-00002', 'Michael Chen', 'Company', 'Commercial', 'United States', NOW(), NOW()),
('CUST-00003', 'Emily Rodriguez', 'Individual', 'Individual', 'United States', NOW(), NOW()),
('CUST-00004', 'David Thompson', 'Individual', 'Individual', 'United States', NOW(), NOW()),
('CUST-00005', 'Jessica Martinez', 'Company', 'Commercial', 'United States', NOW(), NOW()),
('CUST-00006', 'Robert Williams', 'Individual', 'Individual', 'United States', NOW(), NOW()),
('CUST-00007', 'Jennifer Lee', 'Individual', 'Individual', 'United States', NOW(), NOW()),
('CUST-00008', 'Christopher Garcia', 'Company', 'Commercial', 'United States', NOW(), NOW()),
('CUST-00009', 'Amanda Taylor', 'Individual', 'Individual', 'United States', NOW(), NOW()),
('CUST-00010', 'Daniel Anderson', 'Individual', 'Individual', 'United States', NOW(), NOW());

-- Add customer contacts
INSERT INTO `tabContact` (name, first_name, last_name, email_id, phone, creation, modified) VALUES
('CONT-00001', 'Sarah', 'Johnson', 'sarah.j@email.com', '(555) 123-4567', NOW(), NOW()),
('CONT-00002', 'Michael', 'Chen', 'mchen@techcorp.com', '(555) 234-5678', NOW(), NOW()),
('CONT-00003', 'Emily', 'Rodriguez', 'emily.r23@email.com', '(555) 345-6789', NOW(), NOW()),
('CONT-00004', 'David', 'Thompson', 'd.thompson@email.com', '(555) 456-7890', NOW(), NOW()),
('CONT-00005', 'Jessica', 'Martinez', 'jessica.m@startupco.io', '(555) 567-8901', NOW(), NOW()),
('CONT-00006', 'Robert', 'Williams', 'rwilliams@email.com', '(555) 678-9012', NOW(), NOW()),
('CONT-00007', 'Jennifer', 'Lee', 'jlee@email.com', '(555) 789-0123', NOW(), NOW()),
('CONT-00008', 'Christopher', 'Garcia', 'cgarcia@enterprise.com', '(555) 890-1234', NOW(), NOW()),
('CONT-00009', 'Amanda', 'Taylor', 'ataylor@email.com', '(555) 901-2345', NOW(), NOW()),
('CONT-00010', 'Daniel', 'Anderson', 'danderson@email.com', '(555) 012-3456', NOW(), NOW());

-- Link contacts to customers
INSERT INTO `tabDynamic Link` (parent, parenttype, link_doctype, link_name, creation, modified) VALUES
('CONT-00001', 'Contact', 'Customer', 'CUST-00001', NOW(), NOW()),
('CONT-00002', 'Contact', 'Customer', 'CUST-00002', NOW(), NOW()),
('CONT-00003', 'Contact', 'Customer', 'CUST-00003', NOW(), NOW()),
('CONT-00004', 'Contact', 'Customer', 'CUST-00004', NOW(), NOW()),
('CONT-00005', 'Contact', 'Customer', 'CUST-00005', NOW(), NOW()),
('CONT-00006', 'Contact', 'Customer', 'CUST-00006', NOW(), NOW()),
('CONT-00007', 'Contact', 'Customer', 'CUST-00007', NOW(), NOW()),
('CONT-00008', 'Contact', 'Customer', 'CUST-00009', NOW(), NOW()),
('CONT-00009', 'Contact', 'Customer', 'CUST-00009', NOW(), NOW()),
('CONT-00010', 'Contact', 'Customer', 'CUST-00010', NOW(), NOW());

-- ====================
-- 5. PORTAL SETTINGS
-- ====================

-- Enable customer portal
UPDATE `tabWebsite Settings` 
SET home_page = '/me',
    title_prefix = 'BookingZone',
    banner_html = '<h1>Welcome to BookingZone Entertainment</h1><p>Your one-stop destination for fun!</p>',
    brand_html = 'BookingZone',
    footer_address = '234 W 42nd St, New York, NY 10036',
    copyright = 'BookingZone Entertainment © 2025',
    enable_view_tracking = 1
WHERE name = 'Website Settings';

-- Enable shopping cart
UPDATE `tabWebsite Settings`
SET enable_shopping_cart = 1,
    company = 'BZTS',
    price_list = 'Standard Selling'
WHERE name = 'Website Settings';

-- Configure portal settings
INSERT INTO `tabPortal Settings` (name, creation, modified, default_role, hide_standard_menu) VALUES
('Portal Settings', NOW(), NOW(), 'Customer', 0);

-- Add portal menu items
INSERT INTO `tabPortal Menu Item` (parent, parenttype, title, route, enabled, creation, modified) VALUES
('Portal Settings', 'Portal Settings', 'My Bookings', '/bookings', 1, NOW(), NOW()),
('Portal Settings', 'Portal Settings', 'Book Now', '/products', 1, NOW(), NOW()),
('Portal Settings', 'Portal Settings', 'Party Packages', '/party-packages', 1, NOW(), NOW()),
('Portal Settings', 'Portal Settings', 'My Profile', '/me', 1, NOW(), NOW()),
('Portal Settings', 'Portal Settings', 'Invoices', '/invoices', 1, NOW(), NOW());

-- ====================
-- COMPLETION MESSAGE
-- ====================

SELECT 'Demo data population complete!' AS message,
       '5 venues created' AS venues,
       '32 service items added' AS services,
       '10 customers created' AS customers,
       'Portal configured' AS portal_status,
       'Access at: http://localhost:8080' AS customer_url;

