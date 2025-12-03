const express = require('express');
const multer = require('multer');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');
const cors = require('cors');

const DATA_DIR = path.join(__dirname, 'data');
const UPLOADS_DIR = path.join(__dirname, 'uploads');
const DB_FILE = path.join(DATA_DIR, 'db.sqlite');

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR);

const db = new sqlite3.Database(DB_FILE);

// Initialize database tables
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
});

const app = express();
app.use(cors());
app.use(express.json());

// Multer setup for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOADS_DIR),
  filename: (req, file, cb) => {
    // prefix timestamp to avoid collisions
    const safeName = `${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9.\-_]/g, '_')}`;
    cb(null, safeName);
  }
});
const upload = multer({ storage });

// Simple health check
app.get('/api/health', (req, res) => res.json({ ok: true }));

// Upload endpoint
app.post('/api/upload', upload.single('file'), (req, res) => {
  try {
    const file = req.file;
    const userId = req.body.userId || null;

    if (!file) return res.status(400).json({ error: 'No file uploaded' });

    // Read file bytes and store them in the DB as a BLOB in addition to keeping the file on disk
    fs.readFile(path.join(UPLOADS_DIR, file.filename), (readErr, buffer) => {
      if (readErr) {
        return res.status(500).json({ error: readErr.message });
      }

      const stmt = db.prepare(`INSERT INTO uploads (filename, original_name, user_id, size, mime, uploaded_at, data) VALUES (?, ?, ?, ?, ?, ?, ?)`);
      stmt.run(file.filename, file.originalname, userId, file.size, file.mimetype, Date.now(), buffer, function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id: this.lastID, filename: file.filename, originalName: file.originalname, url: `/api/upload/${this.lastID}` });
      });
      stmt.finalize();
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Serve a file from the database by id
app.get('/api/upload/:id', (req, res) => {
  const id = req.params.id;
  db.get('SELECT original_name AS originalName, mime, data FROM uploads WHERE id = ?', [id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Not found' });

    res.setHeader('Content-Type', row.mime || 'application/octet-stream');
    // Suggest filename for download
    res.setHeader('Content-Disposition', `attachment; filename="${row.originalName.replace(/\"/g, '')}"`);
    res.send(row.data);
  });
});

// List uploaded files
app.get('/api/uploads', (req, res) => {
  db.all('SELECT id, filename, original_name AS originalName, user_id AS userId, size, mime, uploaded_at AS uploadedAt FROM uploads ORDER BY uploaded_at DESC', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Save or update progress
app.post('/api/progress', (req, res) => {
  const { userId, topicId, progressPercent = 0, completed = false } = req.body;
  if (!userId || !topicId) return res.status(400).json({ error: 'userId and topicId required' });

  const now = Date.now();

  // Use INSERT OR REPLACE to upsert
  const sql = `INSERT INTO progress (user_id, topic_id, progress_percent, completed, updated_at)
               VALUES (?, ?, ?, ?, ?)
               ON CONFLICT(user_id, topic_id) DO UPDATE SET
                 progress_percent=excluded.progress_percent,
                 completed=excluded.completed,
                 updated_at=excluded.updated_at`;

  db.run(sql, [userId, topicId, progressPercent, completed ? 1 : 0, now], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ ok: true, changes: this.changes });
  });
});

// Get progress for user
app.get('/api/progress/:userId', (req, res) => {
  const userId = req.params.userId;
  db.all('SELECT topic_id AS topicId, progress_percent AS progressPercent, completed, updated_at AS updatedAt FROM progress WHERE user_id = ?', [userId], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('Shutting down server...');
  db.close(() => process.exit(0));
});
