-- ========================================
-- GUEST FOLIO SYSTEM - MariaDB Schema
-- Multi-Day Experience Booking System
-- ========================================

-- Guest Folios Table (Master record)
CREATE TABLE IF NOT EXISTS guest_folios (
    id VARCHAR(36) PRIMARY KEY,
    folio_number VARCHAR(50) UNIQUE NOT NULL,
    guest_name VARCHAR(255) NOT NULL,
    guest_email VARCHAR(255),
    guest_phone VARCHAR(50),
    guest_count INT DEFAULT 1,
    check_in_date DATE NOT NULL,
    check_out_date DATE NOT NULL,
    status ENUM('draft', 'confirmed', 'checked_in', 'checked_out', 'cancelled') DEFAULT 'draft',
    subtotal DECIMAL(10,2) DEFAULT 0.00,
    tax_amount DECIMAL(10,2) DEFAULT 0.00,
    total_amount DECIMAL(10,2) DEFAULT 0.00,
    balance_due DECIMAL(10,2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    created_by VARCHAR(100),
    notes TEXT,
    INDEX idx_folio_number (folio_number),
    INDEX idx_guest_name (guest_name),
    INDEX idx_check_in (check_in_date),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Folio Line Items Table (Individual charges)
CREATE TABLE IF NOT EXISTS folio_line_items (
    id VARCHAR(36) PRIMARY KEY,
    folio_id VARCHAR(36) NOT NULL,
    line_number INT NOT NULL,
    category ENUM('cinema', 'food', 'gamecard', 'hotel', 'restaurant', 'activity', 'other') NOT NULL,
    description VARCHAR(500) NOT NULL,
    item_date DATE NOT NULL,
    item_time TIME,
    quantity INT DEFAULT 1,
    unit_price DECIMAL(10,2) NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    details JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (folio_id) REFERENCES guest_folios(id) ON DELETE CASCADE,
    INDEX idx_folio_id (folio_id),
    INDEX idx_category (category),
    INDEX idx_item_date (item_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Folio Payments Table
CREATE TABLE IF NOT EXISTS folio_payments (
    id VARCHAR(36) PRIMARY KEY,
    folio_id VARCHAR(36) NOT NULL,
    payment_number INT NOT NULL,
    payment_method ENUM('cash', 'credit_card', 'debit_card', 'split', 'comp', 'account', 'other') NOT NULL,
    payment_amount DECIMAL(10,2) NOT NULL,
    paid_by VARCHAR(255),
    transaction_id VARCHAR(100),
    payment_reference VARCHAR(255),
    payment_notes TEXT,
    payment_timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    processed_by VARCHAR(100),
    FOREIGN KEY (folio_id) REFERENCES guest_folios(id) ON DELETE CASCADE,
    INDEX idx_folio_id (folio_id),
    INDEX idx_payment_method (payment_method),
    INDEX idx_payment_timestamp (payment_timestamp)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Split Bill Details Table (For split payments)
CREATE TABLE IF NOT EXISTS folio_split_bills (
    id VARCHAR(36) PRIMARY KEY,
    folio_id VARCHAR(36) NOT NULL,
    payment_id VARCHAR(36),
    person_name VARCHAR(255) NOT NULL,
    split_amount DECIMAL(10,2) NOT NULL,
    payment_method VARCHAR(50),
    paid BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (folio_id) REFERENCES guest_folios(id) ON DELETE CASCADE,
    FOREIGN KEY (payment_id) REFERENCES folio_payments(id) ON DELETE SET NULL,
    INDEX idx_folio_id (folio_id),
    INDEX idx_payment_id (payment_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Cinema Bookings Table (Detailed movie info)
CREATE TABLE IF NOT EXISTS folio_cinema_bookings (
    id VARCHAR(36) PRIMARY KEY,
    folio_id VARCHAR(36) NOT NULL,
    line_item_id VARCHAR(36),
    movie_title VARCHAR(255) NOT NULL,
    movie_id VARCHAR(50),
    showtime TIME NOT NULL,
    show_date DATE NOT NULL,
    screen_number VARCHAR(10),
    seat_numbers VARCHAR(255),
    ticket_type ENUM('standard', 'premium', 'vip', 'child', 'senior') DEFAULT 'standard',
    ticket_price DECIMAL(10,2) NOT NULL,
    number_of_tickets INT DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (folio_id) REFERENCES guest_folios(id) ON DELETE CASCADE,
    FOREIGN KEY (line_item_id) REFERENCES folio_line_items(id) ON DELETE SET NULL,
    INDEX idx_folio_id (folio_id),
    INDEX idx_show_date (show_date),
    INDEX idx_movie_id (movie_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Hotel Reservations Table
CREATE TABLE IF NOT EXISTS folio_hotel_reservations (
    id VARCHAR(36) PRIMARY KEY,
    folio_id VARCHAR(36) NOT NULL,
    line_item_id VARCHAR(36),
    room_type VARCHAR(100) NOT NULL,
    room_number VARCHAR(20),
    check_in_date DATE NOT NULL,
    check_out_date DATE NOT NULL,
    number_of_nights INT NOT NULL,
    rate_per_night DECIMAL(10,2) NOT NULL,
    total_room_charge DECIMAL(10,2) NOT NULL,
    number_of_guests INT DEFAULT 2,
    special_requests TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (folio_id) REFERENCES guest_folios(id) ON DELETE CASCADE,
    FOREIGN KEY (line_item_id) REFERENCES folio_line_items(id) ON DELETE SET NULL,
    INDEX idx_folio_id (folio_id),
    INDEX idx_check_in_date (check_in_date),
    INDEX idx_room_number (room_number)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Restaurant Reservations Table
CREATE TABLE IF NOT EXISTS folio_restaurant_reservations (
    id VARCHAR(36) PRIMARY KEY,
    folio_id VARCHAR(36) NOT NULL,
    line_item_id VARCHAR(36),
    reservation_date DATE NOT NULL,
    reservation_time TIME NOT NULL,
    party_size INT NOT NULL,
    table_number VARCHAR(20),
    special_requests TEXT,
    status ENUM('pending', 'confirmed', 'seated', 'completed', 'cancelled', 'no_show') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (folio_id) REFERENCES guest_folios(id) ON DELETE CASCADE,
    FOREIGN KEY (line_item_id) REFERENCES folio_line_items(id) ON DELETE SET NULL,
    INDEX idx_folio_id (folio_id),
    INDEX idx_reservation_date (reservation_date),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Game Cards Table
CREATE TABLE IF NOT EXISTS folio_game_cards (
    id VARCHAR(36) PRIMARY KEY,
    folio_id VARCHAR(36) NOT NULL,
    line_item_id VARCHAR(36),
    card_number VARCHAR(50) UNIQUE,
    card_type VARCHAR(50) NOT NULL,
    purchase_amount DECIMAL(10,2) NOT NULL,
    bonus_amount DECIMAL(10,2) DEFAULT 0.00,
    total_value DECIMAL(10,2) NOT NULL,
    current_balance DECIMAL(10,2),
    issued_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expiry_date DATE,
    status ENUM('active', 'used', 'expired', 'refunded') DEFAULT 'active',
    FOREIGN KEY (folio_id) REFERENCES guest_folios(id) ON DELETE CASCADE,
    FOREIGN KEY (line_item_id) REFERENCES folio_line_items(id) ON DELETE SET NULL,
    INDEX idx_folio_id (folio_id),
    INDEX idx_card_number (card_number),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Folio Audit Log
CREATE TABLE IF NOT EXISTS folio_audit_log (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    folio_id VARCHAR(36) NOT NULL,
    action VARCHAR(100) NOT NULL,
    action_by VARCHAR(100),
    action_timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    old_values JSON,
    new_values JSON,
    notes TEXT,
    FOREIGN KEY (folio_id) REFERENCES guest_folios(id) ON DELETE CASCADE,
    INDEX idx_folio_id (folio_id),
    INDEX idx_action_timestamp (action_timestamp)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- VIEWS FOR REPORTING
-- ========================================

-- Complete Folio View (All details in one view)
CREATE OR REPLACE VIEW v_folio_complete AS
SELECT 
    f.id AS folio_id,
    f.folio_number,
    f.guest_name,
    f.guest_email,
    f.guest_phone,
    f.guest_count,
    f.check_in_date,
    f.check_out_date,
    f.status,
    f.subtotal,
    f.tax_amount,
    f.total_amount,
    f.balance_due,
    f.created_at,
    COUNT(DISTINCT li.id) AS total_line_items,
    SUM(CASE WHEN li.category = 'cinema' THEN li.total_amount ELSE 0 END) AS cinema_total,
    SUM(CASE WHEN li.category = 'food' THEN li.total_amount ELSE 0 END) AS food_total,
    SUM(CASE WHEN li.category = 'gamecard' THEN li.total_amount ELSE 0 END) AS gamecard_total,
    SUM(CASE WHEN li.category = 'hotel' THEN li.total_amount ELSE 0 END) AS hotel_total,
    SUM(CASE WHEN li.category = 'restaurant' THEN li.total_amount ELSE 0 END) AS restaurant_total,
    SUM(CASE WHEN li.category = 'activity' THEN li.total_amount ELSE 0 END) AS activity_total,
    SUM(IFNULL(p.payment_amount, 0)) AS total_paid,
    COUNT(DISTINCT p.id) AS payment_count
FROM guest_folios f
LEFT JOIN folio_line_items li ON f.id = li.folio_id
LEFT JOIN folio_payments p ON f.id = p.folio_id
GROUP BY f.id, f.folio_number, f.guest_name, f.guest_email, f.guest_phone,
         f.guest_count, f.check_in_date, f.check_out_date, f.status,
         f.subtotal, f.tax_amount, f.total_amount, f.balance_due, f.created_at;

-- Daily Revenue by Category
CREATE OR REPLACE VIEW v_daily_revenue_by_category AS
SELECT 
    DATE(li.item_date) AS revenue_date,
    li.category,
    COUNT(li.id) AS transaction_count,
    SUM(li.total_amount) AS total_revenue
FROM folio_line_items li
GROUP BY DATE(li.item_date), li.category
ORDER BY revenue_date DESC, total_revenue DESC;

-- Outstanding Balances
CREATE OR REPLACE VIEW v_outstanding_balances AS
SELECT 
    f.folio_number,
    f.guest_name,
    f.total_amount,
    f.balance_due,
    f.check_in_date,
    f.check_out_date,
    f.status,
    DATEDIFF(CURDATE(), f.check_out_date) AS days_outstanding
FROM guest_folios f
WHERE f.balance_due > 0
ORDER BY days_outstanding DESC, f.balance_due DESC;

-- ========================================
-- STORED PROCEDURES
-- ========================================

DELIMITER //

-- Procedure to close folio (mark as checked out)
CREATE PROCEDURE sp_close_folio(
    IN p_folio_id VARCHAR(36),
    IN p_closed_by VARCHAR(100)
)
BEGIN
    DECLARE v_balance DECIMAL(10,2);
    
    -- Get current balance
    SELECT balance_due INTO v_balance
    FROM guest_folios
    WHERE id = p_folio_id;
    
    IF v_balance > 0 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Cannot close folio with outstanding balance';
    END IF;
    
    -- Update folio status
    UPDATE guest_folios
    SET status = 'checked_out',
        updated_at = CURRENT_TIMESTAMP
    WHERE id = p_folio_id;
    
    -- Log action
    INSERT INTO folio_audit_log (folio_id, action, action_by, notes)
    VALUES (p_folio_id, 'FOLIO_CLOSED', p_closed_by, 'Folio closed at checkout');
    
    SELECT 'Folio closed successfully' AS message;
END //

-- Procedure to add payment to folio
CREATE PROCEDURE sp_add_payment(
    IN p_folio_id VARCHAR(36),
    IN p_payment_amount DECIMAL(10,2),
    IN p_payment_method VARCHAR(50),
    IN p_paid_by VARCHAR(255),
    IN p_processed_by VARCHAR(100),
    OUT p_new_balance DECIMAL(10,2)
)
BEGIN
    DECLARE v_payment_id VARCHAR(36);
    DECLARE v_payment_num INT;
    
    -- Generate payment ID
    SET v_payment_id = UUID();
    
    -- Get next payment number
    SELECT IFNULL(MAX(payment_number), 0) + 1 INTO v_payment_num
    FROM folio_payments
    WHERE folio_id = p_folio_id;
    
    -- Insert payment
    INSERT INTO folio_payments (
        id, folio_id, payment_number, payment_method,
        payment_amount, paid_by, processed_by
    ) VALUES (
        v_payment_id, p_folio_id, v_payment_num, p_payment_method,
        p_payment_amount, p_paid_by, p_processed_by
    );
    
    -- Update folio balance
    UPDATE guest_folios
    SET balance_due = balance_due - p_payment_amount,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = p_folio_id;
    
    -- Return new balance
    SELECT balance_due INTO p_new_balance
    FROM guest_folios
    WHERE id = p_folio_id;
    
    -- Log action
    INSERT INTO folio_audit_log (folio_id, action, action_by, notes)
    VALUES (p_folio_id, 'PAYMENT_ADDED', p_processed_by, 
            CONCAT('Payment of $', p_payment_amount, ' via ', p_payment_method));
END //

DELIMITER ;

-- ========================================
-- SAMPLE DATA (for testing)
-- ========================================

-- Insert sample folio
INSERT INTO guest_folios (
    id, folio_number, guest_name, guest_email, guest_phone,
    guest_count, check_in_date, check_out_date, status,
    subtotal, tax_amount, total_amount, balance_due
) VALUES (
    UUID(), 'F-2025001', 'John Smith', 'john@example.com', '555-0123',
    4, '2025-12-20', '2025-12-22', 'confirmed',
    850.00, 68.00, 918.00, 918.00
);

-- Show tables
SELECT 'Guest Folio System Tables Created Successfully!' AS Status;
SHOW TABLES LIKE 'folio%';
SHOW TABLES LIKE 'guest_folios';

