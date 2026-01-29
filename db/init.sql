CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO users (name, email)
VALUES
  ('Omar Hernandez', 'omaroscript.dev@gmail.com')
ON CONFLICT (email) DO NOTHING;
