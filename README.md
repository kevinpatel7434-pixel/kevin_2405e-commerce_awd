# NivoStore MERN E-Commerce

A full-stack electronics and lifestyle e-commerce application built with React, Express, MongoDB, and Node.js.

![NivoStore website demo](docs/website-demo.png)

## Features

- Responsive product storefront with category browsing
- Product search and sorting
- Product detail pages
- Shopping cart and checkout flow
- User registration and login with JWT authentication
- Customer order history
- Protected admin dashboard
- Product and inventory management
- Product image uploads
- MongoDB-backed catalog, users, and orders
- Vercel-ready frontend and backend routing

## Tech Stack

**Frontend**

- React 19
- React Router
- Axios
- Vite
- Custom responsive CSS

**Backend**

- Node.js
- Express 5
- MongoDB with Mongoose
- JSON Web Tokens
- bcryptjs
- Multer

**Deployment**

- Vercel services
- MongoDB Atlas or another MongoDB instance

## Project Structure

```text
.
├── backend/
│   ├── config/          # Database and bootstrap configuration
│   ├── controllers/     # Authentication, product, order, and report logic
│   ├── middleware/      # Authentication and upload middleware
│   ├── models/          # Mongoose schemas
│   ├── routes/          # Express API routes
│   ├── uploads/         # Uploaded product images
│   ├── .env.example
│   ├── local.js         # Local backend entry point
│   └── server.js        # Express application
├── frontend/
│   ├── src/
│   │   ├── components/  # Shared UI components
│   │   ├── context/     # Authentication and cart state
│   │   ├── pages/       # Store, account, checkout, and admin pages
│   │   ├── services/    # API client
│   │   └── styles.css
│   └── vite.config.js
├── docs/
│   └── website-demo.png
└── vercel.json
```

## Prerequisites

- Node.js 18 or newer
- npm
- MongoDB Atlas or a local MongoDB instance

## Local Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd kevin_2405e-commerce_awd
```

### 2. Configure the backend

Copy the example environment file:

```bash
copy backend\.env.example backend\.env
```

Update `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb+srv://<db_username>:<db_password>@<cluster-host>/electromart
JWT_SECRET=replace_with_a_long_random_secret
ADMIN_EMAIL=kevinpatel7434@gmail.com
ADMIN_PASSWORD=replace_with_a_strong_admin_password
```

### 3. Install dependencies

```bash
npm install --prefix backend
npm install --prefix frontend
```

### 4. Start the application

Start the backend:

```bash
npm --prefix backend start
```

Start the frontend in a second terminal:

```bash
npm --prefix frontend run dev
```

Open `http://localhost:5173`.

The Vite development server proxies `/api` and `/uploads` to `http://localhost:5000`.

## Seed Data

The backend can create sample products and an administrator account:

```bash
npm --prefix backend run seed:products
npm --prefix backend run seed:admin
```

The primary admin email is configured with `ADMIN_EMAIL` and the password is configured with `ADMIN_PASSWORD`.

## API Overview

| Area | Base route | Example operations |
| --- | --- | --- |
| Authentication | `/api/auth` | Register, login, and read the current user |
| Products | `/api/products` | Search, filter, retrieve, create, update, and manage products |
| Orders | `/api/orders` | Create and retrieve orders |
| Users | `/api/users` | User-related operations |
| Reports | `/api/reports` | Admin reporting |

Health check:

```text
GET /api/health
```

## Scripts

### Backend

```bash
npm --prefix backend start
npm --prefix backend run dev
npm --prefix backend run seed:admin
npm --prefix backend run seed:products
```

### Frontend

```bash
npm --prefix frontend run dev
npm --prefix frontend run build
npm --prefix frontend run preview
```

## Vercel Deployment

The included `vercel.json` deploys the backend and frontend as services in one Vercel project:

- `/api/*` routes to the Express backend
- `/uploads/*` routes to the backend
- `/` and frontend routes route to the Vite application

Configure these Vercel environment variables:

- `MONGO_URI`
- `JWT_SECRET`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`

No `VITE_API_URL` is required because the frontend uses same-origin `/api` requests.

See [VERCEL_DEPLOYMENT_FIX.md](VERCEL_DEPLOYMENT_FIX.md) for the deployment notes.

## Security Notes

- Keep `JWT_SECRET` and `ADMIN_PASSWORD` private.
- Never commit `backend/.env`.
- Use a strong, production-specific JWT secret.
- Uploaded files in `backend/uploads` may require external object storage for durable serverless deployments.

## License

This project is provided for educational and demonstration purposes.
