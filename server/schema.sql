CREATE TABLE users (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  hc_id text NOT NULL UNIQUE,
  name text,
  email text,
  slack_id text,
  verification_status text,
  username text,
  hackatime_token text,
  birthday date,
  address jsonb
);

CREATE TABLE sessions (
  token_hash text PRIMARY KEY,
  user_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at timestamptz NOT NULL
);

CREATE TABLE projects (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text NOT NULL,
  demo_url text NOT NULL,
  code_url text NOT NULL,
  image_url text,
  shared boolean NOT NULL DEFAULT false,
  hackatime_projects text[] NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now()
);
