# ML Mastery — A ML Teaching Platform

A compact learning project that demonstrates a small Express.js backend (SQLite) paired with a vanilla HTML/CSS/JS frontend. It includes:

- A file upload API with files stored as BLOBs in SQLite and optional filesystem copies.
- A progress-tracking API for saving per-user learning progress.
- An interactive browser-based learning game (Story tab) that teaches preprocessing, regression (gradient descent), and basic deep-learning concepts.

This README explains how to run the project locally, the available APIs, where data is stored, and how to test the interactive story.

## Quick Start (Windows PowerShell)

1. Open PowerShell and change to the project folder:

```powershell
Set-Location 'D:\New folder'
```

2. Install dependencies:

```powershell
npm install
```

3. Initialize the database (optional — `server.js` will create tables on first run):

```powershell
npm run init-db
```

4. Start the server:

```powershell
npm start
```

During development use nodemon for auto-reload:

```powershell
npm run dev
```

By default the backend listens at: `http://localhost:3000`

## Project Structure (important files)

- `server.js` — Express server and API endpoints.
- `create_db.js` — DB initialization and sample seed.
- `data/db.sqlite` — SQLite database (created at runtime). **Ignored by git**.
- `index.html`, `style.css`, `script.js` — Frontend files (Story game, upload UI, progress UI).
- `.gitignore` — excludes `node_modules/`, `data/`, `uploads/`.

## API Reference

All examples below assume `http://localhost:3000` as the API base. Replace with your host/port if different.

### POST /api/upload
Upload a file. Accepts multipart/form-data with field name `file` and optional `userId`.

PowerShell/cURL example:

```powershell
cURL -F "file=@C:\path\to\file.png" -F "userId=alice" http://localhost:3000/api/upload
```

Response: JSON object with upload `id`, `filename`, `size`, `mime`, and `uploaded_at`.

Files are stored as BLOBs in `data/db.sqlite` and (optionally) saved to `uploads/` on disk.

### GET /api/uploads
List upload metadata (id, filename, mime, size, user_id, uploaded_at).

```powershell
cURL http://localhost:3000/api/uploads
```

### GET /api/upload/:id
Download a stored file by database `id`. The server returns appropriate `Content-Type` and `Content-Disposition` headers for download.

### POST /api/progress
Upsert progress for a user/topic. Payload (JSON):

```json
{
  "userId": "alice",
  "topicId": "gradient-descent",
  "progressPercent": 50,
  "completed": false
}
```

PowerShell example:

```powershell
cURL -H "Content-Type: application/json" -d '{"userId":"alice","topicId":"introduction","progressPercent":50,"completed":false}' http://localhost:3000/api/progress
```

### GET /api/progress/:userId
Fetch all saved progress entries for `userId`.

```powershell
cURL http://localhost:3000/api/progress/alice
```

## Frontend & Interactive Story

- Open `index.html` in a browser (or serve the project via a static server). The navbar contains a **Story** tab — a small interactive text-game that teaches ML concepts.
- The frontend ships with a small client helper in `script.js` (functions to call `/api/upload`, `/api/progress`, and to list uploads).
- The Story game includes two minigames: a Data Cleaning clicker and a Gradient Descent slider/stop minigame. Game state is currently stored client-side; you can integrate progress saving by calling the `/api/progress` endpoint from within the game logic.

## Database & Storage Notes

- The SQLite database file is `data/db.sqlite` and will be created automatically when the server starts (or via `npm run init-db`).
- Uploads are kept as BLOBs in the database (in the `uploads` table) and metadata is preserved in the `uploads` table. The server provides `GET /api/upload/:id` to retrieve file bytes.
- For production or large files, consider using external object storage (S3, Azure Blob) instead of SQLite BLOBs.

## Testing the Story & APIs (quick checklist)

1. Start the backend (see Quick Start).
2. Open `index.html` (double-click or `Invoke-Item .\index.html` in PowerShell) in a modern browser.
3. Navigate to the **Story** tab and click the game buttons ("Initialize Data Cleaning", etc.).
4. From another PowerShell terminal, test uploads and progress endpoints with the `cURL` examples above.

Example PowerShell commands to try locally:

```powershell
# Install and start
Set-Location 'D:\New folder'
npm install
npm start

# Open the frontend
Invoke-Item .\index.html

# Upload test (adjust path)
cURL -F "file=@C:\temp\test.png" -F "userId=dev" http://localhost:3000/api/upload

# Save progress
cURL -H "Content-Type: application/json" -d '{"userId":"dev","topicId":"story","progressPercent":25,"completed":false}' http://localhost:3000/api/progress

# List uploads
cURL http://localhost:3000/api/uploads
```

## Troubleshooting

- If `npm start` fails, run `npm install` first and check `node` version (recommended Node 16+).
- If the DB file doesn't appear, check server logs — `server.js` creates tables on startup and will log any errors.
- If CORS prevents frontend<>backend calls, ensure the backend is running on `localhost:3000` (or update `API_BASE` in `script.js`).

## Next Steps (ideas)

- Persist game progress to `/api/progress` automatically when the player advances chapters.
- Add user accounts/auth (JWT) to tie progress securely to identities.
- Replace SQLite BLOB storage with an object store for large file support.

If you want, I can also add a short section showing how to wire the game to save progress automatically — tell me which user ID or auth method you'd prefer.
