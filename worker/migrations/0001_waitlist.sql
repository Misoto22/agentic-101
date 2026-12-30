-- Readers who asked to hear when the full question bank opens. `country` is the two-letter code Cloudflare gives a request.
CREATE TABLE IF NOT EXISTS waitlist (
  email TEXT PRIMARY KEY,
  locale TEXT NOT NULL,
  country TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
