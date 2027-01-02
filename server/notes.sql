ALTER TABLE projects
  ADD COLUMN ai_disclosure text NOT NULL DEFAULT '',
  ADD COLUMN reviewer_notes text NOT NULL DEFAULT '';
-- When an order was last fulfilled or refunded
ALTER TABLE orders ADD COLUMN updated_at timestamptz;
