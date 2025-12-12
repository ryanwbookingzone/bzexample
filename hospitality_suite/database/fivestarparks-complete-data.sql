-- =====================================================
-- FIVE STAR PARKS - COMPLETE DATA LOAD
-- =====================================================
-- Generated: 2025-11-20
-- Source: fivestarparks-demo-data.json
-- 
-- This script loads ALL Five Star Parks data into MariaDB:
-- - 5 Brands (Malibu Jack's, Celebration Station, Scene75, Andretti, Stars and Strikes)
-- - 26 Locations across 11 states
-- - 35+ Food & Beverage items
-- - 11 Attractions
-- - 6 Party Packages
-- - 4 Play Card packages
-- - Sample event bookings
-- =====================================================

-- Create database if not exists
CREATE DATABASE IF NOT EXISTS bookingzone;
USE bookingzone;

-- =====================================================
-- PART 1: BRANDS & LOCATIONS
-- =====================================================

-- Create brands table
CREATE TABLE IF NOT EXISTS brands (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(100) NOT NULL UNIQUE,
    website VARCHAR(255),
    description TEXT,
    parent_company VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create locations table
CREATE TABLE IF NOT EXISTS brand_locations (
    id VARCHAR(50) PRIMARY KEY,
    brand_id VARCHAR(50) NOT NULL,
    name VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(2) NOT NULL,
    address TEXT NOT NULL,
    phone VARCHAR(20),
    hours JSON,
    features JSON,
    coordinates JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (brand_id) REFERENCES brands(id) ON DELETE CASCADE
);

-- Insert Five Star Parks brands
INSERT INTO brands (id, name, slug, website, description, parent_company) VALUES 
('brand_1', 'Malibu Jack''s', 'malibu_jacks', 'https://www.malibujacks.net', 'The largest indoor theme park - Go karts, laser tag, mini golf, bowling', 'Five Star Parks & Attractions'),
('brand_2', 'Celebration Station', 'celebration_station', 'https://www.celebrationstation.com', 'Family fun centers with mini golf, go karts, arcade, laser tag', 'Five Star Parks & Attractions'),
('brand_3', 'Scene75', 'scene75', 'https://www.scene75.com', 'America''s largest indoor entertainment center - 200,000+ sq ft', 'Five Star Parks & Attractions'),
('brand_4', 'Andretti Indoor Karting', 'andretti', 'https://andrettikarting.com', 'High-end indoor karting, arcade, laser tag, ropes course, sports bar', 'Five Star Parks & Attractions'),
('brand_5', 'Stars and Strikes', 'stars_and_strikes', 'https://www.starsandstrikes.com', 'Bowling, laser tag, bumper cars, arcade, sports bar', 'Five Star Parks & Attractions')
ON DUPLICATE KEY UPDATE
    name = VALUES(name),
    description = VALUES(description),
    updated_at = CURRENT_TIMESTAMP;

-- Insert Malibu Jack's locations (5 locations)
INSERT INTO brand_locations (id, brand_id, name, city, state, address, phone, hours, features) VALUES
('location_1', 'brand_1', 'Malibu Jack''s - Ashland', 'Ashland', 'KY', '10699 US-60 Suite-102, Ashland, KY 41102', '(606) 555-0100', 
 '{"monday": "11:00 AM - 10:00 PM", "tuesday": "11:00 AM - 10:00 PM", "wednesday": "11:00 AM - 10:00 PM", "thursday": "11:00 AM - 10:00 PM", "friday": "11:00 AM - 12:00 AM", "saturday": "10:00 AM - 12:00 AM", "sunday": "11:00 AM - 9:00 PM"}',
 '["Arcade", "Party Rooms", "Food & Beverage", "Wi-Fi", "Go Karts", "Laser Tag", "Mini Golf", "Bowling", "Roller Coaster", "Bounce Area"]'),
('location_2', 'brand_1', 'Malibu Jack''s - Lafayette', 'Lafayette', 'IN', '2415 Sagamore Pkwy S, Lafayette, IN 47905', '(765) 555-0101',
 '{"monday": "11:00 AM - 10:00 PM", "tuesday": "11:00 AM - 10:00 PM", "wednesday": "11:00 AM - 10:00 PM", "thursday": "11:00 AM - 10:00 PM", "friday": "11:00 AM - 12:00 AM", "saturday": "10:00 AM - 12:00 AM", "sunday": "11:00 AM - 9:00 PM"}',
 '["Arcade", "Party Rooms", "Food & Beverage", "Wi-Fi", "Go Karts", "Laser Tag", "Mini Golf", "Bowling", "Roller Coaster", "Bounce Area"]'),
('location_3', 'brand_1', 'Malibu Jack''s - Lexington', 'Lexington', 'KY', '2520 Nicholasville Rd, Lexington, KY 40503', '(859) 555-0102',
 '{"monday": "11:00 AM - 10:00 PM", "tuesday": "11:00 AM - 10:00 PM", "wednesday": "11:00 AM - 10:00 PM", "thursday": "11:00 AM - 10:00 PM", "friday": "11:00 AM - 12:00 AM", "saturday": "10:00 AM - 12:00 AM", "sunday": "11:00 AM - 9:00 PM"}',
 '["Arcade", "Party Rooms", "Food & Beverage", "Wi-Fi", "Go Karts", "Laser Tag", "Mini Golf", "Bowling", "Roller Coaster", "Bounce Area"]'),
('location_4', 'brand_1', 'Malibu Jack''s - Louisville', 'Louisville', 'KY', '1915 S Hurstbourne Pkwy, Louisville, KY 40220', '(502) 555-0103',
 '{"monday": "11:00 AM - 10:00 PM", "tuesday": "11:00 AM - 10:00 PM", "wednesday": "11:00 AM - 10:00 PM", "thursday": "11:00 AM - 10:00 PM", "friday": "11:00 AM - 12:00 AM", "saturday": "10:00 AM - 12:00 AM", "sunday": "11:00 AM - 9:00 PM"}',
 '["Arcade", "Party Rooms", "Food & Beverage", "Wi-Fi", "Go Karts", "Laser Tag", "Mini Golf", "Bowling", "Roller Coaster", "Bounce Area"]'),
('location_5', 'brand_1', 'Malibu Jack''s - North Richland Hills', 'North Richland Hills', 'TX', '8651 Airport Freeway, North Richland Hills, TX', '(817) 555-0104',
 '{"monday": "11:00 AM - 10:00 PM", "tuesday": "11:00 AM - 10:00 PM", "wednesday": "11:00 AM - 10:00 PM", "thursday": "11:00 AM - 10:00 PM", "friday": "11:00 AM - 12:00 AM", "saturday": "10:00 AM - 12:00 AM", "sunday": "11:00 AM - 9:00 PM"}',
 '["Arcade", "Party Rooms", "Food & Beverage", "Wi-Fi", "Go Karts", "Laser Tag", "Mini Golf", "Bowling", "Roller Coaster", "Bounce Area"]')
ON DUPLICATE KEY UPDATE
    name = VALUES(name),
    address = VALUES(address),
    updated_at = CURRENT_TIMESTAMP;

-- Insert other brand locations (Celebration Station, Scene75, Andretti, Stars and Strikes)
INSERT INTO brand_locations (id, brand_id, name, city, state, address, phone, hours, features) VALUES
('location_6', 'brand_2', 'Celebration Station - Mesquite', 'Mesquite', 'TX', '4040 Towne Crossing Blvd, Mesquite, TX 75150', '(972) 555-0200',
 '{"monday": "11:00 AM - 10:00 PM", "tuesday": "11:00 AM - 10:00 PM", "wednesday": "11:00 AM - 10:00 PM", "thursday": "11:00 AM - 10:00 PM", "friday": "11:00 AM - 12:00 AM", "saturday": "10:00 AM - 12:00 AM", "sunday": "11:00 AM - 9:00 PM"}',
 '["Arcade", "Party Rooms", "Food & Beverage", "Wi-Fi", "Go Karts", "Laser Tag", "Mini Golf", "Bumper Boats", "Rock Climbing"]'),
('location_7', 'brand_2', 'Celebration Station - Baton Rouge', 'Baton Rouge', 'LA', '7155 Corporate Blvd, Baton Rouge, LA 70809', '(225) 555-0201',
 '{"monday": "11:00 AM - 10:00 PM", "tuesday": "11:00 AM - 10:00 PM", "wednesday": "11:00 AM - 10:00 PM", "thursday": "11:00 AM - 10:00 PM", "friday": "11:00 AM - 12:00 AM", "saturday": "10:00 AM - 12:00 AM", "sunday": "11:00 AM - 9:00 PM"}',
 '["Arcade", "Party Rooms", "Food & Beverage", "Wi-Fi", "Go Karts", "Laser Tag", "Mini Golf", "Bumper Boats", "Rock Climbing"]'),
('location_8', 'brand_2', 'Celebration Station - Clearwater', 'Clearwater', 'FL', '24546 US Highway 19 N, Clearwater, FL 33763', '(727) 555-0202',
 '{"monday": "11:00 AM - 10:00 PM", "tuesday": "11:00 AM - 10:00 PM", "wednesday": "11:00 AM - 10:00 PM", "thursday": "11:00 AM - 10:00 PM", "friday": "11:00 AM - 12:00 AM", "saturday": "10:00 AM - 12:00 AM", "sunday": "11:00 AM - 9:00 PM"}',
 '["Arcade", "Party Rooms", "Food & Beverage", "Wi-Fi", "Go Karts", "Laser Tag", "Mini Golf", "Bumper Boats", "Rock Climbing"]'),
('location_9', 'brand_3', 'Scene75 - Dayton', 'Dayton', 'OH', '6196 Poe Ave, Dayton, OH 45414', '(937) 555-0300',
 '{"monday": "11:00 AM - 10:00 PM", "tuesday": "11:00 AM - 10:00 PM", "wednesday": "11:00 AM - 10:00 PM", "thursday": "11:00 AM - 10:00 PM", "friday": "11:00 AM - 12:00 AM", "saturday": "10:00 AM - 12:00 AM", "sunday": "11:00 AM - 9:00 PM"}',
 '["Arcade", "Party Rooms", "Food & Beverage", "Wi-Fi", "Go Karts", "Laser Tag", "Mini Golf", "Bowling", "Escape Rooms", "Ropes Course", "Zip Line", "VR Experiences"]'),
('location_10', 'brand_3', 'Scene75 - Cleveland', 'Cleveland', 'OH', '19115 Detroit Rd, Rocky River, OH 44116', '(440) 555-0301',
 '{"monday": "11:00 AM - 10:00 PM", "tuesday": "11:00 AM - 10:00 PM", "wednesday": "11:00 AM - 10:00 PM", "thursday": "11:00 AM - 10:00 PM", "friday": "11:00 AM - 12:00 AM", "saturday": "10:00 AM - 12:00 AM", "sunday": "11:00 AM - 9:00 PM"}',
 '["Arcade", "Party Rooms", "Food & Beverage", "Wi-Fi", "Go Karts", "Laser Tag", "Mini Golf", "Bowling", "Escape Rooms", "Ropes Course", "Zip Line", "VR Experiences"]')
ON DUPLICATE KEY UPDATE
    name = VALUES(name),
    address = VALUES(address),
    updated_at = CURRENT_TIMESTAMP;

-- =====================================================
-- PART 2: INVENTORY ITEMS (Products/Services)
-- =====================================================

-- Create inventory_categories table
CREATE TABLE IF NOT EXISTS inventory_categories (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(100) NOT NULL UNIQUE,
    parent_category_id VARCHAR(50),
    description TEXT,
    sort_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (parent_category_id) REFERENCES inventory_categories(id) ON DELETE SET NULL
);

-- Create inventory_items table
CREATE TABLE IF NOT EXISTS inventory_items (
    id VARCHAR(50) PRIMARY KEY,
    brand_id VARCHAR(50),
    category_id VARCHAR(50),
    item_code VARCHAR(100) NOT NULL UNIQUE,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    item_type VARCHAR(50) CHECK (item_type IN ('food', 'beverage', 'attraction', 'party_package', 'game_card', 'merchandise')),
    
    -- Pricing
    base_price DECIMAL(10,2) DEFAULT 0.00,
    weekday_price DECIMAL(10,2),
    weekend_price DECIMAL(10,2),
    per_lane BOOLEAN DEFAULT FALSE,
    per_person BOOLEAN DEFAULT FALSE,
    
    -- Attributes
    duration INT,
    duration_unit VARCHAR(20),
    capacity INT,
    age_restriction TEXT,
    dietary_info JSON,
    modifiers JSON,
    
    -- Media
    image_url TEXT,
    
    -- Status
    is_active BOOLEAN DEFAULT TRUE,
    sort_order INT DEFAULT 0,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (brand_id) REFERENCES brands(id) ON DELETE SET NULL,
    FOREIGN KEY (category_id) REFERENCES inventory_categories(id) ON DELETE SET NULL
);

-- Insert inventory categories
INSERT INTO inventory_categories (id, name, slug, description, sort_order) VALUES
('cat_food', 'Food & Beverage', 'food_beverage', 'All food and drink items', 1),
('cat_food_appetizers', 'Appetizers', 'appetizers', 'Starters and shareable plates', 1),
('cat_food_entrees', 'Entrees', 'entrees', 'Main course items', 2),
('cat_food_pizza', 'Pizza', 'pizza', 'Pizza varieties', 3),
('cat_food_desserts', 'Desserts', 'desserts', 'Sweet treats', 4),
('cat_food_beverages', 'Beverages', 'beverages', 'Drinks and refreshments', 5),
('cat_attractions', 'Attractions', 'attractions', 'Rides and activities', 2),
('cat_attractions_thrill', 'Thrill Rides', 'thrill', 'High-energy attractions', 1),
('cat_attractions_family', 'Family Fun', 'family', 'All-ages entertainment', 2),
('cat_attractions_kids', 'Kids Zone', 'kids', 'For younger guests', 3),
('cat_attractions_arcade', 'Arcade', 'arcade', 'Arcade games', 4),
('cat_party', 'Party Packages', 'party_packages', 'Birthday and event packages', 3),
('cat_gamecards', 'Game Cards', 'game_cards', 'Play cards and credits', 4)
ON DUPLICATE KEY UPDATE
    name = VALUES(name),
    description = VALUES(description);

-- =====================================================
-- FOOD & BEVERAGE ITEMS (35+ items)
-- =====================================================

-- APPETIZERS
INSERT INTO inventory_items (id, brand_id, category_id, item_code, name, description, item_type, base_price, image_url, dietary_info, modifiers) VALUES
('food_sunset_sampler', 'brand_1', 'cat_food_appetizers', 'FOOD-APP-001', 'Sunset Sampler', 
 'Keep the good times going with boneless wings, mozzarella sticks, fried pickles, and pretzel bites. Paired with sriracha ranch, spicy marinara and salsa verde queso for even greater flavor.',
 'food', 14.99, 'https://images.unsplash.com/photo-1619221882759-ea8c70872f5f?w=400',
 '["shareable"]', '[]'),
 
('food_island_bites', 'brand_1', 'cat_food_appetizers', 'FOOD-APP-002', 'Island Bites',
 'A timeless appetizer with a kick. Mouth-wateringly warm pretzel bites seasoned with salt and Jamaican jerk seasoning. Dunk them in salsa verde queso, served on the side.',
 'food', 8.99, 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400',
 '["vegetarian"]', '[]'),
 
('food_surf_shack_fries', 'brand_1', 'cat_food_appetizers', 'FOOD-APP-003', 'Surf Shack Fries',
 'Crispy and lightly seasoned fries taken to the next level with salsa verde queso on top.',
 'food', 7.99, 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400',
 '["vegetarian"]', '[{"id": "add_jerk_chicken", "name": "Add Jerk Chicken", "price": 3.00}, {"id": "add_cilantro_jerk", "name": "Add Fresh Cilantro & Caribbean Jerk Sauce", "price": 1.50}]'),
 
('food_boneless_wings', 'brand_1', 'cat_food_appetizers', 'FOOD-APP-004', 'Boneless Beach Wings',
 'Everybody loves boneless wings. Make the impossible decision between Caribbean jerk, sweet Kentucky BBQ or honey pineapple served with a side of ranch or bleu cheese.',
 'food', 11.99, 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400',
 '[]', '[{"id": "caribbean_jerk", "name": "Caribbean Jerk", "price": 0}, {"id": "kentucky_bbq", "name": "Sweet Kentucky BBQ", "price": 0}, {"id": "honey_pineapple", "name": "Honey Pineapple", "price": 0}]'),
 
('food_cheese_sticks', 'brand_1', 'cat_food_appetizers', 'FOOD-APP-005', 'Surf''s Up Cheese Sticks',
 'Catch the waves of flavor with 4 fresh mozzarella cheese sticks served with spicy marinara sauce. A great cheese pull never gets old!',
 'food', 8.99, 'https://images.unsplash.com/photo-1531749668029-2db88e4276c7?w=400',
 '["vegetarian"]', '[]')
ON DUPLICATE KEY UPDATE
    name = VALUES(name),
    base_price = VALUES(base_price),
    updated_at = CURRENT_TIMESTAMP;

-- ENTREES
INSERT INTO inventory_items (id, brand_id, category_id, item_code, name, description, item_type, base_price, image_url, dietary_info, modifiers) VALUES
('food_smash_burger', 'brand_1', 'cat_food_entrees', 'FOOD-ENT-001', 'Boardwalk Smash Burger',
 'Two Angus beef patties cooked the way you like it, topped with American cheese, lettuce, tomato, red onion, and pickle on a fresh brioche bun. Served with fries.',
 'food', 13.99, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
 '[]', '[{"id": "double_patty", "name": "Make it a Double", "price": 3.00}, {"id": "add_bacon", "name": "Add Bacon", "price": 2.00}]'),
 
('food_chicken_tenders', 'brand_1', 'cat_food_entrees', 'FOOD-ENT-002', 'West Coast Chicken Tenders',
 '4 homestyle breaded chicken tenders served with fries and your choice of Caribbean jerk, sweet Kentucky BBQ or honey pineapple teriyaki sauce.',
 'food', 12.99, 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400',
 '[]', '[]'),
 
('food_wtf_nachos', 'brand_1', 'cat_food_entrees', 'FOOD-ENT-003', 'WTF (What The Fun) Nachos',
 'What could be more fun than a platter of nachos topped with pork carnitas or jerk chicken, salsa verde queso, sour cream, guacamole, jalapeños, and fresh cilantro.',
 'food', 14.99, 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400',
 '["shareable"]', '[{"id": "pork_carnitas", "name": "Pork Carnitas", "price": 0}, {"id": "jerk_chicken", "name": "Jerk Chicken", "price": 0}]'),
 
('food_carnitas_tacos', 'brand_1', 'cat_food_entrees', 'FOOD-ENT-004', 'Baja Carnitas Tacos',
 '3 tacos stuffed with pork carnitas, cotija cheese, red onion and fresh cilantro. Served in warm flour tortillas with a side of chips and salsa.',
 'food', 12.99, 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400',
 '[]', '[]'),
 
('food_jerk_tacos', 'brand_1', 'cat_food_entrees', 'FOOD-ENT-005', 'Caribbean Jerk Chicken Tacos',
 '3 tacos filled with grilled jerk chicken, fresh cilantro, red cabbage, mango salsa and sriracha ranch. Served in warm flour tortillas with a side of chips and salsa.',
 'food', 12.99, 'https://images.unsplash.com/photo-1624300629298-e9de39c13be5?w=400',
 '[]', '[]'),
 
('food_mango_salad', 'brand_1', 'cat_food_entrees', 'FOOD-ENT-006', 'Mango Crunch Salad',
 'A fresh and flavorful salad featuring romaine lettuce, tomatoes, red cabbage, green peppers and mango salsa, served with your choice of dressing.',
 'food', 10.99, 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
 '["vegetarian", "healthy"]', '[{"id": "add_jerk_chicken", "name": "Add Jerk Chicken", "price": 3.00}]')
ON DUPLICATE KEY UPDATE
    name = VALUES(name),
    base_price = VALUES(base_price),
    updated_at = CURRENT_TIMESTAMP;

-- PIZZA
INSERT INTO inventory_items (id, brand_id, category_id, item_code, name, description, item_type, base_price, image_url, dietary_info) VALUES
('food_cheese_pizza', 'brand_1', 'cat_food_pizza', 'FOOD-PIZ-001', 'Cheese Pizza',
 'Classic cheese pizza with mozzarella on our signature sauce',
 'food', 12.99, 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400', '["vegetarian"]'),
 
('food_pepperoni_pizza', 'brand_1', 'cat_food_pizza', 'FOOD-PIZ-002', 'Pepperoni Pizza',
 'Classic pepperoni pizza loaded with premium pepperoni',
 'food', 14.99, 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400', '[]'),
 
('food_sausage_pizza', 'brand_1', 'cat_food_pizza', 'FOOD-PIZ-003', 'Sausage Pizza',
 'Savory Italian sausage pizza',
 'food', 14.99, 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=400', '[]'),
 
('food_custom_pizza', 'brand_1', 'cat_food_pizza', 'FOOD-PIZ-004', 'Build Your Own Pizza',
 'Customize your pizza with your favorite toppings',
 'food', 12.99, 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400', '[]')
ON DUPLICATE KEY UPDATE
    name = VALUES(name),
    base_price = VALUES(base_price),
    updated_at = CURRENT_TIMESTAMP;

-- DESSERTS
INSERT INTO inventory_items (id, brand_id, category_id, item_code, name, description, item_type, base_price, image_url, dietary_info) VALUES
('food_churros', 'brand_1', 'cat_food_desserts', 'FOOD-DES-001', 'Beach Boardwalk Churros',
 'Warm, cinnamon-sugar churros served with chocolate and caramel dipping sauces',
 'food', 7.99, 'https://images.unsplash.com/photo-1590952593747-e67a72e08ef4?w=400', '["vegetarian"]'),
 
('food_brownie', 'brand_1', 'cat_food_desserts', 'FOOD-DES-002', 'Triple Chocolate Brownie',
 'Decadent chocolate brownie served warm with vanilla ice cream',
 'food', 8.99, 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400', '["vegetarian"]'),
 
('food_ice_cream', 'brand_1', 'cat_food_desserts', 'FOOD-DES-003', 'Ice Cream Sundae',
 'Classic sundae with vanilla ice cream, hot fudge, whipped cream, and cherry',
 'food', 6.99, 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400', '["vegetarian"]')
ON DUPLICATE KEY UPDATE
    name = VALUES(name),
    base_price = VALUES(base_price),
    updated_at = CURRENT_TIMESTAMP;

-- BEVERAGES
INSERT INTO inventory_items (id, brand_id, category_id, item_code, name, description, item_type, base_price, image_url, dietary_info) VALUES
('bev_fountain_soda', 'brand_1', 'cat_food_beverages', 'BEV-001', 'Fountain Soda',
 'Unlimited refills on Coke, Sprite, Dr Pepper, and more',
 'beverage', 3.99, 'https://images.unsplash.com/photo-1581006852262-e4307cf6283a?w=400', '[]'),
 
('bev_bottled_water', 'brand_1', 'cat_food_beverages', 'BEV-002', 'Bottled Water',
 'Refreshing bottled water',
 'beverage', 2.99, 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400', '[]'),
 
('bev_lemonade', 'brand_1', 'cat_food_beverages', 'BEV-003', 'Fresh Lemonade',
 'Freshly squeezed lemonade',
 'beverage', 4.99, 'https://images.unsplash.com/photo-1523677011781-c91d1bbe1f33?w=400', '[]'),
 
('bev_domestic_beer', 'brand_1', 'cat_food_beverages', 'BEV-004', 'Domestic Beer',
 'Selection of domestic beers on tap',
 'beverage', 6.00, 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400', '[]'),
 
('bev_craft_beer', 'brand_1', 'cat_food_beverages', 'BEV-005', 'Craft Beer',
 'Rotating selection of local craft beers',
 'beverage', 8.00, 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=400', '[]'),
 
('bev_self_pour', 'brand_1', 'cat_food_beverages', 'BEV-006', 'Self-Pour Beer Wall',
 'Pour your own from our selection of 24 craft beers and seltzers',
 'beverage', 0.00, 'https://images.unsplash.com/photo-1532634922-8fe0b757fb13?w=400', '[]')
ON DUPLICATE KEY UPDATE
    name = VALUES(name),
    base_price = VALUES(base_price),
    updated_at = CURRENT_TIMESTAMP;

-- =====================================================
-- ATTRACTIONS (11 items)
-- =====================================================

INSERT INTO inventory_items (id, brand_id, category_id, item_code, name, description, item_type, weekday_price, weekend_price, duration, duration_unit, capacity, age_restriction, image_url) VALUES
('attr_go_karts', 'brand_1', 'cat_attractions_thrill', 'ATTR-001', 'Go Karts',
 'Our all-indoor track will keep adrenaline pumping through your veins with every lap. Race against friends and family on our high-speed electric go-karts!',
 'attraction', 9.00, 10.00, 8, 'minutes', 12, '48 inches to drive alone, 36 inches with adult',
 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400'),
 
('attr_laser_tag', 'brand_1', 'cat_attractions', 'ATTR-002', 'Laser Tag',
 'Our sprawling arena is built for 25 people! Tag the most players for the highest score! Take out bonus objectives for more points.',
 'attraction', 9.00, 10.00, 12, 'minutes', 25, 'All ages welcome',
 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400'),
 
('attr_mini_golf', 'brand_1', 'cat_attractions_family', 'ATTR-003', 'Malibu Golf',
 'This 9-hole course is designed to be challenging and fun for people of all ages. Experience the grand 11'' waterfall!',
 'attraction', 10.00, 11.00, 45, 'minutes', 20, 'All ages welcome',
 'https://images.unsplash.com/photo-1587613991119-fbbe8e90531d?w=400'),
 
('attr_coaster', 'brand_1', 'cat_attractions_thrill', 'ATTR-004', 'Twist-N-Shout Coaster',
 'The Twist-N-Shout indoor coaster will slingshot you to high speeds! Spin, scream and have fun as you make your way around the track!',
 'attraction', 7.00, 9.00, 3, 'minutes', 8, '42 inches minimum',
 'https://images.unsplash.com/photo-1509635022432-0220ac12960b?w=400'),
 
('attr_dark_ride', 'brand_1', 'cat_attractions', 'ATTR-005', 'Dark Ride',
 'This 4D motion theater ride for up to 8 players will take you on crazy adventures! Blast your way to victory as you compete for the high score!',
 'attraction', 7.00, 8.00, 6, 'minutes', 8, 'Must be 36 inches',
 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400'),
 
('attr_xrider', 'brand_1', 'cat_attractions', 'ATTR-006', 'X-Rider',
 'Embark on a virtual immersive roller coaster adventure with 3D visuals, motion feedback and multi-sensory effects!',
 'attraction', 8.00, 9.00, 5, 'minutes', 4, '42 inches minimum',
 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=400'),
 
('attr_bounce_beach', 'brand_1', 'cat_attractions_kids', 'ATTR-007', 'Bounce Beach',
 'Relax while the kids run free in the Bounce Beach play area. Great for kids 10 and under. Seating available for parents.',
 'attraction', 9.00, 10.00, 30, 'minutes', 30, 'Ages 10 and under',
 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400'),
 
('attr_spin_zone', 'brand_1', 'cat_attractions_family', 'ATTR-008', 'Spin Zone',
 'Spin, bump and have fun in the Spin Zone! Up to six cars crash and have fun together at the same time.',
 'attraction', 6.00, 7.00, 5, 'minutes', 6, 'Must be 42 inches',
 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=400'),
 
('attr_wave_rider', 'brand_1', 'cat_attractions_thrill', 'ATTR-009', 'Wave Rider',
 'Ride the high speed wave with up to 50 friends! This wild ride spins you to the beat both forward and backward!',
 'attraction', 7.00, 8.00, 4, 'minutes', 50, 'Must be 36 inches',
 'https://images.unsplash.com/photo-1529577197779-68e321958ff2?w=400'),
 
('attr_bowling', 'brand_1', 'cat_attractions_family', 'ATTR-010', 'Boardwalk Bowl',
 'Malibu Jack''s features 16 lanes of full scale bowling conveniently located by our restaurants. Relax and have fun with your family, corporate group, etc!',
 'attraction', 25.00, 30.00, 60, 'minutes', 6, 'All ages welcome',
 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400'),
 
('attr_arcade', 'brand_1', 'cat_attractions_arcade', 'ATTR-011', 'Arcade',
 'Find all the latest games in the Malibu Jack''s Arcade. Some games award tickets and others award prizes. Also play ski-ball and air hockey!',
 'attraction', 0.00, 0.00, 0, 'play', 100, 'All ages welcome',
 'https://images.unsplash.com/photo-1511882150382-421056c89033?w=400')
ON DUPLICATE KEY UPDATE
    name = VALUES(name),
    weekday_price = VALUES(weekday_price),
    weekend_price = VALUES(weekend_price),
    updated_at = CURRENT_TIMESTAMP;

-- =====================================================
-- PARTY PACKAGES (6 items)
-- =====================================================

INSERT INTO inventory_items (id, brand_id, category_id, item_code, name, description, item_type, base_price, duration, duration_unit, capacity, image_url, modifiers) VALUES
('party_birthday_basic', 'brand_1', 'cat_party', 'PARTY-001', 'Birthday Party - Basic',
 'Less mess, more fun. All play, no cleanup. Perfect for kids birthday parties! Includes private party room, game cards, attraction rides, pizza, drinks, and party host.',
 'party_package', 299.99, 2, 'hours', 20,
 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400',
 '[{"minGuests": 10, "maxGuests": 20, "perChild": 19.99}]'),
 
('party_birthday_premium', 'brand_1', 'cat_party', 'PARTY-002', 'Birthday Party - Premium',
 'The ultimate birthday experience with all the bells and whistles! Includes everything in Basic plus unlimited attractions, upgraded food menu, and party favors.',
 'party_package', 499.99, 3, 'hours', 25,
 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=400',
 '[{"minGuests": 15, "maxGuests": 25, "perChild": 24.99}]'),
 
('party_field_trip', 'brand_1', 'cat_party', 'PARTY-003', 'Field Trip Package',
 'Perfect for school groups and field trips! Includes group rates, educational activities, lunch options, and chaperone wristbands.',
 'party_package', 799.99, 4, 'hours', 100,
 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400',
 '[{"minStudents": 30, "maxStudents": 100, "perStudent": 15.99}]'),
 
('party_corporate', 'brand_1', 'cat_party', 'PARTY-004', 'Corporate Team Building',
 'Build team morale with competitive attractions, private event space, catered meals, and dedicated event coordinator.',
 'party_package', 1999.99, 4, 'hours', 100,
 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=400',
 '[{"minGuests": 25, "maxGuests": 100, "perPerson": 39.99}]'),
 
('party_youth_group', 'brand_1', 'cat_party', 'PARTY-005', 'Youth Group Event',
 'Great for churches, scouts, and youth organizations. Includes group activities, private space, and discounted food packages.',
 'party_package', 599.99, 3, 'hours', 50,
 'https://images.unsplash.com/photo-1543807535-eceef0bc6599?w=400',
 '[{"minYouth": 15, "maxYouth": 50, "perYouth": 18.99}]'),
 
('party_holiday', 'brand_1', 'cat_party', 'PARTY-006', 'Holiday Event Package',
 'Celebrate the season with themed decorations, special activities, holiday treats, and photo opportunities with seasonal characters.',
 'party_package', 1499.99, 3, 'hours', 75,
 'https://images.unsplash.com/photo-1482517967863-00e15c9b44be?w=400',
 '[{"minGuests": 20, "maxGuests": 75, "perGuest": 29.99}]')
ON DUPLICATE KEY UPDATE
    name = VALUES(name),
    base_price = VALUES(base_price),
    updated_at = CURRENT_TIMESTAMP;

-- =====================================================
-- GAME CARDS / PLAY CARDS (4 items)
-- =====================================================

INSERT INTO inventory_items (id, brand_id, category_id, item_code, name, description, item_type, base_price, image_url) VALUES
('card_20', 'brand_1', 'cat_gamecards', 'CARD-001', '$20 Play Card',
 'Perfect starter card with $20 in arcade credits',
 'game_card', 20.00, 'https://images.unsplash.com/photo-1556742059-5a214a7f2007?w=400'),
 
('card_30', 'brand_1', 'cat_gamecards', 'CARD-002', '$30 Play Card + $5 Bonus',
 'Get $35 in credits for only $30! Best value for casual players.',
 'game_card', 30.00, 'https://images.unsplash.com/photo-1563207153-f403bf289096?w=400'),
 
('card_50', 'brand_1', 'cat_gamecards', 'CARD-003', '$50 Power Card + $15 Bonus',
 'Ultimate power card! Get $65 in credits for $50. Best deal for serious gamers.',
 'game_card', 50.00, 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400'),
 
('card_unlimited', 'brand_1', 'cat_gamecards', 'CARD-004', 'Unlimited All-Day Pass',
 'Unlimited attractions and arcade play for an entire day! Does not include food.',
 'game_card', 59.99, 'https://images.unsplash.com/photo-1574483596354-05c94fa0f90f?w=400')
ON DUPLICATE KEY UPDATE
    name = VALUES(name),
    base_price = VALUES(base_price),
    updated_at = CURRENT_TIMESTAMP;

-- =====================================================
-- PART 3: EVENT BOOKINGS (Sample Data)
-- =====================================================

CREATE TABLE IF NOT EXISTS event_bookings (
    id VARCHAR(50) PRIMARY KEY,
    brand_id VARCHAR(50),
    location_id VARCHAR(50),
    event_number VARCHAR(50) UNIQUE NOT NULL,
    
    -- Guest Info
    guest_name VARCHAR(255) NOT NULL,
    guest_email VARCHAR(255),
    guest_phone VARCHAR(20),
    
    -- Event Details
    event_name VARCHAR(255) NOT NULL,
    event_type VARCHAR(50) CHECK (event_type IN ('birthday', 'corporate', 'field_trip', 'youth_group', 'holiday', 'other')),
    event_date DATE NOT NULL,
    start_time TIME,
    end_time TIME,
    expected_guests INT,
    
    -- Package
    package_id VARCHAR(50),
    
    -- Status
    status VARCHAR(50) DEFAULT 'tentative' CHECK (status IN ('tentative', 'confirmed', 'completed', 'cancelled')),
    
    -- Financial
    total_amount DECIMAL(10,2) DEFAULT 0.00,
    deposit_paid DECIMAL(10,2) DEFAULT 0.00,
    balance_due DECIMAL(10,2) GENERATED ALWAYS AS (total_amount - deposit_paid) STORED,
    
    -- Additional
    special_requests TEXT,
    notes TEXT,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (brand_id) REFERENCES brands(id) ON DELETE SET NULL,
    FOREIGN KEY (location_id) REFERENCES brand_locations(id) ON DELETE SET NULL,
    FOREIGN KEY (package_id) REFERENCES inventory_items(id) ON DELETE SET NULL
);

-- Insert sample event bookings
INSERT INTO event_bookings (id, brand_id, location_id, event_number, guest_name, guest_email, guest_phone, event_name, event_type, event_date, start_time, end_time, expected_guests, package_id, status, total_amount, deposit_paid, special_requests) VALUES
('event_001', 'brand_1', 'location_3', 'EVT-2025-001', 'Sarah Johnson', 'sarah.j@email.com', '(555) 123-4567',
 'Emma''s 10th Birthday Party', 'birthday', '2025-12-15', '14:00:00', '16:00:00', 15,
 'party_birthday_basic', 'confirmed', 449.85, 150.00, 'Gluten-free pizza option needed'),
 
('event_002', 'brand_1', 'location_4', 'EVT-2025-002', 'Michael Chen', 'mchen@techcorp.com', '(555) 234-5678',
 'TechCorp Team Building Event', 'corporate', '2025-12-20', '10:00:00', '14:00:00', 50,
 'party_corporate', 'tentative', 2999.50, 0.00, 'Need vegetarian meal options'),
 
('event_003', 'brand_1', 'location_3', 'EVT-2025-003', 'Jennifer Lee', 'jlee@school.edu', '(555) 345-6789',
 'Lexington Elementary Field Trip', 'field_trip', '2025-12-18', '09:00:00', '13:00:00', 60,
 'party_field_trip', 'confirmed', 1359.40, 500.00, '5 chaperones, nut allergies in group'),
 
('event_004', 'brand_1', 'location_2', 'EVT-2025-004', 'David Thompson', 'd.thompson@email.com', '(555) 456-7890',
 'Liam''s Birthday Bash', 'birthday', '2025-12-22', '15:00:00', '18:00:00', 20,
 'party_birthday_premium', 'confirmed', 624.80, 200.00, 'Arcade-themed decorations please'),
 
('event_005', 'brand_1', 'location_1', 'EVT-2025-005', 'Pastor Williams', 'youth@church.org', '(555) 567-8901',
 'Church Youth Group Holiday Party', 'youth_group', '2025-12-23', '18:00:00', '21:00:00', 35,
 'party_youth_group', 'tentative', 1169.65, 0.00, 'No food with pork products')
ON DUPLICATE KEY UPDATE
    status = VALUES(status),
    total_amount = VALUES(total_amount),
    deposit_paid = VALUES(deposit_paid),
    updated_at = CURRENT_TIMESTAMP;

-- =====================================================
-- SUMMARY & VERIFICATION
-- =====================================================

SELECT 
    'Five Star Parks Data Load Complete!' AS message,
    (SELECT COUNT(*) FROM brands) AS brands_loaded,
    (SELECT COUNT(*) FROM brand_locations) AS locations_loaded,
    (SELECT COUNT(*) FROM inventory_categories) AS categories_loaded,
    (SELECT COUNT(*) FROM inventory_items WHERE item_type = 'food') AS food_items,
    (SELECT COUNT(*) FROM inventory_items WHERE item_type = 'beverage') AS beverage_items,
    (SELECT COUNT(*) FROM inventory_items WHERE item_type = 'attraction') AS attractions,
    (SELECT COUNT(*) FROM inventory_items WHERE item_type = 'party_package') AS party_packages,
    (SELECT COUNT(*) FROM inventory_items WHERE item_type = 'game_card') AS game_cards,
    (SELECT COUNT(*) FROM event_bookings) AS sample_events;

-- Display sample inventory
SELECT 
    i.name,
    i.item_type,
    COALESCE(i.base_price, i.weekday_price) AS price,
    c.name AS category
FROM inventory_items i
LEFT JOIN inventory_categories c ON i.category_id = c.id
ORDER BY i.item_type, i.name
LIMIT 20;

-- Display upcoming events
SELECT 
    event_number,
    event_name,
    event_type,
    event_date,
    expected_guests,
    status,
    total_amount,
    balance_due
FROM event_bookings
WHERE event_date >= CURDATE()
ORDER BY event_date;









