-- ============================================================================
-- BookingZone Complete Database Schema
-- Version: 1.0
-- Date: November 22, 2025
-- ============================================================================

-- ============================================================================
-- CORE TABLES
-- ============================================================================

-- Brands (Five Star Parks family of brands)
CREATE TABLE brands (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  logo_url TEXT,
  primary_color VARCHAR(7),
  secondary_color VARCHAR(7),
  settings JSON,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Venues (Individual locations)
CREATE TABLE venues (
  id VARCHAR(50) PRIMARY KEY,
  brand_id VARCHAR(50) NOT NULL,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(20) UNIQUE,
  address_line1 VARCHAR(255),
  address_line2 VARCHAR(255),
  city VARCHAR(100),
  state VARCHAR(50),
  zip_code VARCHAR(20),
  country VARCHAR(50) DEFAULT 'USA',
  phone VARCHAR(20),
  email VARCHAR(255),
  timezone VARCHAR(50) DEFAULT 'America/New_York',
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  settings JSON,
  operating_hours JSON,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (brand_id) REFERENCES brands(id) ON DELETE RESTRICT
);

-- Resources (Lanes, Rooms, Courts, Equipment)
CREATE TABLE resources (
  id VARCHAR(50) PRIMARY KEY,
  venue_id VARCHAR(50) NOT NULL,
  resource_type ENUM('lane', 'room', 'court', 'equipment', 'staff', 'table') NOT NULL,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(50),
  capacity INT DEFAULT 1,
  status ENUM('active', 'maintenance', 'inactive', 'reserved') DEFAULT 'active',
  floor_plan_position JSON,
  metadata JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (venue_id) REFERENCES venues(id) ON DELETE CASCADE,
  INDEX idx_venue_type (venue_id, resource_type),
  INDEX idx_status (status)
);

-- ============================================================================
-- GUEST & CRM TABLES
-- ============================================================================

-- Guests (Unified across all venues)
CREATE TABLE guests (
  id VARCHAR(50) PRIMARY KEY,
  email VARCHAR(255) UNIQUE,
  phone VARCHAR(20),
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  birthday DATE,
  anniversary DATE,
  company_name VARCHAR(255),
  preferences JSON, -- dietary restrictions, favorite activities, etc.
  tags JSON, -- ['VIP', 'Birthday Club', 'Corporate']
  loyalty_tier ENUM('bronze', 'silver', 'gold', 'platinum') DEFAULT 'bronze',
  loyalty_points INT DEFAULT 0,
  total_lifetime_spend DECIMAL(10,2) DEFAULT 0,
  total_visits INT DEFAULT 0,
  last_visit_date DATE,
  acquisition_source VARCHAR(100),
  marketing_opt_in BOOLEAN DEFAULT FALSE,
  sms_opt_in BOOLEAN DEFAULT FALSE,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_phone (phone),
  INDEX idx_loyalty_tier (loyalty_tier),
  INDEX idx_last_visit (last_visit_date)
);

-- Guest Addresses
CREATE TABLE guest_addresses (
  id VARCHAR(50) PRIMARY KEY,
  guest_id VARCHAR(50) NOT NULL,
  address_type ENUM('billing', 'shipping', 'home', 'work') DEFAULT 'home',
  address_line1 VARCHAR(255),
  address_line2 VARCHAR(255),
  city VARCHAR(100),
  state VARCHAR(50),
  zip_code VARCHAR(20),
  country VARCHAR(50) DEFAULT 'USA',
  is_default BOOLEAN DEFAULT FALSE,
  FOREIGN KEY (guest_id) REFERENCES guests(id) ON DELETE CASCADE,
  INDEX idx_guest (guest_id)
);

-- Guest Notes (Staff notes about guests)
CREATE TABLE guest_notes (
  id VARCHAR(50) PRIMARY KEY,
  guest_id VARCHAR(50) NOT NULL,
  venue_id VARCHAR(50),
  staff_id VARCHAR(50),
  note_type ENUM('general', 'preference', 'complaint', 'compliment', 'allergy') DEFAULT 'general',
  content TEXT,
  is_private BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (guest_id) REFERENCES guests(id) ON DELETE CASCADE,
  FOREIGN KEY (venue_id) REFERENCES venues(id) ON DELETE SET NULL,
  INDEX idx_guest (guest_id),
  INDEX idx_venue (venue_id)
);

-- ============================================================================
-- PRODUCT & INVENTORY TABLES
-- ============================================================================

-- Categories
CREATE TABLE categories (
  id VARCHAR(50) PRIMARY KEY,
  parent_id VARCHAR(50),
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255),
  icon VARCHAR(50),
  sort_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  FOREIGN KEY (parent_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- Products (Activities, Food, Retail, Packages)
CREATE TABLE products (
  id VARCHAR(50) PRIMARY KEY,
  venue_id VARCHAR(50),
  category_id VARCHAR(50),
  sku VARCHAR(100),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  product_type ENUM('activity', 'food', 'beverage', 'retail', 'package', 'gamecard', 'service') NOT NULL,
  base_price DECIMAL(10,2) NOT NULL,
  cost_price DECIMAL(10,2),
  pricing_tiers JSON, -- {weekday: 25, weekend: 30, peak: 35}
  duration INT, -- in minutes
  capacity INT, -- max people
  image_url TEXT,
  images JSON, -- array of image URLs
  modifiers JSON, -- sizes, add-ons, customizations
  requires_resource BOOLEAN DEFAULT FALSE,
  resource_type VARCHAR(50), -- 'lane', 'room', etc.
  tax_rate DECIMAL(5,4) DEFAULT 0.0825,
  is_active BOOLEAN DEFAULT TRUE,
  is_featured BOOLEAN DEFAULT FALSE,
  metadata JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (venue_id) REFERENCES venues(id) ON DELETE CASCADE,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
  INDEX idx_venue_type (venue_id, product_type),
  INDEX idx_active (is_active),
  FULLTEXT idx_search (name, description)
);

-- Package Inclusions (What's included in a party package)
CREATE TABLE package_inclusions (
  id VARCHAR(50) PRIMARY KEY,
  package_id VARCHAR(50) NOT NULL,
  product_id VARCHAR(50),
  quantity INT DEFAULT 1,
  per_person BOOLEAN DEFAULT FALSE,
  description VARCHAR(255),
  FOREIGN KEY (package_id) REFERENCES products(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL
);

-- ============================================================================
-- BOOKING & RESERVATION TABLES
-- ============================================================================

-- Bookings (Main reservation record)
CREATE TABLE bookings (
  id VARCHAR(50) PRIMARY KEY,
  venue_id VARCHAR(50) NOT NULL,
  guest_id VARCHAR(50),
  booking_number VARCHAR(50) UNIQUE NOT NULL,
  booking_type ENUM('online', 'walk_in', 'phone', 'group', 'party') NOT NULL,
  booking_status ENUM('pending', 'confirmed', 'in_progress', 'completed', 'cancelled', 'no_show') DEFAULT 'pending',
  booking_date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME,
  guest_count INT DEFAULT 1,
  guest_name VARCHAR(255),
  guest_email VARCHAR(255),
  guest_phone VARCHAR(20),
  special_requests TEXT,
  internal_notes TEXT,
  subtotal DECIMAL(10,2) DEFAULT 0,
  tax_amount DECIMAL(10,2) DEFAULT 0,
  discount_amount DECIMAL(10,2) DEFAULT 0,
  total_amount DECIMAL(10,2) DEFAULT 0,
  deposit_amount DECIMAL(10,2) DEFAULT 0,
  payment_status ENUM('unpaid', 'partial', 'paid', 'refunded') DEFAULT 'unpaid',
  cancellation_reason TEXT,
  cancelled_at TIMESTAMP,
  confirmed_at TIMESTAMP,
  checked_in_at TIMESTAMP,
  completed_at TIMESTAMP,
  created_by VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (venue_id) REFERENCES venues(id) ON DELETE CASCADE,
  FOREIGN KEY (guest_id) REFERENCES guests(id) ON DELETE SET NULL,
  INDEX idx_venue_date (venue_id, booking_date),
  INDEX idx_guest (guest_id),
  INDEX idx_status (booking_status),
  INDEX idx_booking_number (booking_number)
);

-- Booking Items (Activities, food, products in a booking)
CREATE TABLE booking_items (
  id VARCHAR(50) PRIMARY KEY,
  booking_id VARCHAR(50) NOT NULL,
  product_id VARCHAR(50),
  product_name VARCHAR(255),
  quantity INT DEFAULT 1,
  unit_price DECIMAL(10,2),
  total_price DECIMAL(10,2),
  modifiers JSON,
  notes TEXT,
  FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL,
  INDEX idx_booking (booking_id)
);

-- Resource Allocations (Which lanes/rooms are assigned)
CREATE TABLE resource_allocations (
  id VARCHAR(50) PRIMARY KEY,
  booking_id VARCHAR(50) NOT NULL,
  resource_id VARCHAR(50) NOT NULL,
  start_time TIMESTAMP NOT NULL,
  end_time TIMESTAMP NOT NULL,
  status ENUM('reserved', 'in_use', 'completed', 'cancelled') DEFAULT 'reserved',
  FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
  FOREIGN KEY (resource_id) REFERENCES resources(id) ON DELETE CASCADE,
  INDEX idx_booking (booking_id),
  INDEX idx_resource_time (resource_id, start_time, end_time),
  INDEX idx_status (status)
);

-- Package Availability (Time slots when packages can be booked)
CREATE TABLE package_availability (
  id VARCHAR(50) PRIMARY KEY,
  venue_id VARCHAR(50) NOT NULL,
  package_id VARCHAR(50) NOT NULL,
  availability_date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  max_bookings INT DEFAULT 3,
  current_bookings INT DEFAULT 0,
  is_available BOOLEAN DEFAULT TRUE,
  override_price DECIMAL(10,2),
  resource_id VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (venue_id) REFERENCES venues(id) ON DELETE CASCADE,
  FOREIGN KEY (package_id) REFERENCES products(id) ON DELETE CASCADE,
  FOREIGN KEY (resource_id) REFERENCES resources(id) ON DELETE SET NULL,
  UNIQUE KEY unique_slot (venue_id, package_id, availability_date, start_time),
  INDEX idx_venue_date (venue_id, availability_date),
  INDEX idx_package (package_id),
  INDEX idx_available (is_available)
);

-- ============================================================================
-- PAYMENT & ORDER TABLES
-- ============================================================================

-- Payments
CREATE TABLE payments (
  id VARCHAR(50) PRIMARY KEY,
  booking_id VARCHAR(50),
  guest_id VARCHAR(50),
  payment_method ENUM('credit_card', 'debit_card', 'cash', 'gift_card', 'comp', 'other') NOT NULL,
  payment_provider ENUM('stripe', 'square', 'manual') DEFAULT 'stripe',
  transaction_id VARCHAR(255),
  amount DECIMAL(10,2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'USD',
  status ENUM('pending', 'completed', 'failed', 'refunded', 'cancelled') DEFAULT 'pending',
  failure_reason TEXT,
  refund_amount DECIMAL(10,2),
  refunded_at TIMESTAMP,
  metadata JSON,
  processed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE SET NULL,
  FOREIGN KEY (guest_id) REFERENCES guests(id) ON DELETE SET NULL,
  INDEX idx_booking (booking_id),
  INDEX idx_transaction (transaction_id),
  INDEX idx_status (status)
);

-- ============================================================================
-- MARKETING & CAMPAIGNS
-- ============================================================================

-- Marketing Campaigns
CREATE TABLE campaigns (
  id VARCHAR(50) PRIMARY KEY,
  venue_id VARCHAR(50),
  campaign_type ENUM('email', 'sms', 'automated', 'promotion') NOT NULL,
  name VARCHAR(255) NOT NULL,
  subject VARCHAR(255),
  content TEXT,
  template_id VARCHAR(50),
  segment_filters JSON, -- {last_visit: '60_days', tier: 'gold'}
  schedule_type ENUM('immediate', 'scheduled', 'automated') DEFAULT 'scheduled',
  scheduled_at TIMESTAMP,
  automation_trigger VARCHAR(100), -- 'birthday', 'lapsed', 'post_visit'
  status ENUM('draft', 'scheduled', 'active', 'paused', 'completed', 'cancelled') DEFAULT 'draft',
  sent_count INT DEFAULT 0,
  opened_count INT DEFAULT 0,
  clicked_count INT DEFAULT 0,
  converted_count INT DEFAULT 0,
  revenue_generated DECIMAL(10,2) DEFAULT 0,
  created_by VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (venue_id) REFERENCES venues(id) ON DELETE CASCADE,
  INDEX idx_venue_type (venue_id, campaign_type),
  INDEX idx_status (status)
);

-- Campaign Sends (Track individual sends)
CREATE TABLE campaign_sends (
  id VARCHAR(50) PRIMARY KEY,
  campaign_id VARCHAR(50) NOT NULL,
  guest_id VARCHAR(50) NOT NULL,
  sent_at TIMESTAMP,
  opened_at TIMESTAMP,
  clicked_at TIMESTAMP,
  converted_at TIMESTAMP,
  unsubscribed_at TIMESTAMP,
  FOREIGN KEY (campaign_id) REFERENCES campaigns(id) ON DELETE CASCADE,
  FOREIGN KEY (guest_id) REFERENCES guests(id) ON DELETE CASCADE,
  INDEX idx_campaign (campaign_id),
  INDEX idx_guest (guest_id)
);

-- Promotions & Discounts
CREATE TABLE promotions (
  id VARCHAR(50) PRIMARY KEY,
  venue_id VARCHAR(50),
  code VARCHAR(50) UNIQUE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  discount_type ENUM('percentage', 'fixed_amount', 'free_item', 'bogo') NOT NULL,
  discount_value DECIMAL(10,2),
  min_purchase_amount DECIMAL(10,2),
  max_discount_amount DECIMAL(10,2),
  applicable_products JSON, -- specific product IDs or categories
  start_date DATE,
  end_date DATE,
  usage_limit INT,
  usage_count INT DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (venue_id) REFERENCES venues(id) ON DELETE CASCADE,
  INDEX idx_venue (venue_id),
  INDEX idx_code (code),
  INDEX idx_active_dates (is_active, start_date, end_date)
);

-- ============================================================================
-- STAFF & USER MANAGEMENT
-- ============================================================================

-- Users (Staff accounts)
CREATE TABLE users (
  id VARCHAR(50) PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255),
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  phone VARCHAR(20),
  role ENUM('admin', 'manager', 'staff', 'marketing', 'readonly') DEFAULT 'staff',
  venues_access JSON, -- array of venue IDs they can access
  permissions JSON,
  is_active BOOLEAN DEFAULT TRUE,
  last_login_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_role (role)
);

-- Staff Schedules
CREATE TABLE staff_schedules (
  id VARCHAR(50) PRIMARY KEY,
  venue_id VARCHAR(50) NOT NULL,
  user_id VARCHAR(50) NOT NULL,
  shift_date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  position VARCHAR(100),
  status ENUM('scheduled', 'confirmed', 'in_progress', 'completed', 'cancelled', 'no_show') DEFAULT 'scheduled',
  notes TEXT,
  FOREIGN KEY (venue_id) REFERENCES venues(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_venue_date (venue_id, shift_date),
  INDEX idx_user (user_id)
);

-- ============================================================================
-- ANALYTICS & REPORTING
-- ============================================================================

-- Daily Metrics (Pre-aggregated for fast reporting)
CREATE TABLE daily_metrics (
  id VARCHAR(50) PRIMARY KEY,
  venue_id VARCHAR(50) NOT NULL,
  metric_date DATE NOT NULL,
  total_revenue DECIMAL(10,2) DEFAULT 0,
  total_bookings INT DEFAULT 0,
  total_guests INT DEFAULT 0,
  new_guests INT DEFAULT 0,
  returning_guests INT DEFAULT 0,
  cancellations INT DEFAULT 0,
  no_shows INT DEFAULT 0,
  avg_party_size DECIMAL(5,2) DEFAULT 0,
  avg_booking_value DECIMAL(10,2) DEFAULT 0,
  resource_utilization_pct DECIMAL(5,2) DEFAULT 0,
  top_products JSON,
  revenue_by_category JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (venue_id) REFERENCES venues(id) ON DELETE CASCADE,
  UNIQUE KEY unique_venue_date (venue_id, metric_date),
  INDEX idx_venue_date (venue_id, metric_date)
);

-- ============================================================================
-- SYSTEM & AUDIT TABLES
-- ============================================================================

-- Activity Log (Audit trail)
CREATE TABLE activity_log (
  id VARCHAR(50) PRIMARY KEY,
  user_id VARCHAR(50),
  venue_id VARCHAR(50),
  action_type VARCHAR(100), -- 'booking_created', 'payment_processed', etc.
  entity_type VARCHAR(50), -- 'booking', 'guest', 'product', etc.
  entity_id VARCHAR(50),
  changes JSON, -- old vs new values
  ip_address VARCHAR(45),
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_user (user_id),
  INDEX idx_entity (entity_type, entity_id),
  INDEX idx_created (created_at)
);

-- System Settings
CREATE TABLE system_settings (
  id VARCHAR(50) PRIMARY KEY,
  setting_key VARCHAR(100) UNIQUE NOT NULL,
  setting_value TEXT,
  setting_type ENUM('string', 'number', 'boolean', 'json') DEFAULT 'string',
  description TEXT,
  is_public BOOLEAN DEFAULT FALSE,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ============================================================================
-- SEED DATA
-- ============================================================================

-- Insert Five Star Parks brands
INSERT INTO brands (id, name, primary_color, secondary_color) VALUES
('brand_malibu', 'Malibu Jacks', '#FF6B35', '#004E89'),
('brand_scene75', 'Scene75', '#8B2CAB', '#FF6F00'),
('brand_stars', 'Stars and Strikes', '#1E3A8A', '#DC2626'),
('brand_celebration', 'Celebration Station', '#10B981', '#F59E0B'),
('brand_andretti', 'Andretti', '#000000', '#DC2626');

-- Insert sample venue
INSERT INTO venues (id, brand_id, name, code, city, state, timezone) VALUES
('venue_001', 'brand_malibu', 'Malibu Jacks Louisville', 'MJ-LOU', 'Louisville', 'KY', 'America/New_York');

-- Insert default categories
INSERT INTO categories (id, name, slug, icon) VALUES
('cat_activities', 'Activities', 'activities', '🎮'),
('cat_bowling', 'Bowling', 'bowling', '🎳'),
('cat_lasertag', 'Laser Tag', 'laser-tag', '🔫'),
('cat_food', 'Food', 'food', '🍕'),
('cat_beverage', 'Beverages', 'beverages', '🥤'),
('cat_party', 'Party Packages', 'party-packages', '🎉'),
('cat_retail', 'Retail', 'retail', '🛍️');

-- ============================================================================
-- INDEXES FOR PERFORMANCE
-- ============================================================================

-- Additional composite indexes for common queries
CREATE INDEX idx_bookings_venue_date_status ON bookings(venue_id, booking_date, booking_status);
CREATE INDEX idx_guests_last_visit_tier ON guests(last_visit_date, loyalty_tier);
CREATE INDEX idx_products_venue_type_active ON products(venue_id, product_type, is_active);
CREATE INDEX idx_availability_date_available ON package_availability(availability_date, is_available);

-- ============================================================================
-- VIEWS FOR COMMON QUERIES
-- ============================================================================

-- Active bookings with guest info
CREATE VIEW active_bookings_view AS
SELECT 
  b.*,
  g.first_name,
  g.last_name,
  g.email,
  g.phone,
  g.loyalty_tier,
  v.name as venue_name
FROM bookings b
LEFT JOIN guests g ON b.guest_id = g.id
LEFT JOIN venues v ON b.venue_id = v.id
WHERE b.booking_status IN ('confirmed', 'in_progress');

-- Resource utilization view
CREATE VIEW resource_utilization_view AS
SELECT 
  r.id as resource_id,
  r.name as resource_name,
  r.venue_id,
  DATE(ra.start_time) as usage_date,
  COUNT(*) as total_bookings,
  SUM(TIMESTAMPDIFF(MINUTE, ra.start_time, ra.end_time)) as total_minutes_used
FROM resources r
LEFT JOIN resource_allocations ra ON r.id = ra.resource_id
WHERE ra.status != 'cancelled'
GROUP BY r.id, DATE(ra.start_time);

-- ============================================================================
-- STORED PROCEDURES
-- ============================================================================

DELIMITER //

-- Update guest lifetime stats
CREATE PROCEDURE update_guest_lifetime_stats(IN p_guest_id VARCHAR(50))
BEGIN
  UPDATE guests g
  SET 
    total_lifetime_spend = (
      SELECT COALESCE(SUM(total_amount), 0) 
      FROM bookings 
      WHERE guest_id = p_guest_id 
      AND booking_status = 'completed'
    ),
    total_visits = (
      SELECT COUNT(*) 
      FROM bookings 
      WHERE guest_id = p_guest_id 
      AND booking_status = 'completed'
    ),
    last_visit_date = (
      SELECT MAX(booking_date) 
      FROM bookings 
      WHERE guest_id = p_guest_id 
      AND booking_status = 'completed'
    )
  WHERE id = p_guest_id;
END//

-- Calculate daily metrics
CREATE PROCEDURE calculate_daily_metrics(IN p_venue_id VARCHAR(50), IN p_date DATE)
BEGIN
  INSERT INTO daily_metrics (
    id,
    venue_id,
    metric_date,
    total_revenue,
    total_bookings,
    total_guests,
    new_guests,
    returning_guests,
    cancellations,
    no_shows,
    avg_party_size,
    avg_booking_value
  )
  SELECT
    CONCAT('metric_', p_venue_id, '_', p_date),
    p_venue_id,
    p_date,
    SUM(CASE WHEN booking_status = 'completed' THEN total_amount ELSE 0 END),
    COUNT(*),
    SUM(guest_count),
    COUNT(DISTINCT CASE WHEN g.created_at >= p_date THEN b.guest_id END),
    COUNT(DISTINCT CASE WHEN g.created_at < p_date THEN b.guest_id END),
    COUNT(CASE WHEN booking_status = 'cancelled' THEN 1 END),
    COUNT(CASE WHEN booking_status = 'no_show' THEN 1 END),
    AVG(guest_count),
    AVG(CASE WHEN booking_status = 'completed' THEN total_amount END)
  FROM bookings b
  LEFT JOIN guests g ON b.guest_id = g.id
  WHERE b.venue_id = p_venue_id
  AND b.booking_date = p_date
  ON DUPLICATE KEY UPDATE
    total_revenue = VALUES(total_revenue),
    total_bookings = VALUES(total_bookings),
    total_guests = VALUES(total_guests),
    new_guests = VALUES(new_guests),
    returning_guests = VALUES(returning_guests),
    cancellations = VALUES(cancellations),
    no_shows = VALUES(no_shows),
    avg_party_size = VALUES(avg_party_size),
    avg_booking_value = VALUES(avg_booking_value);
END//

DELIMITER ;

-- ============================================================================
-- TRIGGERS
-- ============================================================================

DELIMITER //

-- Update booking totals when items added
CREATE TRIGGER booking_items_after_insert
AFTER INSERT ON booking_items
FOR EACH ROW
BEGIN
  UPDATE bookings
  SET subtotal = (
    SELECT SUM(total_price)
    FROM booking_items
    WHERE booking_id = NEW.booking_id
  )
  WHERE id = NEW.booking_id;
END//

-- Update availability count when booking created
CREATE TRIGGER bookings_after_insert
AFTER INSERT ON bookings
FOR EACH ROW
BEGIN
  IF NEW.booking_status IN ('confirmed', 'in_progress') THEN
    UPDATE package_availability
    SET current_bookings = current_bookings + 1,
        is_available = (current_bookings + 1) < max_bookings
    WHERE venue_id = NEW.venue_id
    AND availability_date = NEW.booking_date
    AND start_time <= NEW.start_time
    AND end_time >= NEW.end_time;
  END IF;
END//

-- Log guest activity
CREATE TRIGGER bookings_activity_log
AFTER INSERT ON bookings
FOR EACH ROW
BEGIN
  INSERT INTO activity_log (
    id,
    user_id,
    venue_id,
    action_type,
    entity_type,
    entity_id,
    created_at
  ) VALUES (
    UUID(),
    NEW.created_by,
    NEW.venue_id,
    'booking_created',
    'booking',
    NEW.id,
    NOW()
  );
END//

DELIMITER ;

-- ============================================================================
-- GRANTS (Adjust based on your environment)
-- ============================================================================

-- Application user with standard permissions
-- CREATE USER 'bookingzone_app'@'localhost' IDENTIFIED BY 'secure_password';
-- GRANT SELECT, INSERT, UPDATE, DELETE ON bookingzone.* TO 'bookingzone_app'@'localhost';

-- Read-only reporting user
-- CREATE USER 'bookingzone_reports'@'localhost' IDENTIFIED BY 'secure_password';
-- GRANT SELECT ON bookingzone.* TO 'bookingzone_reports'@'localhost';

-- ============================================================================
-- END OF SCHEMA
-- ============================================================================




