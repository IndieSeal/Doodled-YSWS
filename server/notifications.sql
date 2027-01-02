-- Which notifications each user has opened. Run once on your database
CREATE TABLE notification_reads (
  user_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  key text NOT NULL,
  PRIMARY KEY (user_id, key)
);
