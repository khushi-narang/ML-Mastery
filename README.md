# ML Mastery - Local Backend (SQLite)

This repository contains a minimal Express.js backend using SQLite to track file uploads and user progress for the ML Mastery frontend.

What was added
- `server.js` — Express server with endpoints: `/api/upload`, `/api/uploads`, `/api/progress`, `/api/progress/:userId`, and `/api/health`.
- `package.json` — lists dependencies and start scripts.
- `.gitignore` — ignores `node_modules`, `data` and `uploads`.

Getting started (Windows PowerShell)

1. Open a PowerShell terminal and change to the project folder:

```powershell
Set-Location 'D:\New folder'
```

2. Install dependencies:

```powershell
# install
npm install
```

3. Start the server:

```powershell
npm start
```

Or during development with auto-reload (nodemon):

```powershell
npm run dev
```

Server will run by default on `http://localhost:3000`.

API examples

- Upload a file (multipart/form-data, field name `file`, optional `userId` field):

```powershell
# Example using curl (PowerShell)
cURL -F "file=@C:\path\to\file.png" -F "userId=alice" http://localhost:3000/api/upload
```

- Save progress:

```powershell
# JSON POST
cURL -H "Content-Type: application/json" -d '{"userId":"alice","topicId":"introduction","progressPercent":50,"completed":false}' http://localhost:3000/api/progress
```

- Get a user's progress:

```
GET http://localhost:3000/api/progress/alice
```

Notes
- Uploaded files are saved into the `uploads/` directory; the `data/db.sqlite` SQLite file stores metadata and progress. Both are added to `.gitignore`.
 - Uploaded files are saved into the `uploads/` directory and also stored as BLOBs inside the `data/db.sqlite` database. You can retrieve files from the DB using the `GET /api/upload/:id` endpoint. The `data/db.sqlite` file stores metadata, progress and file data; it's added to `.gitignore`.
- If you want the frontend to talk to the backend from `index.html`, update `script.js` to call these endpoints. I can add example client-side code if you want.
