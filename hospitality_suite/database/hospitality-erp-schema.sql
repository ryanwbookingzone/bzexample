-- ============================================
-- HOSPITALITY ERP - COMPLETE DATABASE SCHEMA
-- PostgreSQL 14+
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- 1. USERS & AUTHENTICATION
-- ============================================

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('admin', 'manager', 'staff')),
    property_id UUID,
    status VARCHAR(50) DEFAULT 'active',
    last_login TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

-- ============================================
-- 2. PROPERTIES
-- ============================================

CREATE TABLE properties (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    address VARCHAR(500),
    city VARCHAR(100),
    state VARCHAR(50),
    zip VARCHAR(20),
    country VARCHAR(100),
    phone VARCHAR(50),
    email VARCHAR(255),
    website VARCHAR(255),
    timezone VARCHAR(100) DEFAULT 'America/Los_Angeles',
    currency VARCHAR(3) DEFAULT 'USD',
    language VARCHAR(10) DEFAULT 'en',
    total_rooms INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 3. ROOMS
-- ============================================

CREATE TABLE rooms (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    property_id UUID REFERENCES properties(id),
    room_number VARCHAR(50) NOT NULL,
    room_type VARCHAR(100),
    floor INTEGER,
    status VARCHAR(50) DEFAULT 'clean' CHECK (status IN ('clean', 'dirty', 'occupied', 'blocked', 'maintenance')),
    max_occupancy INTEGER DEFAULT 2,
    rate DECIMAL(10,2),
    features JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(property_id, room_number)
);

CREATE INDEX idx_rooms_property ON rooms(property_id);
CREATE INDEX idx_rooms_status ON rooms(status);

-- ============================================
-- 4. GUESTS
-- ============================================

CREATE TABLE guests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(50),
    address VARCHAR(500),
    city VARCHAR(100),
    state VARCHAR(50),
    zip VARCHAR(20),
    country VARCHAR(100),
    date_of_birth DATE,
    passport_number VARCHAR(50),
    loyalty_tier VARCHAR(50) DEFAULT 'standard',
    lifetime_value DECIMAL(12,2) DEFAULT 0,
    total_visits INTEGER DEFAULT 0,
    preferences JSONB,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_guests_email ON guests(email);
CREATE INDEX idx_guests_name ON guests(last_name, first_name);

-- ============================================
-- 5. RESERVATIONS
-- ============================================

CREATE TABLE reservations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    property_id UUID REFERENCES properties(id),
    guest_id UUID REFERENCES guests(id),
    room_id UUID REFERENCES rooms(id),
    confirmation_number VARCHAR(50) UNIQUE NOT NULL,
    check_in_date DATE NOT NULL,
    check_out_date DATE NOT NULL,
    adults INTEGER DEFAULT 1,
    children INTEGER DEFAULT 0,
    room_rate DECIMAL(10,2) NOT NULL,
    total_amount DECIMAL(12,2),
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'checked-in', 'checked-out', 'cancelled', 'no-show')),
    source VARCHAR(100),
    special_requests TEXT,
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_reservations_property ON reservations(property_id);
CREATE INDEX idx_reservations_guest ON reservations(guest_id);
CREATE INDEX idx_reservations_dates ON reservations(check_in_date, check_out_date);
CREATE INDEX idx_reservations_status ON reservations(status);

-- ============================================
-- 6. FOLIOS (Guest Charges)
-- ============================================

CREATE TABLE folios (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    reservation_id UUID REFERENCES reservations(id),
    folio_number VARCHAR(50) UNIQUE NOT NULL,
    guest_id UUID REFERENCES guests(id),
    total_charges DECIMAL(12,2) DEFAULT 0,
    total_payments DECIMAL(12,2) DEFAULT 0,
    balance DECIMAL(12,2) DEFAULT 0,
    status VARCHAR(50) DEFAULT 'open' CHECK (status IN ('open', 'settled', 'transferred')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Folio Charges
CREATE TABLE folio_charges (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    folio_id UUID REFERENCES folios(id) ON DELETE CASCADE,
    charge_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    description VARCHAR(255) NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    category VARCHAR(100),
    posted_by UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Folio Payments
CREATE TABLE folio_payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    folio_id UUID REFERENCES folios(id) ON DELETE CASCADE,
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    amount DECIMAL(10,2) NOT NULL,
    payment_method VARCHAR(50) NOT NULL,
    reference_number VARCHAR(100),
    posted_by UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_folios_reservation ON folios(reservation_id);
CREATE INDEX idx_folio_charges_folio ON folio_charges(folio_id);
CREATE INDEX idx_folio_payments_folio ON folio_payments(folio_id);

-- ============================================
-- 7. HOUSEKEEPING
-- ============================================

CREATE TABLE housekeeping_tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    property_id UUID REFERENCES properties(id),
    room_id UUID REFERENCES rooms(id),
    task_type VARCHAR(50) NOT NULL CHECK (task_type IN ('checkout', 'stayover', 'vacant', 'deep-clean', 'turndown')),
    priority VARCHAR(20) DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'in-progress', 'completed', 'verified')),
    assigned_to UUID REFERENCES users(id),
    due_time TIMESTAMP,
    started_at TIMESTAMP,
    completed_at TIMESTAMP,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_housekeeping_property ON housekeeping_tasks(property_id);
CREATE INDEX idx_housekeeping_room ON housekeeping_tasks(room_id);
CREATE INDEX idx_housekeeping_status ON housekeeping_tasks(status);

-- ============================================
-- 8. POS & ORDERS
-- ============================================

CREATE TABLE pos_orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    property_id UUID REFERENCES properties(id),
    order_number VARCHAR(50) UNIQUE NOT NULL,
    order_type VARCHAR(50) CHECK (order_type IN ('dine-in', 'takeout', 'room-service', 'bar')),
    table_number VARCHAR(20),
    room_number VARCHAR(20),
    guest_id UUID REFERENCES guests(id),
    folio_id UUID REFERENCES folios(id),
    subtotal DECIMAL(10,2) DEFAULT 0,
    tax DECIMAL(10,2) DEFAULT 0,
    tip DECIMAL(10,2) DEFAULT 0,
    total DECIMAL(10,2) DEFAULT 0,
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'preparing', 'ready', 'served', 'completed', 'cancelled')),
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE pos_order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES pos_orders(id) ON DELETE CASCADE,
    item_name VARCHAR(255) NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 1,
    unit_price DECIMAL(10,2) NOT NULL,
    total_price DECIMAL(10,2) NOT NULL,
    special_instructions TEXT,
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_pos_orders_property ON pos_orders(property_id);
CREATE INDEX idx_pos_orders_status ON pos_orders(status);
CREATE INDEX idx_pos_order_items_order ON pos_order_items(order_id);

-- ============================================
-- 9. INVENTORY
-- ============================================

CREATE TABLE inventory_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    property_id UUID REFERENCES properties(id),
    sku VARCHAR(100) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    unit_of_measure VARCHAR(50) DEFAULT 'unit',
    quantity_on_hand DECIMAL(10,2) DEFAULT 0,
    reorder_point DECIMAL(10,2) DEFAULT 0,
    unit_cost DECIMAL(10,2),
    status VARCHAR(50) DEFAULT 'in-stock',
    location VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE inventory_transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    item_id UUID REFERENCES inventory_items(id),
    transaction_type VARCHAR(50) NOT NULL CHECK (transaction_type IN ('receipt', 'issue', 'adjustment', 'transfer')),
    quantity DECIMAL(10,2) NOT NULL,
    reference_number VARCHAR(100),
    notes TEXT,
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_inventory_items_property ON inventory_items(property_id);
CREATE INDEX idx_inventory_items_category ON inventory_items(category);
CREATE INDEX idx_inventory_transactions_item ON inventory_transactions(item_id);

-- ============================================
-- 10. EVENTS & BANQUETS
-- ============================================

CREATE TABLE event_bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    property_id UUID REFERENCES properties(id),
    event_name VARCHAR(255) NOT NULL,
    event_type VARCHAR(100),
    event_date DATE NOT NULL,
    start_time TIME,
    end_time TIME,
    expected_guests INTEGER,
    contact_name VARCHAR(255),
    contact_email VARCHAR(255),
    contact_phone VARCHAR(50),
    space_name VARCHAR(100),
    setup_type VARCHAR(100),
    estimated_revenue DECIMAL(12,2),
    deposit_amount DECIMAL(10,2),
    status VARCHAR(50) DEFAULT 'tentative' CHECK (status IN ('tentative', 'confirmed', 'cancelled', 'completed')),
    notes TEXT,
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_events_property ON event_bookings(property_id);
CREATE INDEX idx_events_date ON event_bookings(event_date);
CREATE INDEX idx_events_status ON event_bookings(status);

-- ============================================
-- 11. MAINTENANCE
-- ============================================

CREATE TABLE work_orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    property_id UUID REFERENCES properties(id),
    work_order_number VARCHAR(50) UNIQUE NOT NULL,
    location VARCHAR(255) NOT NULL,
    issue_description TEXT NOT NULL,
    priority VARCHAR(20) DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'emergency')),
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'in-progress', 'completed', 'cancelled')),
    assigned_to UUID REFERENCES users(id),
    reported_by UUID REFERENCES users(id),
    estimated_cost DECIMAL(10,2),
    actual_cost DECIMAL(10,2),
    due_date DATE,
    started_at TIMESTAMP,
    completed_at TIMESTAMP,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_work_orders_property ON work_orders(property_id);
CREATE INDEX idx_work_orders_status ON work_orders(status);
CREATE INDEX idx_work_orders_priority ON work_orders(priority);

-- ============================================
-- 12. PURCHASING
-- ============================================

CREATE TABLE vendors (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    contact_name VARCHAR(255),
    email VARCHAR(255),
    phone VARCHAR(50),
    address VARCHAR(500),
    city VARCHAR(100),
    state VARCHAR(50),
    zip VARCHAR(20),
    payment_terms VARCHAR(100),
    status VARCHAR(50) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE purchase_orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    property_id UUID REFERENCES properties(id),
    po_number VARCHAR(50) UNIQUE NOT NULL,
    vendor_id UUID REFERENCES vendors(id),
    order_date DATE NOT NULL,
    expected_delivery DATE,
    subtotal DECIMAL(12,2) DEFAULT 0,
    tax DECIMAL(10,2) DEFAULT 0,
    shipping DECIMAL(10,2) DEFAULT 0,
    total DECIMAL(12,2) DEFAULT 0,
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'ordered', 'received', 'cancelled')),
    notes TEXT,
    created_by UUID REFERENCES users(id),
    approved_by UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE po_line_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    po_id UUID REFERENCES purchase_orders(id) ON DELETE CASCADE,
    inventory_item_id UUID REFERENCES inventory_items(id),
    description VARCHAR(255) NOT NULL,
    quantity DECIMAL(10,2) NOT NULL,
    unit_price DECIMAL(10,2) NOT NULL,
    total_price DECIMAL(10,2) NOT NULL,
    received_quantity DECIMAL(10,2) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_vendors_status ON vendors(status);
CREATE INDEX idx_purchase_orders_property ON purchase_orders(property_id);
CREATE INDEX idx_purchase_orders_vendor ON purchase_orders(vendor_id);
CREATE INDEX idx_po_line_items_po ON po_line_items(po_id);

-- ============================================
-- 13. HR & EMPLOYEES
-- ============================================

CREATE TABLE employees (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    property_id UUID REFERENCES properties(id),
    user_id UUID REFERENCES users(id),
    employee_number VARCHAR(50) UNIQUE,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(50),
    department VARCHAR(100),
    position VARCHAR(100),
    hire_date DATE,
    termination_date DATE,
    salary DECIMAL(10,2),
    status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'on-leave', 'terminated')),
    emergency_contact JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_employees_property ON employees(property_id);
CREATE INDEX idx_employees_status ON employees(status);
CREATE INDEX idx_employees_department ON employees(department);

-- ============================================
-- 14. FINANCE & ACCOUNTING
-- ============================================

CREATE TABLE gl_accounts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    account_code VARCHAR(50) UNIQUE NOT NULL,
    account_name VARCHAR(255) NOT NULL,
    account_type VARCHAR(50) CHECK (account_type IN ('asset', 'liability', 'equity', 'revenue', 'expense')),
    parent_account_id UUID REFERENCES gl_accounts(id),
    balance DECIMAL(15,2) DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE gl_transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    property_id UUID REFERENCES properties(id),
    transaction_date DATE NOT NULL,
    account_id UUID REFERENCES gl_accounts(id),
    debit DECIMAL(12,2) DEFAULT 0,
    credit DECIMAL(12,2) DEFAULT 0,
    description VARCHAR(500),
    reference_number VARCHAR(100),
    posted_by UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_gl_transactions_property ON gl_transactions(property_id);
CREATE INDEX idx_gl_transactions_date ON gl_transactions(transaction_date);
CREATE INDEX idx_gl_transactions_account ON gl_transactions(account_id);

-- ============================================
-- INITIAL DATA INSERTS
-- ============================================

-- Insert default property
INSERT INTO properties (name, total_rooms, address, city, state, country) 
VALUES ('Grand Hotel & Resort', 120, '123 Main Street', 'San Francisco', 'CA', 'USA');

-- Insert GL Accounts
INSERT INTO gl_accounts (account_code, account_name, account_type) VALUES
('1000', 'Cash', 'asset'),
('1200', 'Accounts Receivable', 'asset'),
('1500', 'Inventory', 'asset'),
('2000', 'Accounts Payable', 'liability'),
('3000', 'Equity', 'equity'),
('4000', 'Room Revenue', 'revenue'),
('4100', 'F&B Revenue', 'revenue'),
('5000', 'Cost of Sales', 'expense'),
('6000', 'Salaries & Wages', 'expense'),
('6100', 'Utilities', 'expense'),
('6200', 'Maintenance', 'expense'),
('7000', 'Marketing', 'expense');

-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

-- Update folio balance trigger
CREATE OR REPLACE FUNCTION update_folio_balance()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE folios SET 
        balance = total_charges - total_payments,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = NEW.folio_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_folio_on_charge
AFTER INSERT OR UPDATE ON folio_charges
FOR EACH ROW EXECUTE FUNCTION update_folio_balance();

CREATE TRIGGER trigger_update_folio_on_payment
AFTER INSERT OR UPDATE ON folio_payments
FOR EACH ROW EXECUTE FUNCTION update_folio_balance();

-- Update timestamp trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at trigger to all tables
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_properties_updated_at BEFORE UPDATE ON properties FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_rooms_updated_at BEFORE UPDATE ON rooms FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_guests_updated_at BEFORE UPDATE ON guests FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_reservations_updated_at BEFORE UPDATE ON reservations FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_folios_updated_at BEFORE UPDATE ON folios FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- VIEWS FOR REPORTING
-- ============================================

-- Daily Occupancy View
CREATE VIEW v_daily_occupancy AS
SELECT 
    DATE(check_in_date) as date,
    COUNT(*) as occupied_rooms,
    (SELECT total_rooms FROM properties LIMIT 1) as total_rooms,
    ROUND((COUNT(*) * 100.0 / (SELECT total_rooms FROM properties LIMIT 1)), 2) as occupancy_percentage
FROM reservations
WHERE status = 'checked-in'
GROUP BY DATE(check_in_date);

-- Revenue Summary View
CREATE VIEW v_revenue_summary AS
SELECT 
    DATE(fc.charge_date) as date,
    SUM(CASE WHEN fc.category = 'room' THEN fc.amount ELSE 0 END) as room_revenue,
    SUM(CASE WHEN fc.category = 'fb' THEN fc.amount ELSE 0 END) as fb_revenue,
    SUM(fc.amount) as total_revenue
FROM folio_charges fc
GROUP BY DATE(fc.charge_date);

-- ============================================
-- GRANT PERMISSIONS
-- ============================================

-- Grant all permissions to app user (create this user separately)
-- GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO hospitality_app;
-- GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO hospitality_app;
-- GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO hospitality_app;

-- ============================================
-- COMPLETE!
-- ============================================

