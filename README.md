# Online Data Backup and Restore Service (Mini Project)

Tech stack:
- Backend: Node.js, Express, MongoDB, Mongoose, Multer, JWT, Bcrypt
- Frontend: HTML + JavaScript + Axios

## How to run

1. Install and start MongoDB on your system.
   - Default connection string used: mongodb://localhost:27017/backupDB

2. Backend setup:

```bash
cd backend
npm install
npm start
```

This will start the server at http://localhost:5000

3. Frontend:

- Open `frontend/index.html` in your browser (just double-click or use Live Server in VS Code).

4. Steps to test:

- Register a new user.
- Login with that user.
- Select a file and upload.
- See the list of files below and click to download.

All uploaded files are stored in `backend/uploads` folder.
