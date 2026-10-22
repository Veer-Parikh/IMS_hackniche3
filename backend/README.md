# StockPilot Backend

Express + Prisma API for StockPilot. The service owns authentication, products, warehouses, client accounts, inventory, orders, analytics, and the server-side Gemini integration.

## Development

```bash
npm install
copy .env.example .env
npx prisma generate
npx prisma migrate deploy
npm run dev
```

The API listens on port `5000` by default.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the API with Nodemon |
| `npm start` | Start the production API with Node |
| `npm run build` | Check JavaScript syntax and validate the Prisma schema |
| `npx prisma studio` | Inspect the configured database locally |

## Environment variables

Copy `.env.example` to `.env` and configure:

- `DATABASE_URL` — MongoDB connection string used by Prisma
- `SESSION_SECRET` — long random session secret
- `CLIENT_ORIGINS` — comma-separated exact frontend origins
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_CALLBACK_URL` — optional Google OAuth
- `GEMINI_API_KEY`, `GEMINI_MODEL` — optional server-side AI analysis

## Routes

All application routes are under `/api`. `GET /health` is unauthenticated and checks database connectivity for deployment probes.

| Prefix | Responsibility |
| --- | --- |
| `/api/users` | Users and Google OAuth |
| `/api/warehouses` | Warehouse operations |
| `/api/clients` | Client registration and login |
| `/api/products` | Product records |
| `/api/warehouseProducts` | Warehouse inventory |
| `/api/clientProducts` | Client inventory |
| `/api/orders` | Orders and shipment workflows |
| `/api/analytics` | Inventory analysis, including Gemini |

## Production checklist

- Run `npx prisma migrate deploy` before starting the service.
- Set `NODE_ENV=production`, `SESSION_SECRET`, and exact `CLIENT_ORIGINS`.
- Use HTTPS and configure the OAuth callback URL for the deployed API.
- Keep Gemini and database credentials server-side.
- Configure a process manager or platform health check against `/health`.
