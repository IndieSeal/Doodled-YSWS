-- Run once on your database
ALTER TABLE users
  ADD COLUMN doobloons integer NOT NULL DEFAULT 0 CHECK (doobloons >= 0),
  ADD COLUMN is_admin boolean NOT NULL DEFAULT false;

CREATE TABLE categories (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL UNIQUE
);

CREATE TABLE items (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL,
  description text NOT NULL,
  image_url text,
  item_url text NOT NULL,
  price integer NOT NULL CHECK (price > 0),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE item_categories (
  item_id integer NOT NULL REFERENCES items(id) ON DELETE CASCADE,
  category_id integer NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
  PRIMARY KEY (item_id, category_id)
);

CREATE TABLE orders (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  item_id integer REFERENCES items(id) ON DELETE SET NULL,
  item_name text NOT NULL,
  price integer NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Change these to your own categories
INSERT INTO categories (name) VALUES ('Art supplies'), ('Hardware'), ('Stickers');
