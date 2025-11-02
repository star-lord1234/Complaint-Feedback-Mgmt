# Complaint & Feedback Frontend (Vite + React)

## What I created
- A simple React frontend (Vite) that implements:
  - Dashboard (lists tickets stored in localStorage)
  - Submit page (create a complaint or feedback)
  - Admin page (update ticket status)
- Any files you originally uploaded are copied into `public/assets/` so you can reference them.

## How to run locally
1. Ensure you have Node.js (>=18) and npm installed.
2. Extract the zip and open a terminal in the project folder.
3. Run:
   ```
   npm install
   npm run dev
   ```
4. The dev server will start on http://localhost:5173 by default.

## Build
```
npm run build
npm run preview
```

## Notes
- This is a frontend-only app. Tickets are stored in the browser's localStorage.
- If you want a backend, I can add an Express + SQLite example or Firebase integration.
