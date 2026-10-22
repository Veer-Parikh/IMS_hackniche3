# StockPilot

StockPilot is an inventory management platform for warehouses and the shops they serve. It combines a React/Vite operations dashboard with an Express/Prisma API for products, stock, orders, clients, warehouses, analytics, and authentication.

## Repository layout

```text
.
├── frontend/   React + Vite dashboard and demo landing page
├── backend/    Express + Prisma API
└── .github/    Project skills and implementation context
```

## Features

- Warehouse and shop-owner demo workspaces
- Product, stock, order, warehouse, and client workflows
- QR scanning and QR shipment flows
- Inventory analytics, FIFO/LIFO simulation, maps, alerts, and charts
- Google OAuth support for warehouse users
- Optional Gemini-powered inventory analysis
- Responsive StockPilot landing page

## Quick start

### 1. Backend

```bash
cd backend
npm install
copy .env.example .env
# Fill DATABASE_URL and SESSION_SECRET in .env
npx prisma generate
npx prisma migrate deploy
npm run dev
```

The API runs at `http://localhost:5000`. Its health endpoint is `GET /health`.

### 2. Frontend

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

The dashboard runs at `http://localhost:5173`.

## Demo access

The login screen includes local demo workspaces:

- **Shop owner:** `client`
- **Warehouse admin:** `admin`

Demo data is stored in the browser and is not a substitute for production persistence.

## Production deployment

1. Provision a MongoDB database and set `DATABASE_URL`.
2. Set a long random `SESSION_SECRET`.
3. Set `CLIENT_ORIGINS` to the exact comma-separated frontend origins.
4. Configure Google OAuth with `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and `GOOGLE_CALLBACK_URL`.
5. Set `GEMINI_API_KEY` only on the backend if AI analysis is enabled.
6. Deploy the backend with `npm ci`, `npx prisma generate`, `npx prisma migrate deploy`, and `npm start`.
7. Deploy the frontend with `npm ci`, `npm run build`, and serve `dist/` using the hosting provider.
8. Point `VITE_API_URL` at the deployed API before building the frontend.

## AI integrations

- **Gemini API (implemented server integration):** `POST /api/analytics/analyze` in `backend/modules/analytics/analyticsController.js` sends an inventory-analysis prompt to Gemini. The API key never belongs in the frontend.
- **Deterministic analytics insights (implemented local feature):** `frontend/src/components/ai-insights.jsx` derives stock-outage, peak-sales, product-performance, and year-over-year insights from inventory data. It is rules-based, not an external LLM.
- **TensorFlow.js sales predictor (experimental/local):** `frontend/src/lib/machineLearning.jsx` trains a small in-browser model on generated demo data. It is not currently wired into the main production dashboard and should not be presented as trained on real business data.

## Validation

```bash
cd frontend && npm run build
cd ../backend && npm run build
```

See `frontend/README.md` and `backend/README.md` for component-specific details.
