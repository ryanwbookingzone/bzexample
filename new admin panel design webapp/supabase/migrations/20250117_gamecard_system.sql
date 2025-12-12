-- =====================================================
-- RCLOUD GAMECARD SYSTEM DATABASE SCHEMA
-- Integrates with RCR2700 RFID Card Reader
-- =====================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- 1. RFID READER DEVICES
-- =====================================================
CREATE TABLE IF NOT EXISTS rfid_readers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    reader_name VARCHAR(100) NOT NULL,
    device_path VARCHAR(255) NOT NULL, -- e.g., /dev/ttyS6
    baud_rate INTEGER NOT NULL DEFAULT 9600,
    device_address INTEGER NOT NULL DEFAULT 0, -- 0-255
    firmware_version VARCHAR(50),
    status VARCHAR(20) NOT NULL DEFAULT 'offline', -- online, offline, error
    last_heartbeat TIMESTAMPTZ,
    location VARCHAR(100), -- e.g., "Front Desk", "Arcade Area", "POS Station 1"
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_rfid_readers_status ON rfid_readers(status);
CREATE INDEX idx_rfid_readers_active ON rfid_readers(is_active);

-- =====================================================
-- 2. GAMECARD TYPES / TIERS
-- =====================================================
CREATE TABLE IF NOT EXISTS gamecard_types (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    type_name VARCHAR(50) NOT NULL UNIQUE, -- "Standard", "VIP", "Membership Gold", "Prepaid", etc.
    type_code VARCHAR(20) NOT NULL UNIQUE, -- "STD", "VIP", "GOLD", "PREPAID"
    description TEXT,
    color_hex VARCHAR(7) DEFAULT '#3B82F6', -- Card visual color
    discount_percentage DECIMAL(5,2) DEFAULT 0, -- 10.00 = 10% discount
    bonus_percentage DECIMAL(5,2) DEFAULT 0, -- 5.00 = 5% bonus on top-ups
    min_topup_amount DECIMAL(10,2) DEFAULT 10.00,
    max_balance DECIMAL(10,2) DEFAULT 10000.00,
    requires_customer_binding BOOLEAN NOT NULL DEFAULT false,
    auto_reload_enabled BOOLEAN NOT NULL DEFAULT false,
    expiry_days INTEGER, -- NULL = never expires
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Insert default card types
INSERT INTO gamecard_types (type_name, type_code, description, color_hex, discount_percentage, bonus_percentage, min_topup_amount, max_balance)
VALUES 
    ('Standard Prepaid', 'STD', 'Basic prepaid game card for casual players', '#3B82F6', 0, 0, 10.00, 1000.00),
    ('VIP Member', 'VIP', 'VIP membership card with exclusive benefits', '#8B5CF6', 15.00, 10.00, 50.00, 5000.00),
    ('Gold Membership', 'GOLD', 'Premium gold membership with maximum benefits', '#F59E0B', 25.00, 20.00, 100.00, 10000.00),
    ('Youth Card', 'YOUTH', 'Special card for players under 18', '#10B981', 5.00, 5.00, 5.00, 500.00)
ON CONFLICT (type_code) DO NOTHING;

-- =====================================================
-- 3. GAMECARDS (RFID CARDS)
-- =====================================================
CREATE TABLE IF NOT EXISTS gamecards (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    card_uid VARCHAR(28) NOT NULL UNIQUE, -- Mifare UID in hex format (4 or 7 bytes)
    card_number VARCHAR(20) UNIQUE, -- Human-readable card number (optional)
    card_type_id UUID NOT NULL REFERENCES gamecard_types(id),
    customer_id UUID, -- NULL if not bound to customer yet
    
    -- Balance & Status
    current_balance DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    bonus_balance DECIMAL(10,2) NOT NULL DEFAULT 0.00, -- Separate bonus credits
    total_credits_issued DECIMAL(10,2) NOT NULL DEFAULT 0.00, -- Lifetime total
    total_credits_used DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    
    -- Card State
    status VARCHAR(20) NOT NULL DEFAULT 'active', -- active, suspended, blocked, expired, lost
    is_locked BOOLEAN NOT NULL DEFAULT false,
    
    -- Security
    auth_key_a BYTEA, -- 6-byte Mifare Key A (encrypted)
    auth_key_b BYTEA, -- 6-byte Mifare Key B (encrypted)
    last_used_at TIMESTAMPTZ,
    last_reader_id UUID REFERENCES rfid_readers(id),
    
    -- Dates
    issued_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    activated_at TIMESTAMPTZ,
    expires_at TIMESTAMPTZ, -- NULL = never expires
    blocked_at TIMESTAMPTZ,
    blocked_reason TEXT,
    
    -- Metadata
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_gamecards_uid ON gamecards(card_uid);
CREATE INDEX idx_gamecards_customer ON gamecards(customer_id);
CREATE INDEX idx_gamecards_status ON gamecards(status);
CREATE INDEX idx_gamecards_type ON gamecards(card_type_id);
CREATE INDEX idx_gamecards_balance ON gamecards(current_balance);

-- =====================================================
-- 4. GAMECARD TRANSACTIONS
-- =====================================================
CREATE TABLE IF NOT EXISTS gamecard_transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    card_id UUID NOT NULL REFERENCES gamecards(id),
    transaction_type VARCHAR(20) NOT NULL, -- topup, purchase, refund, bonus, transfer, adjustment
    
    -- Amounts
    amount DECIMAL(10,2) NOT NULL, -- Positive for credits, negative for charges
    bonus_amount DECIMAL(10,2) DEFAULT 0.00,
    balance_before DECIMAL(10,2) NOT NULL,
    balance_after DECIMAL(10,2) NOT NULL,
    
    -- Payment Info (for topups)
    payment_method VARCHAR(20), -- cash, card, online, pos_integration
    payment_reference VARCHAR(100), -- External payment ID
    
    -- Related Entities
    booking_id UUID, -- If used for activity booking
    order_id UUID, -- If used for POS purchase
    customer_id UUID,
    reader_id UUID REFERENCES rfid_readers(id),
    processed_by_user_id UUID, -- Admin/staff who processed
    
    -- Transaction Details
    description TEXT,
    metadata JSONB, -- Store additional data (items purchased, activity booked, etc.)
    
    -- Status
    status VARCHAR(20) NOT NULL DEFAULT 'completed', -- pending, completed, failed, reversed
    reversed_by_transaction_id UUID REFERENCES gamecard_transactions(id),
    
    -- Timestamps
    transaction_time TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_transactions_card ON gamecard_transactions(card_id);
CREATE INDEX idx_transactions_type ON gamecard_transactions(transaction_type);
CREATE INDEX idx_transactions_customer ON gamecard_transactions(customer_id);
CREATE INDEX idx_transactions_time ON gamecard_transactions(transaction_time DESC);
CREATE INDEX idx_transactions_status ON gamecard_transactions(status);
CREATE INDEX idx_transactions_booking ON gamecard_transactions(booking_id);

-- =====================================================
-- 5. CARD ACTIVITY LOG (Reader Events)
-- =====================================================
CREATE TABLE IF NOT EXISTS gamecard_activity_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    card_uid VARCHAR(28) NOT NULL, -- May not be registered yet
    card_id UUID REFERENCES gamecards(id), -- NULL if unregistered card
    reader_id UUID NOT NULL REFERENCES rfid_readers(id),
    event_type VARCHAR(30) NOT NULL, -- scan, read_success, read_failed, auth_success, auth_failed, write_success, write_failed
    event_data JSONB, -- Additional event details
    error_code VARCHAR(10),
    error_message TEXT,
    detected_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_activity_log_card_uid ON gamecard_activity_log(card_uid);
CREATE INDEX idx_activity_log_card ON gamecard_activity_log(card_id);
CREATE INDEX idx_activity_log_reader ON gamecard_activity_log(reader_id);
CREATE INDEX idx_activity_log_time ON gamecard_activity_log(detected_at DESC);

-- =====================================================
-- 6. CUSTOMER CARD BINDING (Many-to-Many)
-- =====================================================
CREATE TABLE IF NOT EXISTS customer_gamecards (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID NOT NULL,
    card_id UUID NOT NULL REFERENCES gamecards(id),
    is_primary BOOLEAN NOT NULL DEFAULT false, -- Primary card for this customer
    nickname VARCHAR(50), -- Customer's nickname for card
    bound_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(customer_id, card_id)
);

CREATE INDEX idx_customer_cards_customer ON customer_gamecards(customer_id);
CREATE INDEX idx_customer_cards_card ON customer_gamecards(card_id);

-- =====================================================
-- 7. TOPUP PACKAGES (Predefined Amounts)
-- =====================================================
CREATE TABLE IF NOT EXISTS topup_packages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    package_name VARCHAR(50) NOT NULL,
    topup_amount DECIMAL(10,2) NOT NULL, -- Amount customer pays
    bonus_amount DECIMAL(10,2) NOT NULL DEFAULT 0, -- Extra credits given
    total_credits DECIMAL(10,2) GENERATED ALWAYS AS (topup_amount + bonus_amount) STORED,
    discount_percentage DECIMAL(5,2) DEFAULT 0,
    card_type_id UUID REFERENCES gamecard_types(id), -- NULL = all types
    is_promotional BOOLEAN NOT NULL DEFAULT false,
    promo_starts_at TIMESTAMPTZ,
    promo_ends_at TIMESTAMPTZ,
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Insert default packages
INSERT INTO topup_packages (package_name, topup_amount, bonus_amount, discount_percentage, display_order)
VALUES 
    ('Quick $10', 10.00, 0.00, 0, 1),
    ('Popular $25', 25.00, 2.50, 10, 2),
    ('Best Value $50', 50.00, 10.00, 20, 3),
    ('Premium $100', 100.00, 25.00, 25, 4),
    ('Mega $200', 200.00, 60.00, 30, 5)
ON CONFLICT DO NOTHING;

-- =====================================================
-- 8. GAMECARD ANALYTICS (Materialized View)
-- =====================================================
CREATE MATERIALIZED VIEW IF NOT EXISTS gamecard_analytics AS
SELECT 
    DATE_TRUNC('day', transaction_time) AS date,
    transaction_type,
    COUNT(*) AS transaction_count,
    SUM(amount) AS total_amount,
    SUM(bonus_amount) AS total_bonus,
    AVG(amount) AS avg_amount,
    COUNT(DISTINCT card_id) AS unique_cards,
    COUNT(DISTINCT customer_id) AS unique_customers
FROM gamecard_transactions
WHERE status = 'completed'
GROUP BY DATE_TRUNC('day', transaction_time), transaction_type;

CREATE INDEX idx_analytics_date ON gamecard_analytics(date DESC);

-- =====================================================
-- FUNCTIONS & TRIGGERS
-- =====================================================

-- Function: Update card balance after transaction
CREATE OR REPLACE FUNCTION update_gamecard_balance()
RETURNS TRIGGER AS $$
BEGIN
    -- Only update if transaction is completed
    IF NEW.status = 'completed' THEN
        UPDATE gamecards
        SET 
            current_balance = NEW.balance_after,
            total_credits_used = total_credits_used + CASE WHEN NEW.amount < 0 THEN ABS(NEW.amount) ELSE 0 END,
            total_credits_issued = total_credits_issued + CASE WHEN NEW.transaction_type IN ('topup', 'bonus') THEN NEW.amount ELSE 0 END,
            last_used_at = NEW.transaction_time,
            updated_at = NOW()
        WHERE id = NEW.card_id;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_card_balance
AFTER INSERT ON gamecard_transactions
FOR EACH ROW
EXECUTE FUNCTION update_gamecard_balance();

-- Function: Auto-update timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_gamecards_updated_at BEFORE UPDATE ON gamecards FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trigger_gamecard_types_updated_at BEFORE UPDATE ON gamecard_types FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trigger_rfid_readers_updated_at BEFORE UPDATE ON rfid_readers FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER trigger_topup_packages_updated_at BEFORE UPDATE ON topup_packages FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function: Get card balance
CREATE OR REPLACE FUNCTION get_card_balance(p_card_uid VARCHAR)
RETURNS TABLE (
    card_id UUID,
    balance DECIMAL(10,2),
    bonus_balance DECIMAL(10,2),
    total_balance DECIMAL(10,2),
    status VARCHAR
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        id,
        current_balance,
        bonus_balance,
        (current_balance + bonus_balance) AS total_balance,
        gamecards.status
    FROM gamecards
    WHERE card_uid = p_card_uid
    AND status = 'active'
    AND (expires_at IS NULL OR expires_at > NOW());
END;
$$ LANGUAGE plpgsql;

-- Function: Process card transaction (with validation)
CREATE OR REPLACE FUNCTION process_card_transaction(
    p_card_uid VARCHAR,
    p_transaction_type VARCHAR,
    p_amount DECIMAL,
    p_description TEXT DEFAULT NULL,
    p_reader_id UUID DEFAULT NULL,
    p_customer_id UUID DEFAULT NULL,
    p_payment_method VARCHAR DEFAULT NULL
)
RETURNS UUID AS $$
DECLARE
    v_card_id UUID;
    v_balance_before DECIMAL(10,2);
    v_balance_after DECIMAL(10,2);
    v_transaction_id UUID;
BEGIN
    -- Get card and current balance
    SELECT id, current_balance INTO v_card_id, v_balance_before
    FROM gamecards
    WHERE card_uid = p_card_uid
    AND status = 'active'
    AND is_locked = false;

    IF v_card_id IS NULL THEN
        RAISE EXCEPTION 'Card not found, inactive, or locked';
    END IF;

    -- Calculate new balance
    v_balance_after := v_balance_before + p_amount;

    -- Validate sufficient balance for charges
    IF p_amount < 0 AND v_balance_after < 0 THEN
        RAISE EXCEPTION 'Insufficient balance';
    END IF;

    -- Insert transaction
    INSERT INTO gamecard_transactions (
        card_id, transaction_type, amount, balance_before, balance_after,
        description, reader_id, customer_id, payment_method, status
    ) VALUES (
        v_card_id, p_transaction_type, p_amount, v_balance_before, v_balance_after,
        p_description, p_reader_id, p_customer_id, p_payment_method, 'completed'
    ) RETURNING id INTO v_transaction_id;

    RETURN v_transaction_id;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- ROW LEVEL SECURITY (Optional - enable if needed)
-- =====================================================
-- ALTER TABLE gamecards ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE gamecard_transactions ENABLE ROW LEVEL SECURITY;
-- Add policies as needed for multi-tenant scenarios

-- =====================================================
-- REFRESH ANALYTICS VIEW (Call periodically)
-- =====================================================
-- Run this on a schedule (e.g., every hour)
-- REFRESH MATERIALIZED VIEW CONCURRENTLY gamecard_analytics;

COMMENT ON TABLE rfid_readers IS 'RCLOUD RCR2700 RFID reader devices';
COMMENT ON TABLE gamecards IS 'Physical RFID game cards with Mifare UIDs';
COMMENT ON TABLE gamecard_transactions IS 'All card balance transactions (topups, purchases, refunds)';
COMMENT ON TABLE gamecard_activity_log IS 'Low-level RFID reader scan events';
COMMENT ON TABLE gamecard_types IS 'Card membership tiers and types';
COMMENT ON TABLE topup_packages IS 'Predefined topup amounts with bonuses';

