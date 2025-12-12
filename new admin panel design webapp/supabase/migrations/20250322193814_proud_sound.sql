/*
  # Add Inventory Tracking

  1. New Tables
    - `inventory_items`
      - `id` (uuid, primary key)
      - `name` (text)
      - `category` (text)
      - `quantity` (integer)
      - `min_threshold` (integer)
      - `supplier` (text)
      - `location` (text)
      - `price` (decimal)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS
    - Add policies for staff access
*/

-- Create inventory items table
CREATE TABLE inventory_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  quantity integer NOT NULL DEFAULT 0,
  min_threshold integer NOT NULL DEFAULT 0,
  supplier text,
  location text,
  price decimal(10,2) NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create index for faster lookups
CREATE INDEX idx_inventory_category ON inventory_items(category);
CREATE INDEX idx_inventory_quantity ON inventory_items(quantity);

-- Enable RLS
ALTER TABLE inventory_items ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Staff can view inventory"
  ON inventory_items FOR SELECT
  TO authenticated
  USING (
    auth.uid() IN (
      SELECT auth_id FROM staff
    )
  );

CREATE POLICY "Staff can manage inventory"
  ON inventory_items FOR ALL
  TO authenticated
  USING (
    auth.uid() IN (
      SELECT auth_id FROM staff WHERE role IN ('admin', 'manager')
    )
  );

-- Add trigger for updated_at
CREATE TRIGGER update_inventory_items_updated_at
  BEFORE UPDATE ON inventory_items
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();