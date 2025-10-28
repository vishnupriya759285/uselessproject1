# Backend (Express + MongoDB)

This folder contains a small Express API for products using MongoDB (Mongoose).

Quick start

1. Copy `.env.example` to `.env` and set `MONGO_URI` (or rely on the configured fallback in `server.js`).
2. Install dependencies and start the dev server:

```powershell
cd backend
npm install
npm run dev
```

The API will be available at http://localhost:4000 by default.

Routes

- GET /api/products
- GET /api/products/:id
- POST /api/products
- PUT /api/products/:id
- DELETE /api/products/:id
