staff_id);
CREATE INDEX idx_shifts_time ON work_shifts(start_time, end_time);

-- Inventory Table
CREATE TABLE inventory (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  quantity integer NOT NULL,
  min_threshold integer NOT NULL,
  last_restocked timestamptz DEFAULT now(),
  supplier text,
  location text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX idx_inventory_category ON inventory(category);
CREATE INDEX idx_inventory_quantity ON inventory(quantity);

-- Transactions Table
CREATE TABLE transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id uuid REFERENCES bookings(id),
  customer_id uuid REFERENCES auth.users(id),
  total decimal(10,2) NOT NULL,
  payment_method text NOT NULL,
  staff_id uuid REFERENCES staff(id),
  status text DEFAULT 'completed',
  created_at timestamptz DEFAULT now()
);

CREATE INDEX idx_transactions_customer ON transactions(customer_id);
CREATE INDEX idx_transactions_booking ON transactions(booking_id);
CREATE INDEX idx_transactions_status ON transactions(status);

-- Transaction Items Table
CREATE TABLE transaction_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  transaction_id uuid REFERENCES transactions(id),
  name text NOT NULL,
  quantity integer NOT NULL,
  unit_price decimal(10,2) NOT NULL,
  total decimal(10,2) NOT NULL,
  type text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX idx_transaction_items ON transaction_items(transaction_id);

-- Enable Row Level Security
ALTER TABLE activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE customer_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE staff ENABLE ROW LEVEL SECURITY;
ALTER TABLE work_shifts ENABLE ROW LEVEL SECURITY;
ALTER TABLE inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE transaction_items ENABLE ROW LEVEL SECURITY;

-- RLS Policies

-- Activities
CREATE POLICY "Activities are viewable by all authenticated users"
  ON activities FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Activities are modifiable by staff only"
  ON activities FOR ALL
  TO authenticated
  USING (
    auth.uid() IN (
      SELECT auth_id FROM staff WHERE role IN ('admin', 'manager')
    )
  );

-- Bookings
CREATE POLICY "Users can view their own bookings"
  ON bookings FOR SELECT
  TO authenticated
  USING (customer_id = auth.uid());

CREATE POLICY "Staff can view all bookings"
  ON bookings FOR SELECT
  TO authenticated
  USING (
    auth.uid() IN (
      SELECT auth_id FROM staff
    )
  );

CREATE POLICY "Staff can modify bookings"
  ON bookings FOR ALL
  TO authenticated
  USING (
    auth.uid() IN (
      SELECT auth_id FROM staff WHERE role IN ('admin', 'manager', 'operator')
    )
  );

-- Customer Profiles
CREATE POLICY "Users can view their own profile"
  ON customer_profiles FOR SELECT
  TO authenticated
  USING (id = auth.uid());

CREATE POLICY "Staff can view all customer profiles"
  ON customer_profiles FOR SELECT
  TO authenticated
  USING (
    auth.uid() IN (
      SELECT auth_id FROM staff
    )
  );

CREATE POLICY "Staff can modify customer profiles"
  ON customer_profiles FOR ALL
  TO authenticated
  USING (
    auth.uid() IN (
      SELECT auth_id FROM staff WHERE role IN ('admin', 'manager')
    )
  );

-- Staff
CREATE POLICY "Staff can view their own profile"
  ON staff FOR SELECT
  TO authenticated
  USING (auth_id = auth.uid());

CREATE POLICY "Admins can manage staff"
  ON staff FOR ALL
  TO authenticated
  USING (
    auth.uid() IN (
      SELECT auth_id FROM staff WHERE role = 'admin'
    )
  );

-- Work Shifts
CREATE POLICY "Staff can view their own shifts"
  ON work_shifts FOR SELECT
  TO authenticated
  USING (
    staff_id IN (
      SELECT id FROM staff WHERE auth_id = auth.uid()
    )
  );

CREATE POLICY "Managers can manage shifts"
  ON work_shifts FOR ALL
  TO authenticated
  USING (
    auth.uid() IN (
      SELECT auth_id FROM staff WHERE role IN ('admin', 'manager')
    )
  );

-- Inventory
CREATE POLICY "Staff can view inventory"
  ON inventory FOR SELECT
  TO authenticated
  USING (
    auth.uid() IN (
      SELECT auth_id FROM staff
    )
  );

CREATE POLICY "Staff can manage inventory"
  ON inventory FOR ALL
  TO authenticated
  USING (
    auth.uid() IN (
      SELECT auth_id FROM staff WHERE role IN ('admin', 'manager')
    )
  );

-- Transactions
CREATE POLICY "Users can view their own transactions"
  ON transactions FOR SELECT
  TO authenticated
  USING (customer_id = auth.uid());

CREATE POLICY "Staff can view all transactions"
  ON transactions FOR SELECT
  TO authenticated
  USING (
    auth.uid() IN (
      SELECT auth_id FROM staff
    )
  );

CREATE POLICY "Staff can create and modify transactions"
  ON transactions FOR ALL
  TO authenticated
  USING (
    auth.uid() IN (
      SELECT auth_id FROM staff WHERE role IN ('admin', 'manager', 'operator')
    )
  );

-- Transaction Items
CREATE POLICY "Users can view their own transaction items"
  ON transaction_items FOR SELECT
  TO authenticated
  USING (
    transaction_id IN (
      SELECT id FROM transactions WHERE customer_id = auth.uid()
    )
  );

CREATE POLICY "Staff can view all transaction items"
  ON transaction_items FOR SELECT
  TO authenticated
  USING (
    auth.uid() IN (
      SELECT auth_id FROM staff
    )
  );

CREATE POLICY "Staff can manage transaction items"
  ON transaction_items FOR ALL
  TO authenticated
  USING (
    auth.uid() IN (
      SELECT auth_id FROM staff WHERE role IN ('admin', 'manager', 'operator')
    )
  );