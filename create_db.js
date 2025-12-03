const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.sqlite');

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

const db = new sqlite3.Database(DB_FILE, (err) => {
  if (err) {
    console.error('Failed to open DB:', err.message);
    process.exit(1);
  }
});

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS uploads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      filename TEXT NOT NULL,
      original_name TEXT NOT NULL,
      user_id TEXT,
      size INTEGER,
      mime TEXT,
      uploaded_at INTEGER NOT NULL,
      data BLOB
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS progress (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT NOT NULL,
      topic_id TEXT NOT NULL,
      progress_percent INTEGER DEFAULT 0,
      completed INTEGER DEFAULT 0,
      updated_at INTEGER NOT NULL,
      UNIQUE(user_id, topic_id)
    )
  `);

  // Seed with a sample user progress record (optional)
  const now = Date.now();
  db.run(`INSERT OR IGNORE INTO progress (user_id, topic_id, progress_percent, completed, updated_at) VALUES (?, ?, ?, ?, ?)`,
    ['demo-user', 'introduction', 10, 0, now]);

  console.log('Database initialized at', DB_FILE);
});

db.close();
