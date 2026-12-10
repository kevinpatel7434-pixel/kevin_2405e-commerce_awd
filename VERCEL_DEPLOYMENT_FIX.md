# ElectroMart MERN e-commerce — Vercel deployment

The root `vercel.json` deploys the `backend` Express app and `frontend` Vite app as services in one Vercel project. The frontend is served at `/`; `/api/*` and `/uploads/*` are routed to the backend.

## Configure the Vercel project

1. Import this repository into Vercel and keep the project root at the repository root.
2. Set `MONGO_URI` to the MongoDB connection string and `JWT_SECRET` to a long, unique secret in the project environment variables.
3. Set `ADMIN_EMAIL` to `kevinpatel7434@gmail.com` and `ADMIN_PASSWORD` to a strong password. These identify the primary admin; setting them in Vercel does not create the account.
4. Deploy. The frontend uses same-origin `/api` requests, so it does not need a `VITE_API_URL` setting.

To create or reset the primary admin, configure the same `MONGO_URI`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in the local `backend/.env`, then run `npm --prefix backend run seed:admin` from the repository root. This updates the account in the database targeted by that URI.

The Vercel project exposes the API and uploaded-image paths on the same domain as the frontend. The frontend calls the API in the browser, so it uses public path rewrites rather than a service binding; Vercel service bindings are only available to runtime functions.

Uploaded files are stored under `backend/uploads`, so confirm that this storage approach meets your production persistence needs before relying on image uploads in a serverless deployment.

## Local development

- Frontend: `cd frontend && npm install && npm run dev`
- Backend: `cd backend && npm install && npm run dev`
- Copy `backend/.env.example` to `backend/.env` and fill in local values. The Vite dev server proxies `/api` and `/uploads` to the backend on port `5000`.

Never commit `.env` files; use `.env.example` with placeholders only.
