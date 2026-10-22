# StockPilot Frontend

React 18 + Vite frontend for the StockPilot inventory platform.

## Development

```bash
npm install
copy .env.example .env
npm run dev
```

Set `VITE_API_URL` to the backend base URL. The default is `http://localhost:5000` when using the example file.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Application areas

- `/` — public StockPilot landing page
- `/login` — demo and client authentication entry point
- `/warehouse-dashboard` — warehouse operations
- `/client-dashboard` — shop-owner workspace
- `/stock`, `/createproduct`, `/orders` — inventory and order workflows
- `/analysis`, `/inventory-analysis`, `/fifo-lifo` — analytics and inventory tools
- `/scanqr` — QR scanning workflow

## Production notes

- Build with `npm run build` and serve the generated `dist/` directory.
- Configure `VITE_API_URL` at build time; Vite embeds `VITE_*` values into the browser bundle.
- Never put `GEMINI_API_KEY`, database credentials, or session secrets in frontend environment variables.
- Demo login is intentionally local-only and should be replaced or disabled for a real tenant rollout.
