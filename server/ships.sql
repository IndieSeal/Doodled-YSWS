CREATE TABLE ships (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  project_id integer NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  user_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  ari_id text UNIQUE,
  status text NOT NULL DEFAULT 'pending',
  note text,
  seconds integer NOT NULL DEFAULT 0,
  paid integer NOT NULL DEFAULT 0,
  hackatime_projects text[] NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now()
);
-- A project can only be in review once at a time
CREATE UNIQUE INDEX ships_one_pending ON ships (project_id) WHERE status = 'pending';
-- Ari retries webhooks, so remember the ones already handled
CREATE TABLE ari_deliveries (id text PRIMARY KEY);
