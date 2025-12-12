/*
  # Add Employee Scheduling

  1. New Tables
    - `employee_schedules`
      - `id` (uuid, primary key)
      - `employee_id` (uuid, references staff)
      - `start_time` (timestamptz)
      - `end_time` (timestamptz)
      - `status` (text)
      - `booking_id` (uuid, optional)
      - `notes` (text)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
    
    - `schedule_preferences`
      - `id` (uuid, primary key)
      - `employee_id` (uuid, references staff)
      - `preferred_days` (text[])
      - `preferred_hours` (jsonb)
      - `max_hours_per_week` (integer)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Add policies for staff to manage their own schedules
    - Add policies for managers to manage all schedules
*/

-- Employee Schedules Table
CREATE TABLE employee_schedules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id uuid REFERENCES staff(id) ON DELETE CASCADE,
  start_time timestamptz NOT NULL,
  end_time timestamptz NOT NULL,
  status text NOT NULL DEFAULT 'scheduled',
  booking_id uuid REFERENCES bookings(id),
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX idx_employee_schedules_employee ON employee_schedules(employee_id);
CREATE INDEX idx_employee_schedules_booking ON employee_schedules(booking_id);
CREATE INDEX idx_employee_schedules_time ON employee_schedules(start_time, end_time);

-- Schedule Preferences Table
CREATE TABLE schedule_preferences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id uuid REFERENCES staff(id) ON DELETE CASCADE UNIQUE,
  preferred_days text[] DEFAULT ARRAY['monday', 'tuesday', 'wednesday', 'thursday', 'friday'],
  preferred_hours jsonb DEFAULT '{"start": "09:00", "end": "17:00"}',
  max_hours_per_week integer DEFAULT 40,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX idx_schedule_preferences_employee ON schedule_preferences(employee_id);

-- Enable Row Level Security
ALTER TABLE employee_schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE schedule_preferences ENABLE ROW LEVEL SECURITY;

-- Policies for employee_schedules

-- Employees can view their own schedules
CREATE POLICY "Employees can view their own schedules"
  ON employee_schedules FOR SELECT
  TO authenticated
  USING (
    employee_id IN (
      SELECT id FROM staff WHERE auth_id = auth.uid()
    )
  );

-- Managers can view all schedules
CREATE POLICY "Managers can view all schedules"
  ON employee_schedules FOR SELECT
  TO authenticated
  USING (
    auth.uid() IN (
      SELECT auth_id FROM staff WHERE role IN ('admin', 'manager')
    )
  );

-- Managers can manage all schedules
CREATE POLICY "Managers can manage all schedules"
  ON employee_schedules FOR ALL
  TO authenticated
  USING (
    auth.uid() IN (
      SELECT auth_id FROM staff WHERE role IN ('admin', 'manager')
    )
  );

-- Employees can request schedule changes
CREATE POLICY "Employees can request schedule changes"
  ON employee_schedules FOR INSERT
  TO authenticated
  WITH CHECK (
    employee_id IN (
      SELECT id FROM staff WHERE auth_id = auth.uid()
    )
  );

-- Policies for schedule_preferences

-- Employees can view their own preferences
CREATE POLICY "Employees can view their own preferences"
  ON schedule_preferences FOR SELECT
  TO authenticated
  USING (
    employee_id IN (
      SELECT id FROM staff WHERE auth_id = auth.uid()
    )
  );

-- Employees can update their own preferences
CREATE POLICY "Employees can update their own preferences"
  ON schedule_preferences FOR UPDATE
  TO authenticated
  USING (
    employee_id IN (
      SELECT id FROM staff WHERE auth_id = auth.uid()
    )
  );

-- Managers can view all preferences
CREATE POLICY "Managers can view all preferences"
  ON schedule_preferences FOR SELECT
  TO authenticated
  USING (
    auth.uid() IN (
      SELECT auth_id FROM staff WHERE role IN ('admin', 'manager')
    )
  );

-- Managers can manage all preferences
CREATE POLICY "Managers can manage all preferences"
  ON schedule_preferences FOR ALL
  TO authenticated
  USING (
    auth.uid() IN (
      SELECT auth_id FROM staff WHERE role IN ('admin', 'manager')
    )
  );

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Add triggers for updated_at
CREATE TRIGGER update_employee_schedules_updated_at
  BEFORE UPDATE ON employee_schedules
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_schedule_preferences_updated_at
  BEFORE UPDATE ON schedule_preferences
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();