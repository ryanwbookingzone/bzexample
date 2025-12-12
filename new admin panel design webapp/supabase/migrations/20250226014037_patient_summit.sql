/*
  # Initial Schema for Stadium Resort POS System

  1. New Tables
    - activities
      - Stores all activities available in the resort
      - Includes capacity, pricing, and status tracking
    - bookings
      - Manages activity reservations
      - Links customers, activities, and payment info
    - customers
      - Customer profiles and membership details
    - staff
      - Employee information and roles
    - work_shifts
      - Staff scheduling and assignments
    - inventory
      - Equipment and supplies tracking
    - transactions
      - Payment records and order details
    - transaction_items
      - Individual items in transactions

  2. Security
    - RLS enabled on all tables
    - Policies for staff access based on roles
    - Customer data protection

  3. Indexes
    - Optimized queries for common operations
    - Efficient booking and transaction lookups
*/

-- Activities Table
CREATE TABLE activities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  type text NOT NULL,
  capacity integer NOT NULL,
  current_occupancy integer DEFAULT 0,
  price_per_hour decimal(10,2) NOT NULL,
  status text DEFAULT 'available',
  location text NOT NULL,
  maintenance_schedule timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX idx_activities_type ON activities(type);
CREATE INDEX idx_activities_status ON activities(status);

-- Bookings Table
CREATE TABLE bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  activity_id uuid REFERENCES activities(id),
  customer_id uuid REFERENCES auth.users(id),
  start_time timestamptz NOT NULL,
  end_time timestamptz NOT NULL,
  status text DEFAULT 'pending',
  total_amount decimal(10,2) NOT NULL,
  payment_status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX idx_bookings_customer ON bookings(customer_id);
CREATE INDEX idx_bookings_activity ON bookings(activity_id);
CREATE INDEX idx_bookings_status ON bookings(status);

-- Customer Profiles Table
CREATE TABLE customer_profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id),
  name text NOT NULL,
  phone text,
  membership_level text DEFAULT 'standard',
  membership_points integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX idx_customers_membership ON customer_profiles(membership_level);

-- Staff Table
CREATE TABLE staff (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_id uuid REFERENCES auth.users(id),
  name text NOT NULL,
  role text NOT NULL,
  department text NOT NULL,
  active_status boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX idx_staff_role ON staff(role);
CREATE INDEX idx_staff_department ON staff(department);

-- Work Shifts Table
CREATE TABLE work_shifts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  staff_id uuid REFERENCES staff(id),
  start_time timestamptz NOT NULL,
  end_time timestamptz NOT NULL,
  area text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX idx_shifts_staff ON work_shifts(