CREATE TABLE IF NOT EXISTS doobloon_log (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  amount integer NOT NULL,
  balance integer NOT NULL,
  reason text NOT NULL,
  admin_id integer REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- The database writes the log itself, so no balance change can skip it
CREATE OR REPLACE FUNCTION log_doobloons() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  INSERT INTO doobloon_log (user_id, amount, balance, reason, admin_id)
  VALUES (NEW.id, NEW.doobloons - OLD.doobloons, NEW.doobloons,
    COALESCE(NULLIF(current_setting('doodled.reason', true), ''), 'Changed directly in the database'),
    NULLIF(current_setting('doodled.admin', true), '')::integer);
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS users_doobloon_log ON users;
CREATE TRIGGER users_doobloon_log AFTER UPDATE OF doobloons ON users
  FOR EACH ROW WHEN (OLD.doobloons IS DISTINCT FROM NEW.doobloons)
  EXECUTE FUNCTION log_doobloons();
