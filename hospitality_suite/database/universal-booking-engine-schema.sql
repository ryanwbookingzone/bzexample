-- ========================================
-- UNIVERSAL BOOKING ENGINE - Database Schema
-- Merges Guest Folio + Unified Schedule + Unified POS
-- ========================================

-- Universal Cart Table (The Core Innovation!)
CREATE TABLE IF NOT EXISTS universal_cart (
    id VARCHAR(36) PRIMARY KEY,
    cart_number VARCHAR(50) UNIQUE NOT NULL,
    
    -- Guest Information
    guest_id VARCHAR(36),
    guest_name VARCHAR(255),
    guest_email VARCHAR(255),
    guest_phone VARCHAR(50),
    session_id VARCHAR(100),
    
    -- Trip Details
    trip_start_date DATE NOT NULL,
    trip_end_date DATE NOT NULL,
    party_size_adults INT DEFAULT 2,
    party_size_children INT DEFAULT 0,
    total_party_size INT GENERATED ALWAYS AS (party_size_adults + party_size_children) STORED,
    
    -- Cart Items (JSON Array)
    cart_items JSON,
    /*
    Example structure:
    [
        {
            "item_id": "hotel-room-101",
            "type": "hotel",
            "category": "accommodation",
            "title": "Standard Room",
            "date": "2025-12-20",
            "time": null,
            "duration_value": 2,
            "duration_unit": "nights",
            "quantity": 1,
            "unit_price": 159.00,
            "total_price": 318.00,
            "resource_id": "room-101",
            "resource_type": "hotel_room",
            "details": {
                "room_type": "Standard",
                "check_in_date": "2025-12-20",
                "check_out_date": "2025-12-22",
                "number_of_guests": 2
            }
        },
        {
            "item_id": "bowling-lane-5-12212025-1100",
            "type": "activity",
            "category": "bowling",
            "title": "Bowling Lane 5",
            "date": "2025-12-21",
            "time": "11:00:00",
            "duration_value": 2,
            "duration_unit": "hours",
            "quantity": 4,
            "unit_price": 18.75,
            "total_price": 75.00,
            "resource_id": "lane-5",
            "resource_type": "bowling_lane",
            "details": {
                "players": 4,
                "shoe_rental": true
            }
        },
        {
            "item_id": "movie-avengers-2-show-123",
            "type": "cinema",
            "category": "entertainment",
            "title": "Avengers 2: Rise Again",
            "date": "2025-12-20",
            "time": "20:00:00",
            "duration_value": 120,
            "duration_unit": "minutes",
            "quantity": 4,
            "unit_price": 15.00,
            "total_price": 60.00,
            "resource_id": "screen-3",
            "resource_type": "cinema_screen",
            "details": {
                "showtime_id": "show-123",
                "screen_number": 3,
                "seats": ["A1", "A2", "A3", "A4"],
                "ticket_type": "standard"
            }
        },
        {
            "item_id": "dining-table-12-12202025-2130",
            "type": "dining",
            "category": "restaurant",
            "title": "Dinner Reservation",
            "date": "2025-12-20",
            "time": "21:30:00",
            "duration_value": 90,
            "duration_unit": "minutes",
            "quantity": 4,
            "unit_price": 0.00,
            "total_price": 0.00,
            "resource_id": "table-12",
            "resource_type": "restaurant_table",
            "details": {
                "table_number": "12",
                "party_size": 4,
                "special_requests": "Window seat preferred"
            }
        },
        {
            "item_id": "food-nachos-grande",
            "type": "food",
            "category": "concessions",
            "title": "Nachos Grande",
            "date": "2025-12-20",
            "time": "20:00:00",
            "duration_value": null,
            "duration_unit": null,
            "quantity": 2,
            "unit_price": 14.00,
            "total_price": 28.00,
            "resource_id": null,
            "resource_type": null,
            "details": {
                "item_code": "NACHOS-LG",
                "toppings": ["cheese", "jalapeños", "sour cream"]
            }
        }
    ]
    */
    
    -- Timeline View (Auto-generated from cart_items)
    timeline JSON,
    /*
    Example structure:
    {
        "2025-12-20": [
            {"time": "15:00", "type": "hotel", "title": "Hotel Check-in", "duration": null},
            {"time": "20:00", "type": "cinema", "title": "Avengers 2", "duration": 120},
            {"time": "21:30", "type": "dining", "title": "Dinner Reservation", "duration": 90}
        ],
        "2025-12-21": [
            {"time": "11:00", "type": "activity", "title": "Bowling Lane 5", "duration": 120},
            {"time": "14:00", "type": "activity", "title": "Axe Throwing Bay 2", "duration": 60},
            {"time": "18:00", "type": "dining", "title": "Dinner Reservation", "duration": 90}
        ],
        "2025-12-22": [
            {"time": "10:00", "type": "hotel", "title": "Hotel Check-out", "duration": null}
        ]
    }
    */
    
    -- Conflict Detection
    has_conflicts BOOLEAN DEFAULT FALSE,
    conflicts JSON,
    /*
    Example structure:
    [
        {
            "conflict_type": "time_overlap",
            "severity": "high",
            "item1_id": "bowling-lane-5-12212025-1100",
            "item2_id": "axe-throwing-bay-2-12212025-1200",
            "message": "Bowling ends at 1:00 PM but Axe Throwing starts at 12:00 PM",
            "suggested_fix": "Move axe throwing to 2:00 PM"
        },
        {
            "conflict_type": "travel_time",
            "severity": "medium",
            "item1_id": "movie-screen-3",
            "item2_id": "dining-table-12",
            "message": "Only 30 minutes between movie end and dinner",
            "suggested_fix": "Add 15 minutes buffer time"
        }
    ]
    */
    
    -- Smart Suggestions (AI-generated)
    suggestions JSON,
    /*
    Example structure:
    [
        {
            "suggestion_type": "cross_sell",
            "priority": "high",
            "title": "Add arcade time for $25 and save 20%!",
            "item": {
                "item_id": "gamecard-25",
                "type": "gamecard",
                "title": "$25 Game Card with $5 bonus",
                "price": 25.00,
                "discount_percent": 20,
                "savings": 5.00
            },
            "reason": "Most guests with activities also enjoy arcade",
            "conversion_rate": 0.45
        },
        {
            "suggestion_type": "package_upgrade",
            "priority": "high",
            "title": "Upgrade to Weekend Warrior Package",
            "package": {
                "package_id": "weekend-warrior",
                "title": "Weekend Warrior Package",
                "included_items": ["hotel", "2_activities", "1_meal"],
                "regular_price": 609.00,
                "package_price": 487.00,
                "savings": 122.00,
                "discount_percent": 20
            },
            "reason": "You're $45 away from unlocking this package",
            "conversion_rate": 0.32
        },
        {
            "suggestion_type": "fill_gap",
            "priority": "medium",
            "title": "Most guests also book breakfast!",
            "item": {
                "item_id": "breakfast-buffet-4",
                "type": "dining",
                "title": "Sunday Breakfast for 4",
                "price": 48.00,
                "discount_percent": 15,
                "savings": 7.20
            },
            "reason": "You have hotel but no breakfast reservation",
            "conversion_rate": 0.67
        }
    ]
    */
    
    -- Pricing
    subtotal DECIMAL(10,2) DEFAULT 0.00,
    discount_amount DECIMAL(10,2) DEFAULT 0.00,
    discount_type VARCHAR(50),
    discount_code VARCHAR(50),
    tax_amount DECIMAL(10,2) DEFAULT 0.00,
    total_amount DECIMAL(10,2) DEFAULT 0.00,
    
    -- Package Information (if part of a package)
    package_id VARCHAR(36),
    package_name VARCHAR(255),
    package_discount_percent DECIMAL(5,2),
    
    -- Payment Information
    payment_intent VARCHAR(100),
    payment_status ENUM('pending', 'deposit_paid', 'fully_paid', 'refunded') DEFAULT 'pending',
    deposit_amount DECIMAL(10,2),
    amount_paid DECIMAL(10,2) DEFAULT 0.00,
    balance_due DECIMAL(10,2),
    
    -- Status & Lifecycle
    status ENUM('active', 'held', 'checked_out', 'abandoned', 'converted_to_folio') DEFAULT 'active',
    converted_to_folio_id VARCHAR(36),
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    last_activity_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP,
    checked_out_at TIMESTAMP,
    
    -- User Agent & Source
    user_agent TEXT,
    source VARCHAR(50),
    device_type ENUM('mobile', 'tablet', 'desktop') DEFAULT 'desktop',
    
    -- Notes
    internal_notes TEXT,
    customer_notes TEXT,
    
    -- Indexes
    INDEX idx_guest_id (guest_id),
    INDEX idx_session_id (session_id),
    INDEX idx_trip_dates (trip_start_date, trip_end_date),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at),
    INDEX idx_expires_at (expires_at),
    FOREIGN KEY (converted_to_folio_id) REFERENCES guest_folios(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- Availability Cache Table
-- ========================================

CREATE TABLE IF NOT EXISTS availability_cache (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    
    -- Resource Information
    resource_id VARCHAR(100) NOT NULL,
    resource_type VARCHAR(50) NOT NULL,
    resource_name VARCHAR(255),
    
    -- Date & Time
    availability_date DATE NOT NULL,
    time_slot TIME,
    
    -- Availability Status
    is_available BOOLEAN DEFAULT TRUE,
    capacity INT,
    booked_capacity INT DEFAULT 0,
    remaining_capacity INT GENERATED ALWAYS AS (capacity - booked_capacity) STORED,
    
    -- Booking Details
    booking_ids JSON,
    
    -- Pricing
    base_price DECIMAL(10,2),
    dynamic_price DECIMAL(10,2),
    surge_multiplier DECIMAL(5,2) DEFAULT 1.00,
    
    -- Cache Metadata
    cached_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP,
    is_stale BOOLEAN DEFAULT FALSE,
    
    -- Indexes
    INDEX idx_resource_date (resource_id, availability_date),
    INDEX idx_resource_type_date (resource_type, availability_date),
    INDEX idx_is_available (is_available),
    INDEX idx_expires_at (expires_at),
    UNIQUE KEY uk_resource_date_time (resource_id, availability_date, time_slot)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- Smart Packages Table
-- ========================================

CREATE TABLE IF NOT EXISTS smart_packages (
    id VARCHAR(36) PRIMARY KEY,
    package_code VARCHAR(50) UNIQUE NOT NULL,
    package_name VARCHAR(255) NOT NULL,
    package_description TEXT,
    
    -- Package Requirements
    required_categories JSON,
    /*
    Example: ["hotel", "activity", "activity", "dining"]
    Must have 1 hotel + 2 activities + 1 dining to qualify
    */
    
    min_items INT DEFAULT 3,
    max_items INT,
    
    -- Pricing
    discount_type ENUM('percent', 'fixed', 'tiered') NOT NULL,
    discount_value DECIMAL(10,2) NOT NULL,
    min_spend DECIMAL(10,2),
    
    -- Validity
    valid_from DATE,
    valid_to DATE,
    valid_days_of_week VARCHAR(20),
    
    -- Limits
    max_uses INT,
    current_uses INT DEFAULT 0,
    max_uses_per_customer INT DEFAULT 1,
    
    -- Status
    is_active BOOLEAN DEFAULT TRUE,
    is_featured BOOLEAN DEFAULT FALSE,
    
    -- Metadata
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_package_code (package_code),
    INDEX idx_is_active (is_active),
    INDEX idx_valid_dates (valid_from, valid_to)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- Guest Preferences Table
-- ========================================

CREATE TABLE IF NOT EXISTS guest_preferences (
    id VARCHAR(36) PRIMARY KEY,
    guest_id VARCHAR(36) NOT NULL,
    
    -- Favorite Activities
    favorite_activity_types JSON,
    favorite_food_items JSON,
    favorite_venues JSON,
    
    -- Preferences
    preferred_time_of_day ENUM('morning', 'afternoon', 'evening', 'night'),
    typical_party_size INT,
    typical_stay_duration INT,
    
    -- Historical Data
    total_bookings INT DEFAULT 0,
    total_spent DECIMAL(10,2) DEFAULT 0.00,
    avg_transaction_value DECIMAL(10,2),
    last_visit_date DATE,
    
    -- Behavioral Patterns
    booking_lead_time_avg_days INT,
    most_active_day_of_week VARCHAR(10),
    price_sensitivity ENUM('low', 'medium', 'high') DEFAULT 'medium',
    
    -- Calculated Scores
    loyalty_score INT DEFAULT 0,
    cross_sell_affinity DECIMAL(5,2),
    churn_risk ENUM('low', 'medium', 'high') DEFAULT 'low',
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_guest_id (guest_id),
    FOREIGN KEY (guest_id) REFERENCES guest_folios(guest_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- Booking Analytics Table
-- ========================================

CREATE TABLE IF NOT EXISTS booking_analytics (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cart_id VARCHAR(36),
    
    -- Funnel Stage
    funnel_stage ENUM(
        'cart_created',
        'date_selected',
        'first_item_added',
        'multiple_categories',
        'suggestion_clicked',
        'suggestion_added',
        'checkout_initiated',
        'payment_completed',
        'abandoned'
    ) NOT NULL,
    
    -- Event Data
    event_timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    time_in_stage_seconds INT,
    
    -- Cart State at Event
    items_in_cart INT,
    categories_in_cart INT,
    cart_value DECIMAL(10,2),
    
    -- User Behavior
    page_views INT,
    search_queries INT,
    filter_changes INT,
    
    -- Source & Device
    source VARCHAR(50),
    device_type VARCHAR(20),
    user_agent TEXT,
    
    -- A/B Testing
    experiment_id VARCHAR(50),
    variant_id VARCHAR(50),
    
    INDEX idx_cart_id (cart_id),
    INDEX idx_funnel_stage (funnel_stage),
    INDEX idx_event_timestamp (event_timestamp),
    FOREIGN KEY (cart_id) REFERENCES universal_cart(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================
-- VIEWS
-- ========================================

-- Active Carts Summary
CREATE OR REPLACE VIEW v_active_carts_summary AS
SELECT 
    COUNT(*) AS total_active_carts,
    SUM(total_amount) AS total_cart_value,
    AVG(total_amount) AS avg_cart_value,
    AVG(JSON_LENGTH(cart_items)) AS avg_items_per_cart,
    SUM(CASE WHEN JSON_LENGTH(cart_items) > 1 THEN 1 ELSE 0 END) AS multi_item_carts,
    SUM(CASE WHEN has_conflicts = TRUE THEN 1 ELSE 0 END) AS carts_with_conflicts,
    DATE(created_at) AS cart_date
FROM universal_cart
WHERE status = 'active'
GROUP BY DATE(created_at)
ORDER BY cart_date DESC;

-- Conversion Funnel
CREATE OR REPLACE VIEW v_conversion_funnel AS
SELECT 
    funnel_stage,
    COUNT(DISTINCT cart_id) AS carts_at_stage,
    AVG(time_in_stage_seconds) AS avg_time_in_stage,
    AVG(cart_value) AS avg_cart_value_at_stage,
    DATE(event_timestamp) AS analytics_date
FROM booking_analytics
GROUP BY funnel_stage, DATE(event_timestamp)
ORDER BY analytics_date DESC, 
    FIELD(funnel_stage, 'cart_created', 'date_selected', 'first_item_added', 
          'multiple_categories', 'checkout_initiated', 'payment_completed');

-- Cross-Category Performance
CREATE OR REPLACE VIEW v_cross_category_performance AS
SELECT 
    DATE(created_at) AS booking_date,
    COUNT(*) AS total_carts,
    SUM(CASE WHEN cart_items LIKE '%"type":"hotel"%' THEN 1 ELSE 0 END) AS has_hotel,
    SUM(CASE WHEN cart_items LIKE '%"type":"activity"%' THEN 1 ELSE 0 END) AS has_activity,
    SUM(CASE WHEN cart_items LIKE '%"type":"cinema"%' THEN 1 ELSE 0 END) AS has_cinema,
    SUM(CASE WHEN cart_items LIKE '%"type":"dining"%' THEN 1 ELSE 0 END) AS has_dining,
    SUM(CASE WHEN cart_items LIKE '%"type":"food"%' THEN 1 ELSE 0 END) AS has_food,
    AVG(total_amount) AS avg_transaction_value
FROM universal_cart
WHERE status = 'checked_out'
GROUP BY DATE(created_at)
ORDER BY booking_date DESC;

-- ========================================
-- STORED PROCEDURES
-- ========================================

DELIMITER //

-- Convert Cart to Guest Folio
CREATE PROCEDURE sp_convert_cart_to_folio(
    IN p_cart_id VARCHAR(36),
    IN p_converted_by VARCHAR(100),
    OUT p_folio_id VARCHAR(36)
)
BEGIN
    DECLARE v_cart_exists INT;
    DECLARE v_folio_number VARCHAR(50);
    
    -- Check if cart exists
    SELECT COUNT(*) INTO v_cart_exists
    FROM universal_cart
    WHERE id = p_cart_id AND status = 'checked_out';
    
    IF v_cart_exists = 0 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Cart not found or not checked out';
    END IF;
    
    -- Generate folio ID and number
    SET p_folio_id = UUID();
    SET v_folio_number = CONCAT('F-', DATE_FORMAT(NOW(), '%Y%m%d'), '-', SUBSTRING(UUID(), 1, 8));
    
    -- Create guest folio from cart
    INSERT INTO guest_folios (
        id,
        folio_number,
        guest_name,
        guest_email,
        guest_phone,
        guest_count,
        check_in_date,
        check_out_date,
        status,
        subtotal,
        tax_amount,
        total_amount,
        balance_due,
        created_by
    )
    SELECT 
        p_folio_id,
        v_folio_number,
        guest_name,
        guest_email,
        guest_phone,
        total_party_size,
        trip_start_date,
        trip_end_date,
        'confirmed',
        subtotal,
        tax_amount,
        total_amount,
        balance_due,
        p_converted_by
    FROM universal_cart
    WHERE id = p_cart_id;
    
    -- Convert cart items to folio line items
    -- (This would need JSON parsing - simplified here)
    
    -- Update cart status
    UPDATE universal_cart
    SET status = 'converted_to_folio',
        converted_to_folio_id = p_folio_id,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = p_cart_id;
    
    -- Log action
    INSERT INTO folio_audit_log (folio_id, action, action_by, notes)
    VALUES (p_folio_id, 'FOLIO_CREATED_FROM_CART', p_converted_by, 
            CONCAT('Converted from cart: ', p_cart_id));
    
    SELECT v_folio_number AS message, p_folio_id AS folio_id;
END //

DELIMITER ;

-- ========================================
-- SAMPLE DATA
-- ========================================

-- Insert sample cart
INSERT INTO universal_cart (
    id,
    cart_number,
    guest_name,
    guest_email,
    guest_phone,
    trip_start_date,
    trip_end_date,
    party_size_adults,
    party_size_children,
    cart_items,
    subtotal,
    tax_amount,
    total_amount,
    balance_due,
    status
) VALUES (
    UUID(),
    'CART-2025001',
    'John Smith',
    'john@example.com',
    '555-0123',
    '2025-12-20',
    '2025-12-22',
    2,
    2,
    '[
        {"item_id": "hotel-101", "type": "hotel", "title": "Standard Room", "quantity": 1, "total_price": 318.00},
        {"item_id": "bowling-lane-5", "type": "activity", "title": "Bowling", "quantity": 4, "total_price": 75.00},
        {"item_id": "movie-avengers", "type": "cinema", "title": "Avengers 2", "quantity": 4, "total_price": 60.00}
    ]',
    453.00,
    36.24,
    489.24,
    489.24,
    'active'
);

SELECT 'Universal Booking Engine Tables Created Successfully!' AS Status;

