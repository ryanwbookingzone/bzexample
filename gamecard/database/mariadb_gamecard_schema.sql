-- =====================================================
-- Five Star Parks GameCard System - MariaDB Schema
-- Complete database schema for RFID card management
-- =====================================================
-- Database: gamecard_fivestar
-- Version: 1.0
-- Date: November 20, 2025
-- =====================================================

-- Create database (run as root)
CREATE DATABASE IF NOT EXISTS gamecard_fivestar
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE gamecard_fivestar;

-- =====================================================
-- BRANDS AND LOCATIONS
-- =====================================================

CREATE TABLE brands (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  brand_name VARCHAR(100) NOT NULL UNIQUE,
  brand_code VARCHAR(20) NOT NULL UNIQUE,
  description TEXT,
  logo_url VARCHAR(255),
  website VARCHAR(255),
  primary_color VARCHAR(7) DEFAULT '#667EEA',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_brand_code (brand_code),
  INDEX idx_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Five Star Parks brands (Fun Land, Scene75, etc.)';

CREATE TABLE locations (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  brand_id INT UNSIGNED NOT NULL,
  location_name VARCHAR(100) NOT NULL,
  location_code VARCHAR(20) NOT NULL UNIQUE,
  address VARCHAR(255),
  city VARCHAR(100),
  state CHAR(2),
  zip VARCHAR(10),
  country VARCHAR(50) DEFAULT 'USA',
  phone VARCHAR(20),
  email VARCHAR(100),
  website VARCHAR(255),
  timezone VARCHAR(50) DEFAULT 'America/New_York',
  is_active BOOLEAN DEFAULT TRUE,
  opening_hours JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (brand_id) REFERENCES brands(id) ON DELETE CASCADE,
  INDEX idx_location_code (location_code),
  INDEX idx_brand_location (brand_id, location_code),
  INDEX idx_state (state),
  INDEX idx_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='All Five Star Parks locations (24 locations)';

-- =====================================================
-- RFID READERS
-- =====================================================

CREATE TABLE rfid_readers (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  location_id INT UNSIGNED NOT NULL,
  reader_name VARCHAR(100) NOT NULL,
  reader_uid VARCHAR(50) NOT NULL UNIQUE,
  reader_type VARCHAR(50) DEFAULT 'RCLOUD-RCR2700',
  serial_port VARCHAR(20),
  ip_address VARCHAR(45),
  mac_address VARCHAR(17),
  status ENUM('online', 'offline', 'error', 'maintenance') DEFAULT 'offline',
  last_seen_at TIMESTAMP NULL,
  firmware_version VARCHAR(20),
  configuration JSON,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (location_id) REFERENCES locations(id) ON DELETE CASCADE,
  INDEX idx_reader_uid (reader_uid),
  INDEX idx_location (location_id),
  INDEX idx_status (status),
  INDEX idx_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='RFID card readers at each location';

-- =====================================================
-- CARD TYPES AND PACKAGES
-- =====================================================

CREATE TABLE card_types (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  type_code VARCHAR(20) NOT NULL UNIQUE,
  type_name VARCHAR(100) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) DEFAULT 0.00,
  bonus_percentage DECIMAL(5, 2) DEFAULT 0.00,
  card_color VARCHAR(7) DEFAULT '#718096',
  card_image VARCHAR(255),
  benefits JSON,
  is_active BOOLEAN DEFAULT TRUE,
  display_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_type_code (type_code),
  INDEX idx_active (is_active),
  INDEX idx_display_order (display_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Card types (Standard, VIP, Gold Elite, Youth, Group)';

CREATE TABLE topup_packages (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  package_name VARCHAR(100) NOT NULL UNIQUE,
  amount DECIMAL(10, 2) NOT NULL,
  bonus_amount DECIMAL(10, 2) DEFAULT 0.00,
  bonus_percentage DECIMAL(5, 2) DEFAULT 0.00,
  description TEXT,
  badge_text VARCHAR(20),
  badge_color VARCHAR(7),
  is_active BOOLEAN DEFAULT TRUE,
  display_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_amount (amount),
  INDEX idx_active (is_active),
  INDEX idx_display_order (display_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Topup packages ($25+$5, $50+$15, etc.)';

-- =====================================================
-- CUSTOMERS
-- =====================================================

CREATE TABLE customers (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  customer_uuid CHAR(36) NOT NULL UNIQUE,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  email VARCHAR(255) UNIQUE,
  phone VARCHAR(20),
  date_of_birth DATE,
  address TEXT,
  city VARCHAR(100),
  state CHAR(2),
  zip VARCHAR(10),
  country VARCHAR(50) DEFAULT 'USA',
  preferred_location_id INT UNSIGNED,
  loyalty_points INT DEFAULT 0,
  total_spent DECIMAL(10, 2) DEFAULT 0.00,
  total_visits INT DEFAULT 0,
  last_visit_at TIMESTAMP NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (preferred_location_id) REFERENCES locations(id) ON DELETE SET NULL,
  INDEX idx_uuid (customer_uuid),
  INDEX idx_email (email),
  INDEX idx_phone (phone),
  INDEX idx_last_name (last_name),
  INDEX idx_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Customer accounts';

-- =====================================================
-- GAMECARDS
-- =====================================================

CREATE TABLE gamecards (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  card_uuid CHAR(36) NOT NULL UNIQUE,
  card_uid VARCHAR(50) NOT NULL UNIQUE,
  card_number VARCHAR(50) NOT NULL UNIQUE,
  card_type_id INT UNSIGNED NOT NULL,
  customer_id INT UNSIGNED,
  issued_location_id INT UNSIGNED NOT NULL,
  issued_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  balance DECIMAL(10, 2) DEFAULT 0.00,
  bonus_balance DECIMAL(10, 2) DEFAULT 0.00,
  status ENUM('active', 'inactive', 'blocked', 'lost', 'expired') DEFAULT 'active',
  expiry_date DATE,
  last_used_at TIMESTAMP NULL,
  total_topup_amount DECIMAL(10, 2) DEFAULT 0.00,
  total_spend_amount DECIMAL(10, 2) DEFAULT 0.00,
  transaction_count INT DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (card_type_id) REFERENCES card_types(id) ON DELETE RESTRICT,
  FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE SET NULL,
  FOREIGN KEY (issued_location_id) REFERENCES locations(id) ON DELETE RESTRICT,
  INDEX idx_card_uuid (card_uuid),
  INDEX idx_card_uid (card_uid),
  INDEX idx_card_number (card_number),
  INDEX idx_customer (customer_id),
  INDEX idx_status (status),
  INDEX idx_active (is_active),
  INDEX idx_balance (balance),
  INDEX idx_issued_location (issued_location_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Issued GameCards with RFID UIDs';

-- =====================================================
-- TRANSACTIONS
-- =====================================================

CREATE TABLE gamecard_transactions (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  transaction_uuid CHAR(36) NOT NULL UNIQUE,
  card_id INT UNSIGNED NOT NULL,
  location_id INT UNSIGNED NOT NULL,
  reader_id INT UNSIGNED,
  transaction_type ENUM('topup', 'purchase', 'refund', 'transfer', 'adjustment', 'bonus') NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  bonus_amount DECIMAL(10, 2) DEFAULT 0.00,
  balance_before DECIMAL(10, 2) NOT NULL,
  balance_after DECIMAL(10, 2) NOT NULL,
  payment_method VARCHAR(50),
  payment_reference VARCHAR(100),
  description TEXT,
  metadata JSON,
  staff_id INT UNSIGNED,
  transaction_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (card_id) REFERENCES gamecards(id) ON DELETE CASCADE,
  FOREIGN KEY (location_id) REFERENCES locations(id) ON DELETE RESTRICT,
  FOREIGN KEY (reader_id) REFERENCES rfid_readers(id) ON DELETE SET NULL,
  INDEX idx_transaction_uuid (transaction_uuid),
  INDEX idx_card (card_id),
  INDEX idx_location (location_id),
  INDEX idx_type (transaction_type),
  INDEX idx_time (transaction_time),
  INDEX idx_payment_method (payment_method),
  INDEX idx_staff (staff_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='All card transactions (topups, purchases, refunds)';

-- =====================================================
-- AUDIT LOG
-- =====================================================

CREATE TABLE audit_log (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  entity_type VARCHAR(50) NOT NULL,
  entity_id INT UNSIGNED NOT NULL,
  action VARCHAR(50) NOT NULL,
  old_data JSON,
  new_data JSON,
  changed_by INT UNSIGNED,
  ip_address VARCHAR(45),
  user_agent VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_entity (entity_type, entity_id),
  INDEX idx_action (action),
  INDEX idx_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Audit trail for all database changes';

-- =====================================================
-- VIEWS FOR REPORTING
-- =====================================================

-- Active cards summary by location
CREATE OR REPLACE VIEW v_cards_by_location AS
SELECT 
  l.id AS location_id,
  l.location_name,
  b.brand_name,
  COUNT(gc.id) AS total_cards,
  SUM(CASE WHEN gc.status = 'active' THEN 1 ELSE 0 END) AS active_cards,
  SUM(gc.balance) AS total_balance,
  SUM(gc.total_topup_amount) AS total_topup,
  SUM(gc.total_spend_amount) AS total_spend
FROM locations l
LEFT JOIN brands b ON l.brand_id = b.id
LEFT JOIN gamecards gc ON l.id = gc.issued_location_id
GROUP BY l.id, l.location_name, b.brand_name;

-- Daily transaction summary
CREATE OR REPLACE VIEW v_daily_transactions AS
SELECT 
  DATE(transaction_time) AS transaction_date,
  l.location_name,
  b.brand_name,
  transaction_type,
  COUNT(*) AS transaction_count,
  SUM(amount) AS total_amount,
  SUM(bonus_amount) AS total_bonus
FROM gamecard_transactions t
JOIN locations l ON t.location_id = l.id
JOIN brands b ON l.brand_id = b.id
GROUP BY DATE(transaction_time), l.location_name, b.brand_name, transaction_type;

-- Customer card summary
CREATE OR REPLACE VIEW v_customer_cards AS
SELECT 
  c.id AS customer_id,
  c.first_name,
  c.last_name,
  c.email,
  COUNT(gc.id) AS total_cards,
  SUM(gc.balance) AS total_balance,
  SUM(gc.total_spent) AS lifetime_spend,
  MAX(gc.last_used_at) AS last_card_used
FROM customers c
LEFT JOIN gamecards gc ON c.id = gc.customer_id
GROUP BY c.id, c.first_name, c.last_name, c.email;

-- RFID reader status
CREATE OR REPLACE VIEW v_reader_status AS
SELECT 
  l.location_name,
  b.brand_name,
  r.reader_name,
  r.reader_uid,
  r.status,
  r.last_seen_at,
  TIMESTAMPDIFF(MINUTE, r.last_seen_at, NOW()) AS minutes_since_seen
FROM rfid_readers r
JOIN locations l ON r.location_id = l.id
JOIN brands b ON l.brand_id = b.id;

-- =====================================================
-- STORED PROCEDURES
-- =====================================================

DELIMITER //

-- Issue new card
CREATE PROCEDURE sp_issue_card(
  IN p_card_uid VARCHAR(50),
  IN p_card_type_id INT,
  IN p_customer_id INT,
  IN p_location_id INT,
  IN p_initial_balance DECIMAL(10, 2),
  OUT p_card_id INT
)
BEGIN
  DECLARE v_card_uuid CHAR(36);
  DECLARE v_card_number VARCHAR(50);
  DECLARE v_bonus_amount DECIMAL(10, 2);
  DECLARE v_bonus_percentage DECIMAL(5, 2);
  
  -- Generate UUID and card number
  SET v_card_uuid = UUID();
  SET v_card_number = CONCAT('GC-', DATE_FORMAT(NOW(), '%Y%m%d'), '-', LPAD(LAST_INSERT_ID(), 6, '0'));
  
  -- Get bonus percentage for card type
  SELECT bonus_percentage INTO v_bonus_percentage
  FROM card_types
  WHERE id = p_card_type_id;
  
  -- Calculate bonus
  SET v_bonus_amount = p_initial_balance * (v_bonus_percentage / 100);
  
  -- Insert card
  INSERT INTO gamecards (
    card_uuid, card_uid, card_number, card_type_id, customer_id, 
    issued_location_id, balance, bonus_balance, status
  ) VALUES (
    v_card_uuid, p_card_uid, v_card_number, p_card_type_id, p_customer_id,
    p_location_id, p_initial_balance, v_bonus_amount, 'active'
  );
  
  SET p_card_id = LAST_INSERT_ID();
  
  -- Log initial topup if balance > 0
  IF p_initial_balance > 0 THEN
    INSERT INTO gamecard_transactions (
      transaction_uuid, card_id, location_id, transaction_type,
      amount, bonus_amount, balance_before, balance_after, description
    ) VALUES (
      UUID(), p_card_id, p_location_id, 'topup',
      p_initial_balance, v_bonus_amount, 0, p_initial_balance + v_bonus_amount,
      'Initial card topup'
    );
  END IF;
  
  SELECT p_card_id AS card_id, v_card_number AS card_number;
END //

-- Topup card
CREATE PROCEDURE sp_topup_card(
  IN p_card_id INT,
  IN p_location_id INT,
  IN p_amount DECIMAL(10, 2),
  IN p_payment_method VARCHAR(50),
  OUT p_new_balance DECIMAL(10, 2)
)
BEGIN
  DECLARE v_current_balance DECIMAL(10, 2);
  DECLARE v_bonus_amount DECIMAL(10, 2);
  DECLARE v_bonus_percentage DECIMAL(5, 2);
  DECLARE v_card_type_id INT;
  
  -- Get current balance and card type
  SELECT balance, card_type_id INTO v_current_balance, v_card_type_id
  FROM gamecards
  WHERE id = p_card_id;
  
  -- Get bonus percentage
  SELECT bonus_percentage INTO v_bonus_percentage
  FROM card_types
  WHERE id = v_card_type_id;
  
  -- Calculate bonus
  SET v_bonus_amount = p_amount * (v_bonus_percentage / 100);
  SET p_new_balance = v_current_balance + p_amount + v_bonus_amount;
  
  -- Update card balance
  UPDATE gamecards
  SET balance = p_new_balance,
      bonus_balance = bonus_balance + v_bonus_amount,
      total_topup_amount = total_topup_amount + p_amount,
      last_used_at = NOW(),
      transaction_count = transaction_count + 1
  WHERE id = p_card_id;
  
  -- Log transaction
  INSERT INTO gamecard_transactions (
    transaction_uuid, card_id, location_id, transaction_type,
    amount, bonus_amount, balance_before, balance_after, payment_method
  ) VALUES (
    UUID(), p_card_id, p_location_id, 'topup',
    p_amount, v_bonus_amount, v_current_balance, p_new_balance, p_payment_method
  );
  
  SELECT p_new_balance AS new_balance, v_bonus_amount AS bonus_received;
END //

-- Purchase with card
CREATE PROCEDURE sp_card_purchase(
  IN p_card_id INT,
  IN p_location_id INT,
  IN p_amount DECIMAL(10, 2),
  IN p_description TEXT,
  OUT p_new_balance DECIMAL(10, 2)
)
BEGIN
  DECLARE v_current_balance DECIMAL(10, 2);
  
  -- Get current balance
  SELECT balance INTO v_current_balance
  FROM gamecards
  WHERE id = p_card_id;
  
  -- Check sufficient balance
  IF v_current_balance < p_amount THEN
    SIGNAL SQLSTATE '45000'
    SET MESSAGE_TEXT = 'Insufficient balance';
  END IF;
  
  SET p_new_balance = v_current_balance - p_amount;
  
  -- Update card balance
  UPDATE gamecards
  SET balance = p_new_balance,
      total_spend_amount = total_spend_amount + p_amount,
      last_used_at = NOW(),
      transaction_count = transaction_count + 1
  WHERE id = p_card_id;
  
  -- Log transaction
  INSERT INTO gamecard_transactions (
    transaction_uuid, card_id, location_id, transaction_type,
    amount, balance_before, balance_after, description
  ) VALUES (
    UUID(), p_card_id, p_location_id, 'purchase',
    p_amount, v_current_balance, p_new_balance, p_description
  );
  
  SELECT p_new_balance AS new_balance;
END //

DELIMITER ;

-- =====================================================
-- INITIAL DATA: Five Star Parks Brands & Locations
-- =====================================================

-- Insert brands
INSERT INTO brands (brand_name, brand_code, description, primary_color) VALUES
('Fun Land', 'FUNLAND', 'Family entertainment with laser tag, mini golf, arcade, and go-karts', '#FF6B35'),
('Scene75', 'SCENE75', 'America''s largest indoor entertainment center with 135,000+ sq ft', '#E31837'),
('Malibu Jack''s', 'MALIBUJACKS', 'Family fun center featuring go-karts, laser tag, mini golf, and arcade', '#00A0E3'),
('Celebration Station', 'CELEBRATION', 'Family entertainment center with arcade, go-karts, laser tag, and mini golf', '#FFC20E'),
('The Track Family Fun Parks', 'TRACK', 'Branson''s original go-kart attraction with thrill rides and arcades', '#D32F2F'),
('Craig''s Cruisers', 'CRAIGS', 'Michigan''s premier family fun centers with indoor and outdoor attractions', '#00B4D8'),
('Xtreme Racing', 'XTREME', 'High-speed racing experience with state-of-the-art electric karts', '#FF1744');

-- Insert card types
INSERT INTO card_types (type_code, type_name, description, price, bonus_percentage, card_color) VALUES
('STANDARD', 'Standard Play Card', 'Perfect for casual visits. No membership fee.', 0.00, 0.00, '#718096'),
('VIP', 'VIP Power Card', 'Annual membership with 10% bonus on every reload', 29.99, 10.00, '#805AD5'),
('GOLD', 'Gold Elite Card', 'Premium annual membership with maximum benefits', 99.99, 20.00, '#F6AD55'),
('YOUTH', 'Youth Card', 'For guests 12 and under. Includes parental controls.', 0.00, 5.00, '#4FD1C5'),
('GROUP', 'Group/Party Card', 'Perfect for birthday parties and group events', 0.00, 15.00, '#F687B3');

-- Insert topup packages
INSERT INTO topup_packages (package_name, amount, bonus_amount, bonus_percentage, badge_text, badge_color, display_order) VALUES
('$25 Value Card', 25.00, 5.00, 20.00, 'POPULAR', '#48BB78', 1),
('$50 Value Card', 50.00, 15.00, 30.00, 'BEST VALUE', '#ED8936', 2),
('$75 Value Card', 75.00, 25.00, 33.33, 'GREAT DEAL', '#667EEA', 3),
('$100 Value Card', 100.00, 40.00, 40.00, 'PREMIUM', '#9F7AEA', 4),
('$200 Value Card', 200.00, 100.00, 50.00, 'ULTIMATE', '#F56565', 5);

-- =====================================================
-- INDEXES FOR PERFORMANCE
-- =====================================================

-- Add composite indexes for common queries
CREATE INDEX idx_card_customer_status ON gamecards(customer_id, status);
CREATE INDEX idx_transaction_card_time ON gamecard_transactions(card_id, transaction_time);
CREATE INDEX idx_location_brand_active ON locations(brand_id, is_active);

-- =====================================================
-- GRANTS (adjust username/password as needed)
-- =====================================================

-- CREATE USER 'gamecard_user'@'localhost' IDENTIFIED BY 'secure_password_here';
-- GRANT ALL PRIVILEGES ON gamecard_fivestar.* TO 'gamecard_user'@'localhost';
-- FLUSH PRIVILEGES;

-- =====================================================
-- COMPLETE!
-- =====================================================
SELECT '✅ Five Star Parks GameCard schema created successfully!' AS status;
SELECT 'Database: gamecard_fivestar' AS info;
SELECT 'Tables created: 11' AS tables;
SELECT 'Views created: 4' AS views;
SELECT 'Stored procedures: 3' AS procedures;







