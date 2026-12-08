# ElectroMart MERN e-commerce — Vercel deployment fix

## Why the original deployment can show 404
This repository has separate `frontend` and `backend` folders. The React/Vite app is inside `frontend`, not at the repository root. Vercel must build the frontend folder as its project root.

## Deploy the frontend to Vercel
1. Import this repository into Vercel.
2. In **Project → Settings → Build and Deployment**, set **Root Directory** to `frontend` (enable including files outside the root only if Vercel asks; this app does not need backend source to build).
3. Framework Preset: **Vite**.
4. Build Command: `npm run build`.
5. Output Directory: `dist`.
6. Install Command: `npm install`.
7. Add Environment Variable `VITE_API_URL` with the full URL of your deployed backend plus `/api`, e.g. `https://YOUR-BACKEND-DOMAIN/api`.
8. Redeploy after saving settings.

`frontend/vercel.json` is included to send client-side React Router paths back to `index.html`.

## Backend deployment
The Express/MongoDB backend is separate and is not deployed by the Vercel frontend project automatically. Deploy the `backend` folder to a Node.js host (for example Render or Railway), then set:
- `MONGO_URI` — your MongoDB Atlas connection string
- `JWT_SECRET` — a long, unique secret
- `ADMIN_EMAIL` and `ADMIN_PASSWORD` — credentials for the admin seed script
- `PORT` — supplied automatically by most hosts; keep the server's default fallback

Configure the backend CORS policy to allow your deployed Vercel domain before production use. The current backend uses `cors()` with open origin access; restrict it to your frontend domain for production.

## Local development
- Frontend: `cd frontend && npm install && npm run dev`
- Backend: `cd backend && npm install && npm run dev`
- Copy `backend/.env.example` to `backend/.env` and fill in local values.

## Security note
The uploaded archive contained a real `backend/.env` file. It has deliberately been excluded from this repaired archive. If its MongoDB URI, JWT secret, or admin password were ever committed to GitHub or shared, rotate those credentials immediately. Never upload `.env` to GitHub; keep `.env.example` with placeholders only.
