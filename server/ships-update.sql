-- Hackatime seconds at the time of shipping, and when Ari decided
ALTER TABLE ships
  ADD COLUMN tracked integer NOT NULL DEFAULT 0,
  ADD COLUMN decided_at timestamptz;
