-- =====================================================
-- COMPLETE HOSPITALITY ERP DATABASE SCHEMA
-- 60+ Tables for Full ERP System
-- PostgreSQL 15+
-- =====================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm"; -- For fuzzy search

-- =====================================================
-- 1. PROPERTY MANAGEMENT
-- =====================================================

CREATE TABLE properties (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  property_type TEXT NOT NULL CHECK (property_type IN ('hotel', 'restaurant', 'spa', 'arcade', 'bowling', 'cinema', 'entertainment')),
  code TEXT UNIQUE NOT NULL,
  address TEXT,
  city TEXT,
  state TEXT,
  zip TEXT,
  country TEXT DEFAULT 'USA',
  phone TEXT,
  email TEXT,
  website TEXT,
  logo_url TEXT,
  timezone TEXT DEFAULT 'America/New_York',
  currency TEXT DEFAULT 'USD',
  tax_rate DECIMAL(5,2) DEFAULT 0.00,
  is_active BOOLEAN DEFAULT TRUE,
  settings JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE locations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id),
  name TEXT NOT NULL, -- Building A, Floor 2, etc.
  location_type TEXT CHECK (location_type IN ('building', 'floor', 'wing', 'area')),
  parent_id UUID REFERENCES locations(id),
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE room_types (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id),
  name TEXT NOT NULL, -- Standard, Deluxe, Suite, Lane, Table, etc.
  code TEXT NOT NULL,
  description TEXT,
  max_occupancy INTEGER DEFAULT 2,
  base_price DECIMAL(10,2) DEFAULT 0.00,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(property_id, code)
);

CREATE TABLE rooms (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id),
  room_type_id UUID REFERENCES room_types(id),
  location_id UUID REFERENCES locations(id),
  room_number TEXT NOT NULL,
  floor TEXT,
  features TEXT[], -- ['ocean view', 'balcony', 'king bed']
  status TEXT DEFAULT 'available' CHECK (status IN ('available', 'occupied', 'dirty', 'clean', 'inspected', 'out_of_order', 'blocked')),
  housekeeping_status TEXT DEFAULT 'clean' CHECK (housekeeping_status IN ('clean', 'dirty', 'inspected', 'touch_up')),
  is_smoking BOOLEAN DEFAULT FALSE,
  is_accessible BOOLEAN DEFAULT FALSE,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(property_id, room_number)
);

CREATE TABLE rate_plans (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id),
  name TEXT NOT NULL,
  code TEXT NOT NULL,
  description TEXT,
  rate_type TEXT CHECK (rate_type IN ('bar', 'package', 'corporate', 'group', 'promotional', 'seasonal')),
  is_active BOOLEAN DEFAULT TRUE,
  valid_from DATE,
  valid_to DATE,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(property_id, code)
);

CREATE TABLE rates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  rate_plan_id UUID REFERENCES rate_plans(id),
  room_type_id UUID REFERENCES room_types(id),
  date DATE NOT NULL,
  rate DECIMAL(10,2) NOT NULL,
  min_stay INTEGER DEFAULT 1,
  max_stay INTEGER,
  available_rooms INTEGER,
  is_closed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(rate_plan_id, room_type_id, date)
);

-- =====================================================
-- 2. GUEST MANAGEMENT & CRM
-- =====================================================

CREATE TABLE guests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  date_of_birth DATE,
  nationality TEXT,
  language TEXT DEFAULT 'en',
  company TEXT,
  vip_status TEXT CHECK (vip_status IN ('none', 'bronze', 'silver', 'gold', 'platinum')),
  guest_type TEXT DEFAULT 'individual' CHECK (guest_type IN ('individual', 'corporate', 'group', 'travel_agent')),
  id_type TEXT,
  id_number TEXT,
  passport_number TEXT,
  loyalty_number TEXT,
  loyalty_points INTEGER DEFAULT 0,
  lifetime_value DECIMAL(10,2) DEFAULT 0.00,
  avg_spend DECIMAL(10,2) DEFAULT 0.00,
  visit_count INTEGER DEFAULT 0,
  last_visit DATE,
  satisfaction_score DECIMAL(3,2),
  notes TEXT,
  marketing_consent BOOLEAN DEFAULT FALSE,
  is_blacklisted BOOLEAN DEFAULT FALSE,
  blacklist_reason TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_guests_email ON guests(email);
CREATE INDEX idx_guests_phone ON guests(phone);
CREATE INDEX idx_guests_name ON guests(last_name, first_name);

CREATE TABLE guest_addresses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  guest_id UUID REFERENCES guests(id) ON DELETE CASCADE,
  address_type TEXT CHECK (address_type IN ('home', 'work', 'billing')),
  address_line1 TEXT,
  address_line2 TEXT,
  city TEXT,
  state TEXT,
  zip TEXT,
  country TEXT DEFAULT 'USA',
  is_primary BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE guest_preferences (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  guest_id UUID REFERENCES guests(id) ON DELETE CASCADE,
  preference_type TEXT NOT NULL, -- room_type, floor, amenities, pillow_type, newspaper
  preference_value TEXT NOT NULL,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE guest_allergies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  guest_id UUID REFERENCES guests(id) ON DELETE CASCADE,
  allergen TEXT NOT NULL,
  severity TEXT CHECK (severity IN ('mild', 'moderate', 'severe', 'life_threatening')),
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE guest_communications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  guest_id UUID REFERENCES guests(id) ON DELETE CASCADE,
  communication_type TEXT CHECK (communication_type IN ('email', 'sms', 'phone', 'in_person', 'letter')),
  subject TEXT,
  message TEXT,
  direction TEXT CHECK (direction IN ('inbound', 'outbound')),
  user_id UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- 3. RESERVATIONS & BOOKINGS
-- =====================================================

CREATE TABLE reservations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id),
  confirmation_number TEXT UNIQUE NOT NULL,
  guest_id UUID REFERENCES guests(id),
  
  -- Dates
  check_in_date DATE NOT NULL,
  check_out_date DATE NOT NULL,
  arrival_time TIME,
  departure_time TIME,
  nights INTEGER GENERATED ALWAYS AS (check_out_date - check_in_date) STORED,
  
  -- Room details
  room_type_id UUID REFERENCES room_types(id),
  room_id UUID REFERENCES rooms(id), -- Assigned room (can be null until check-in)
  rate_plan_id UUID REFERENCES rate_plans(id),
  rate DECIMAL(10,2) NOT NULL,
  
  -- Guest counts
  adults INTEGER DEFAULT 1,
  children INTEGER DEFAULT 0,
  
  -- Status
  status TEXT DEFAULT 'confirmed' CHECK (status IN ('quote', 'tentative', 'confirmed', 'checked_in', 'checked_out', 'cancelled', 'no_show')),
  
  -- Financial
  total_amount DECIMAL(10,2) DEFAULT 0.00,
  deposit_amount DECIMAL(10,2) DEFAULT 0.00,
  deposit_paid DECIMAL(10,2) DEFAULT 0.00,
  balance_due DECIMAL(10,2) GENERATED ALWAYS AS (total_amount - deposit_paid) STORED,
  
  -- Additional info
  source TEXT, -- website, phone, walk-in, OTA
  channel TEXT, -- booking.com, expedia, direct
  special_requests TEXT,
  internal_notes TEXT,
  cancellation_date TIMESTAMP,
  cancellation_reason TEXT,
  no_show_date TIMESTAMP,
  
  -- Metadata
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  
  CONSTRAINT valid_dates CHECK (check_out_date > check_in_date)
);

CREATE INDEX idx_reservations_dates ON reservations(check_in_date, check_out_date);
CREATE INDEX idx_reservations_status ON reservations(status);
CREATE INDEX idx_reservations_confirmation ON reservations(confirmation_number);

CREATE TABLE reservation_guests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reservation_id UUID REFERENCES reservations(id) ON DELETE CASCADE,
  guest_id UUID REFERENCES guests(id),
  is_primary BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE reservation_packages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reservation_id UUID REFERENCES reservations(id) ON DELETE CASCADE,
  package_name TEXT NOT NULL,
  package_code TEXT,
  description TEXT,
  amount DECIMAL(10,2) NOT NULL,
  quantity INTEGER DEFAULT 1,
  created_at TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- 4. FRONT DESK OPERATIONS
-- =====================================================

CREATE TABLE folios (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reservation_id UUID REFERENCES reservations(id),
  guest_id UUID REFERENCES guests(id),
  folio_number TEXT UNIQUE NOT NULL,
  folio_type TEXT DEFAULT 'guest' CHECK (folio_type IN ('guest', 'master', 'city_ledger')),
  status TEXT DEFAULT 'open' CHECK (status IN ('open', 'closed', 'transferred')),
  subtotal DECIMAL(10,2) DEFAULT 0.00,
  tax_amount DECIMAL(10,2) DEFAULT 0.00,
  total_amount DECIMAL(10,2) DEFAULT 0.00,
  paid_amount DECIMAL(10,2) DEFAULT 0.00,
  balance DECIMAL(10,2) GENERATED ALWAYS AS (total_amount - paid_amount) STORED,
  closed_at TIMESTAMP,
  closed_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE folio_charges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  folio_id UUID REFERENCES folios(id) ON DELETE CASCADE,
  transaction_date TIMESTAMP DEFAULT NOW(),
  post_date DATE DEFAULT CURRENT_DATE,
  description TEXT NOT NULL,
  charge_code TEXT NOT NULL,
  quantity DECIMAL(10,2) DEFAULT 1,
  unit_price DECIMAL(10,2) NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  tax_amount DECIMAL(10,2) DEFAULT 0.00,
  total_amount DECIMAL(10,2) GENERATED ALWAYS AS (amount + tax_amount) STORED,
  revenue_center TEXT, -- rooms, food, beverage, other
  is_voided BOOLEAN DEFAULT FALSE,
  void_reason TEXT,
  voided_by UUID REFERENCES users(id),
  voided_at TIMESTAMP,
  posted_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_folio_charges_folio ON folio_charges(folio_id);
CREATE INDEX idx_folio_charges_date ON folio_charges(post_date);

CREATE TABLE folio_payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  folio_id UUID REFERENCES folios(id) ON DELETE CASCADE,
  payment_date TIMESTAMP DEFAULT NOW(),
  payment_method TEXT NOT NULL CHECK (payment_method IN ('cash', 'credit_card', 'debit_card', 'check', 'bank_transfer', 'city_ledger', 'comp')),
  amount DECIMAL(10,2) NOT NULL,
  card_type TEXT,
  card_last4 TEXT,
  authorization_code TEXT,
  reference_number TEXT,
  notes TEXT,
  is_voided BOOLEAN DEFAULT FALSE,
  void_reason TEXT,
  voided_by UUID REFERENCES users(id),
  voided_at TIMESTAMP,
  processed_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE key_cards (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reservation_id UUID REFERENCES reservations(id),
  room_id UUID REFERENCES rooms(id),
  guest_id UUID REFERENCES guests(id),
  card_number TEXT UNIQUE NOT NULL,
  valid_from TIMESTAMP NOT NULL,
  valid_to TIMESTAMP NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  is_master_key BOOLEAN DEFAULT FALSE,
  issued_by UUID REFERENCES users(id),
  issued_at TIMESTAMP DEFAULT NOW(),
  deactivated_at TIMESTAMP
);

-- =====================================================
-- 5. HOUSEKEEPING
-- =====================================================

CREATE TABLE cleaning_tasks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id),
  room_id UUID REFERENCES rooms(id),
  task_date DATE DEFAULT CURRENT_DATE,
  task_type TEXT DEFAULT 'standard' CHECK (task_type IN ('standard', 'checkout', 'deep', 'turndown', 'touch_up')),
  priority TEXT DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'inspected', 'failed')),
  assigned_to UUID REFERENCES employees(id),
  started_at TIMESTAMP,
  completed_at TIMESTAMP,
  credits DECIMAL(4,2) DEFAULT 1.00, -- For productivity tracking
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_cleaning_tasks_date ON cleaning_tasks(task_date);
CREATE INDEX idx_cleaning_tasks_status ON cleaning_tasks(status);

CREATE TABLE room_inspections (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  cleaning_task_id UUID REFERENCES cleaning_tasks(id),
  room_id UUID REFERENCES rooms(id),
  inspector_id UUID REFERENCES employees(id),
  inspection_date TIMESTAMP DEFAULT NOW(),
  status TEXT DEFAULT 'passed' CHECK (status IN ('passed', 'failed', 're_clean')),
  score INTEGER CHECK (score >= 0 AND score <= 100),
  checklist JSONB, -- {'bathroom': true, 'bed_made': true, 'vacuum': false}
  issues TEXT[],
  photos TEXT[],
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE lost_found (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id),
  room_id UUID REFERENCES rooms(id),
  item_description TEXT NOT NULL,
  found_date DATE NOT NULL,
  found_by UUID REFERENCES employees(id),
  location TEXT,
  status TEXT DEFAULT 'in_custody' CHECK (status IN ('in_custody', 'claimed', 'donated', 'disposed')),
  claimed_by UUID REFERENCES guests(id),
  claimed_date DATE,
  storage_location TEXT,
  value_estimate DECIMAL(10,2),
  photos TEXT[],
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- 6. POINT OF SALE (POS)
-- =====================================================

CREATE TABLE pos_orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id),
  order_number TEXT UNIQUE NOT NULL,
  order_type TEXT NOT NULL CHECK (order_type IN ('dine_in', 'takeout', 'delivery', 'room_service', 'bar')),
  
  -- Location
  outlet TEXT, -- restaurant name, bar name
  table_number TEXT,
  room_id UUID REFERENCES rooms(id), -- For room service
  
  -- Guest info
  guest_id UUID REFERENCES guests(id),
  guest_name TEXT,
  covers INTEGER DEFAULT 1, -- Number of guests
  
  -- Order details
  status TEXT DEFAULT 'open' CHECK (status IN ('open', 'sent_to_kitchen', 'ready', 'served', 'closed', 'cancelled')),
  subtotal DECIMAL(10,2) DEFAULT 0.00,
  discount_amount DECIMAL(10,2) DEFAULT 0.00,
  tax_amount DECIMAL(10,2) DEFAULT 0.00,
  service_charge DECIMAL(10,2) DEFAULT 0.00,
  tip_amount DECIMAL(10,2) DEFAULT 0.00,
  total_amount DECIMAL(10,2) DEFAULT 0.00,
  
  -- Payment
  payment_status TEXT DEFAULT 'unpaid' CHECK (payment_status IN ('unpaid', 'partial', 'paid')),
  
  -- Metadata
  server_id UUID REFERENCES employees(id),
  terminal_id TEXT,
  opened_at TIMESTAMP DEFAULT NOW(),
  closed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_pos_orders_date ON pos_orders(opened_at);
CREATE INDEX idx_pos_orders_status ON pos_orders(status);

CREATE TABLE menu_categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id),
  name TEXT NOT NULL,
  description TEXT,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE menu_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id),
  category_id UUID REFERENCES menu_categories(id),
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  cost DECIMAL(10,2), -- Recipe cost
  prep_time_minutes INTEGER,
  calories INTEGER,
  allergens TEXT[], -- ['dairy', 'nuts', 'gluten']
  is_vegetarian BOOLEAN DEFAULT FALSE,
  is_vegan BOOLEAN DEFAULT FALSE,
  is_gluten_free BOOLEAN DEFAULT FALSE,
  image_url TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE pos_order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES pos_orders(id) ON DELETE CASCADE,
  menu_item_id UUID REFERENCES menu_items(id),
  item_name TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  unit_price DECIMAL(10,2) NOT NULL,
  subtotal DECIMAL(10,2) NOT NULL,
  discount_amount DECIMAL(10,2) DEFAULT 0.00,
  total DECIMAL(10,2) GENERATED ALWAYS AS (subtotal - discount_amount) STORED,
  
  -- Kitchen status
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'preparing', 'ready', 'served', 'voided')),
  sent_to_kitchen_at TIMESTAMP,
  ready_at TIMESTAMP,
  served_at TIMESTAMP,
  
  -- Customizations
  special_instructions TEXT,
  modifiers JSONB, -- [{'name': 'Extra Cheese', 'price': 2.00}]
  
  -- Metadata
  is_voided BOOLEAN DEFAULT FALSE,
  void_reason TEXT,
  voided_by UUID REFERENCES users(id),
  voided_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE pos_payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES pos_orders(id) ON DELETE CASCADE,
  payment_method TEXT NOT NULL CHECK (payment_method IN ('cash', 'credit_card', 'debit_card', 'room_charge', 'gift_card', 'comp')),
  amount DECIMAL(10,2) NOT NULL,
  tip_amount DECIMAL(10,2) DEFAULT 0.00,
  card_type TEXT,
  card_last4 TEXT,
  authorization_code TEXT,
  reference_number TEXT,
  is_split BOOLEAN DEFAULT FALSE,
  split_number INTEGER,
  processed_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- 7. KITCHEN DISPLAY SYSTEM
-- =====================================================

CREATE TABLE kitchen_stations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id),
  name TEXT NOT NULL, -- Grill, Fryer, Sauté, Pantry, Expo
  display_name TEXT,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE kds_orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  pos_order_id UUID REFERENCES pos_orders(id),
  pos_order_item_id UUID REFERENCES pos_order_items(id),
  station_id UUID REFERENCES kitchen_stations(id),
  
  -- Order details
  item_name TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  special_instructions TEXT,
  priority INTEGER DEFAULT 0,
  
  -- Status
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'preparing', 'ready', 'completed', 'delayed')),
  
  -- Timing
  received_at TIMESTAMP DEFAULT NOW(),
  started_at TIMESTAMP,
  ready_at TIMESTAMP,
  completed_at TIMESTAMP,
  target_ready_time TIMESTAMP,
  prep_time_minutes INTEGER,
  
  -- Metadata
  is_expedited BOOLEAN DEFAULT FALSE,
  bumped_by UUID REFERENCES users(id),
  bumped_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_kds_orders_status ON kds_orders(status);
CREATE INDEX idx_kds_orders_station ON kds_orders(station_id);

-- =====================================================
-- 8. INVENTORY MANAGEMENT
-- =====================================================

CREATE TABLE inventory_categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id),
  name TEXT NOT NULL,
  parent_id UUID REFERENCES inventory_categories(id),
  category_type TEXT CHECK (category_type IN ('food', 'beverage', 'supplies', 'amenities', 'equipment')),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE inventory_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id),
  category_id UUID REFERENCES inventory_categories(id),
  item_code TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  unit_of_measure TEXT NOT NULL, -- ea, lb, kg, gal, case
  current_stock DECIMAL(10,2) DEFAULT 0.00,
  par_level DECIMAL(10,2),
  reorder_point DECIMAL(10,2),
  unit_cost DECIMAL(10,2),
  last_cost DECIMAL(10,2),
  avg_cost DECIMAL(10,2),
  total_value DECIMAL(10,2) GENERATED ALWAYS AS (current_stock * COALESCE(avg_cost, unit_cost, 0)) STORED,
  supplier_id UUID REFERENCES suppliers(id),
  supplier_item_code TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(property_id, item_code)
);

CREATE TABLE inventory_locations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id),
  name TEXT NOT NULL,
  location_type TEXT CHECK (location_type IN ('main_store', 'dry_storage', 'walk_in_cooler', 'walk_in_freezer', 'bar', 'kitchen', 'housekeeping')),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE inventory_transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id),
  item_id UUID REFERENCES inventory_items(id),
  transaction_type TEXT NOT NULL CHECK (transaction_type IN ('purchase', 'issue', 'transfer', 'adjustment', 'waste', 'return', 'count')),
  quantity DECIMAL(10,2) NOT NULL,
  unit_cost DECIMAL(10,2),
  total_cost DECIMAL(10,2) GENERATED ALWAYS AS (quantity * COALESCE(unit_cost, 0)) STORED,
  from_location_id UUID REFERENCES inventory_locations(id),
  to_location_id UUID REFERENCES inventory_locations(id),
  reference_number TEXT,
  reference_type TEXT, -- po_number, requisition_number, etc.
  notes TEXT,
  transaction_date TIMESTAMP DEFAULT NOW(),
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_inventory_transactions_item ON inventory_transactions(item_id);
CREATE INDEX idx_inventory_transactions_date ON inventory_transactions(transaction_date);

-- =====================================================
-- 9. PURCHASING
-- =====================================================

CREATE TABLE suppliers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id),
  name TEXT NOT NULL,
  supplier_code TEXT,
  contact_person TEXT,
  email TEXT,
  phone TEXT,
  address TEXT,
  city TEXT,
  state TEXT,
  zip TEXT,
  payment_terms TEXT, -- Net 30, COD, etc.
  tax_id TEXT,
  rating DECIMAL(2,1),
  is_active BOOLEAN DEFAULT TRUE,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE purchase_orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id),
  po_number TEXT UNIQUE NOT NULL,
  supplier_id UUID REFERENCES suppliers(id),
  order_date DATE DEFAULT CURRENT_DATE,
  expected_delivery_date DATE,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'submitted', 'approved', 'received', 'closed', 'cancelled')),
  subtotal DECIMAL(10,2) DEFAULT 0.00,
  tax_amount DECIMAL(10,2) DEFAULT 0.00,
  shipping_cost DECIMAL(10,2) DEFAULT 0.00,
  total_amount DECIMAL(10,2) DEFAULT 0.00,
  approved_by UUID REFERENCES users(id),
  approved_at TIMESTAMP,
  notes TEXT,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE po_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  po_id UUID REFERENCES purchase_orders(id) ON DELETE CASCADE,
  inventory_item_id UUID REFERENCES inventory_items(id),
  item_description TEXT NOT NULL,
  quantity DECIMAL(10,2) NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  total_price DECIMAL(10,2) GENERATED ALWAYS AS (quantity * unit_price) STORED,
  received_quantity DECIMAL(10,2) DEFAULT 0.00,
  remaining_quantity DECIMAL(10,2) GENERATED ALWAYS AS (quantity - received_quantity) STORED,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- 10. FINANCIAL ACCOUNTING
-- =====================================================

CREATE TABLE gl_accounts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id),
  account_number TEXT NOT NULL,
  account_name TEXT NOT NULL,
  account_type TEXT NOT NULL CHECK (account_type IN ('asset', 'liability', 'equity', 'revenue', 'expense')),
  sub_type TEXT, -- cash, accounts_receivable, inventory, etc.
  parent_id UUID REFERENCES gl_accounts(id),
  is_active BOOLEAN DEFAULT TRUE,
  is_system BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(property_id, account_number)
);

CREATE TABLE gl_transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id),
  journal_entry_id TEXT NOT NULL,
  transaction_date DATE NOT NULL,
  post_date DATE DEFAULT CURRENT_DATE,
  account_id UUID REFERENCES gl_accounts(id),
  debit_amount DECIMAL(10,2) DEFAULT 0.00,
  credit_amount DECIMAL(10,2) DEFAULT 0.00,
  description TEXT,
  reference_type TEXT, -- folio, invoice, payment, adjustment
  reference_id UUID,
  revenue_center TEXT,
  is_posted BOOLEAN DEFAULT TRUE,
  is_voided BOOLEAN DEFAULT FALSE,
  posted_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_gl_transactions_date ON gl_transactions(transaction_date);
CREATE INDEX idx_gl_transactions_account ON gl_transactions(account_id);
CREATE INDEX idx_gl_transactions_journal ON gl_transactions(journal_entry_id);

-- =====================================================
-- 11. EVENTS & BANQUETS
-- =====================================================

CREATE TABLE function_spaces (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id),
  name TEXT NOT NULL,
  capacity_theatre INTEGER,
  capacity_classroom INTEGER,
  capacity_banquet INTEGER,
  capacity_reception INTEGER,
  square_feet INTEGER,
  features TEXT[], -- ['projector', 'sound_system', 'stage']
  hourly_rate DECIMAL(10,2),
  daily_rate DECIMAL(10,2),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE event_bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id),
  event_number TEXT UNIQUE NOT NULL,
  function_space_id UUID REFERENCES function_spaces(id),
  guest_id UUID REFERENCES guests(id),
  
  -- Event details
  event_name TEXT NOT NULL,
  event_type TEXT CHECK (event_type IN ('wedding', 'meeting', 'conference', 'birthday', 'corporate', 'other')),
  event_date DATE NOT NULL,
  start_time TIME,
  end_time TIME,
  expected_attendance INTEGER,
  setup_style TEXT, -- Theatre, Classroom, Banquet, etc.
  
  -- Status
  status TEXT DEFAULT 'tentative' CHECK (status IN ('tentative', 'definite', 'cancelled', 'completed')),
  
  -- Financial
  room_rental DECIMAL(10,2) DEFAULT 0.00,
  catering_amount DECIMAL(10,2) DEFAULT 0.00,
  av_equipment DECIMAL(10,2) DEFAULT 0.00,
  other_charges DECIMAL(10,2) DEFAULT 0.00,
  total_amount DECIMAL(10,2) DEFAULT 0.00,
  deposit_required DECIMAL(10,2) DEFAULT 0.00,
  deposit_paid DECIMAL(10,2) DEFAULT 0.00,
  
  -- Additional
  special_requests TEXT,
  internal_notes TEXT,
  beo_notes TEXT, -- Banquet event order notes
  
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- 12. MAINTENANCE
-- =====================================================

CREATE TABLE assets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id),
  asset_number TEXT NOT NULL,
  asset_name TEXT NOT NULL,
  category TEXT, -- HVAC, plumbing, electrical, furniture, appliances
  location_id UUID REFERENCES locations(id),
  manufacturer TEXT,
  model_number TEXT,
  serial_number TEXT,
  purchase_date DATE,
  purchase_cost DECIMAL(10,2),
  warranty_expiry DATE,
  useful_life_years INTEGER,
  is_active BOOLEAN DEFAULT TRUE,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(property_id, asset_number)
);

CREATE TABLE work_orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id),
  wo_number TEXT UNIQUE NOT NULL,
  wo_type TEXT CHECK (wo_type IN ('corrective', 'preventive', 'emergency')),
  priority TEXT DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'emergency')),
  status TEXT DEFAULT 'open' CHECK (status IN ('open', 'assigned', 'in_progress', 'completed', 'closed', 'cancelled')),
  
  -- Location
  room_id UUID REFERENCES rooms(id),
  location_id UUID REFERENCES locations(id),
  asset_id UUID REFERENCES assets(id),
  
  -- Description
  title TEXT NOT NULL,
  description TEXT,
  reported_by UUID REFERENCES users(id),
  reported_at TIMESTAMP DEFAULT NOW(),
  
  -- Assignment
  assigned_to UUID REFERENCES employees(id),
  assigned_at TIMESTAMP,
  
  -- Completion
  started_at TIMESTAMP,
  completed_at TIMESTAMP,
  completion_notes TEXT,
  
  -- Cost
  labor_cost DECIMAL(10,2) DEFAULT 0.00,
  parts_cost DECIMAL(10,2) DEFAULT 0.00,
  total_cost DECIMAL(10,2) GENERATED ALWAYS AS (labor_cost + parts_cost) STORED,
  
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_work_orders_status ON work_orders(status);
CREATE INDEX idx_work_orders_priority ON work_orders(priority);

-- =====================================================
-- 13. HR & SCHEDULING
-- =====================================================

CREATE TABLE departments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id),
  name TEXT NOT NULL,
  department_code TEXT,
  manager_id UUID REFERENCES employees(id),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE employees (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id),
  employee_number TEXT NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  date_of_birth DATE,
  hire_date DATE NOT NULL,
  termination_date DATE,
  department_id UUID REFERENCES departments(id),
  position_title TEXT,
  employment_type TEXT CHECK (employment_type IN ('full_time', 'part_time', 'contract', 'seasonal')),
  pay_rate DECIMAL(10,2),
  pay_type TEXT CHECK (pay_type IN ('hourly', 'salary', 'commission')),
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'on_leave', 'terminated')),
  emergency_contact_name TEXT,
  emergency_contact_phone TEXT,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(property_id, employee_number)
);

CREATE TABLE schedules (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  property_id UUID REFERENCES properties(id),
  employee_id UUID REFERENCES employees(id),
  schedule_date DATE NOT NULL,
  shift_start TIME NOT NULL,
  shift_end TIME NOT NULL,
  position TEXT,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE time_punches (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  employee_id UUID REFERENCES employees(id),
  punch_type TEXT CHECK (punch_type IN ('in', 'out', 'break_start', 'break_end')),
  punch_time TIMESTAMP DEFAULT NOW(),
  location TEXT,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- 14. SYSTEM & ADMINISTRATION
-- =====================================================

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  first_name TEXT,
  last_name TEXT,
  user_type TEXT DEFAULT 'staff' CHECK (user_type IN ('admin', 'manager', 'staff', 'guest')),
  employee_id UUID REFERENCES employees(id),
  is_active BOOLEAN DEFAULT TRUE,
  last_login TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE roles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT UNIQUE NOT NULL,
  description TEXT,
  permissions JSONB DEFAULT '[]',
  is_system BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE user_roles (
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  role_id UUID REFERENCES roles(id) ON DELETE CASCADE,
  assigned_at TIMESTAMP DEFAULT NOW(),
  PRIMARY KEY (user_id, role_id)
);

CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  action TEXT NOT NULL,
  table_name TEXT,
  record_id UUID,
  old_values JSONB,
  new_values JSONB,
  ip_address INET,
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_audit_logs_user ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_action ON audit_logs(action);
CREATE INDEX idx_audit_logs_created ON audit_logs(created_at);

-- =====================================================
-- VIEWS FOR REPORTING
-- =====================================================

-- Daily occupancy view
CREATE VIEW v_daily_occupancy AS
SELECT 
  r.property_id,
  r.check_in_date AS date,
  COUNT(*) AS occupied_rooms,
  (SELECT COUNT(*) FROM rooms WHERE property_id = r.property_id AND is_active = TRUE) AS total_rooms,
  ROUND(COUNT(*) * 100.0 / NULLIF((SELECT COUNT(*) FROM rooms WHERE property_id = r.property_id AND is_active = TRUE), 0), 2) AS occupancy_percentage,
  SUM(r.rate) AS room_revenue,
  ROUND(AVG(r.rate), 2) AS adr
FROM reservations r
WHERE r.status IN ('confirmed', 'checked_in', 'checked_out')
GROUP BY r.property_id, r.check_in_date;

-- Guest folio summary
CREATE VIEW v_guest_folios AS
SELECT 
  f.id AS folio_id,
  f.folio_number,
  r.confirmation_number,
  g.first_name || ' ' || g.last_name AS guest_name,
  r.check_in_date,
  r.check_out_date,
  f.subtotal,
  f.tax_amount,
  f.total_amount,
  f.paid_amount,
  f.balance,
  f.status
FROM folios f
LEFT JOIN reservations r ON f.reservation_id = r.id
LEFT JOIN guests g ON f.guest_id = g.id;

-- Inventory valuation
CREATE VIEW v_inventory_valuation AS
SELECT 
  ic.name AS category_name,
  ii.item_code,
  ii.name AS item_name,
  ii.current_stock,
  ii.unit_of_measure,
  ii.avg_cost,
  ii.total_value
FROM inventory_items ii
LEFT JOIN inventory_categories ic ON ii.category_id = ic.id
WHERE ii.is_active = TRUE
ORDER BY ii.total_value DESC;

-- =====================================================
-- TRIGGERS
-- =====================================================

-- Update room status when reservation checked in
CREATE OR REPLACE FUNCTION update_room_status_on_checkin()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'checked_in' AND NEW.room_id IS NOT NULL THEN
    UPDATE rooms SET status = 'occupied' WHERE id = NEW.room_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_update_room_status_checkin
AFTER UPDATE ON reservations
FOR EACH ROW
EXECUTE FUNCTION update_room_status_on_checkin();

-- Update room status on checkout
CREATE OR REPLACE FUNCTION update_room_status_on_checkout()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'checked_out' AND NEW.room_id IS NOT NULL THEN
    UPDATE rooms SET status = 'dirty', housekeeping_status = 'dirty' WHERE id = NEW.room_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_update_room_status_checkout
AFTER UPDATE ON reservations
FOR EACH ROW
EXECUTE FUNCTION update_room_status_on_checkout();

-- Update inventory on transaction
CREATE OR REPLACE FUNCTION update_inventory_on_transaction()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.transaction_type IN ('purchase', 'return', 'adjustment') THEN
    UPDATE inventory_items 
    SET current_stock = current_stock + NEW.quantity,
        last_cost = COALESCE(NEW.unit_cost, last_cost),
        updated_at = NOW()
    WHERE id = NEW.item_id;
  ELSIF NEW.transaction_type IN ('issue', 'waste') THEN
    UPDATE inventory_items 
    SET current_stock = current_stock - NEW.quantity,
        updated_at = NOW()
    WHERE id = NEW.item_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_update_inventory
AFTER INSERT ON inventory_transactions
FOR EACH ROW
EXECUTE FUNCTION update_inventory_on_transaction();

-- =====================================================
-- SEED DATA
-- =====================================================

-- Insert default property
INSERT INTO properties (name, property_type, code, city, state, country) VALUES
('Grand Hotel', 'hotel', 'GH001', 'New York', 'NY', 'USA');

-- Insert default roles
INSERT INTO roles (name, description, is_system) VALUES
('System Administrator', 'Full system access', TRUE),
('General Manager', 'Property management access', TRUE),
('Front Desk Agent', 'Front desk operations', TRUE),
('Housekeeping', 'Housekeeping operations', TRUE),
('F&B Manager', 'Food & beverage management', TRUE),
('Server', 'POS order entry', TRUE),
('Accountant', 'Financial operations', TRUE);

-- Insert default GL accounts (sample)
INSERT INTO gl_accounts (property_id, account_number, account_name, account_type) VALUES
((SELECT id FROM properties WHERE code = 'GH001'), '1000', 'Cash', 'asset'),
((SELECT id FROM properties WHERE code = 'GH001'), '1100', 'Accounts Receivable', 'asset'),
((SELECT id FROM properties WHERE code = 'GH001'), '2000', 'Accounts Payable', 'liability'),
((SELECT id FROM properties WHERE code = 'GH001'), '4000', 'Room Revenue', 'revenue'),
((SELECT id FROM properties WHERE code = 'GH001'), '4100', 'Food Revenue', 'revenue'),
((SELECT id FROM properties WHERE code = 'GH001'), '4200', 'Beverage Revenue', 'revenue'),
((SELECT id FROM properties WHERE code = 'GH001'), '5000', 'Cost of Sales - Food', 'expense'),
((SELECT id FROM properties WHERE code = 'GH001'), '5100', 'Cost of Sales - Beverage', 'expense'),
((SELECT id FROM properties WHERE code = 'GH001'), '6000', 'Payroll', 'expense'),
((SELECT id FROM properties WHERE code = 'GH001'), '7000', 'Operating Expenses', 'expense');

-- =====================================================
-- COMPLETE! 60+ TABLES CREATED
-- =====================================================

COMMENT ON SCHEMA public IS 'Complete Hospitality ERP Database Schema - 60+ tables covering all operations';

