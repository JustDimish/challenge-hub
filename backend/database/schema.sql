CREATE TABLE IF NOT EXISTS challenges (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  title      TEXT    NOT NULL,
  category   TEXT    NOT NULL DEFAULT 'Personal',
  target     INTEGER NOT NULL,
  current    INTEGER NOT NULL DEFAULT 0,
  unit       TEXT    NOT NULL,
  end_date   TEXT,
  completed  INTEGER NOT NULL DEFAULT 0,
  created_at TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS progress_entries (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  challenge_id INTEGER NOT NULL REFERENCES challenges(id) ON DELETE CASCADE,
  amount       INTEGER NOT NULL,
  note         TEXT,
  created_at   TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS achievements (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  challenge_id INTEGER NOT NULL REFERENCES challenges(id) ON DELETE CASCADE,
  code         TEXT    NOT NULL,
  title        TEXT    NOT NULL,
  description  TEXT    NOT NULL,
  unlocked_at  TEXT    NOT NULL DEFAULT (datetime('now')),
  UNIQUE(challenge_id, code)
);

CREATE INDEX IF NOT EXISTS idx_progress_challenge ON progress_entries(challenge_id);
CREATE INDEX IF NOT EXISTS idx_achievements_challenge ON achievements(challenge_id);
