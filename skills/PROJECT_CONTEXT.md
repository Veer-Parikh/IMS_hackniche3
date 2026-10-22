# Project context

## What exists today

StockPilot is a B2B inventory platform with two roles:

- **Warehouse admin:** Google sign-in, product creation with an RFID/QR code,
  QR shipping scan (currently localStorage only), stock views, and a FIFO/LIFO
  simulator.
- **Shop owner:** email/JWT sign-in, warehouse stock browsing, real order
  placement that decrements stock and logs to Google Sheets, Gemini analytics,
  EmailJS low-stock notifications, and a Leaflet/OSRM warehouse map.

The frontend is React + Vite + Tailwind CSS with local shadcn-style components.
The backend is Express + Prisma Client with MongoDB as the current datasource.

## Important reality boundaries

Several screens still use mock or placeholder data: dashboard KPIs, batches,
shipments, alerts, warehouses on the map, and the TensorFlow.js prediction.
QR shipping currently writes to localStorage. Do not describe these paths as
persisted workflows until a backend endpoint and database model exist.

## Product direction

The strongest demo path is:

1. expiry-aware FEFO batches and near-expiry deals,
2. QR proof of delivery with status timeline,
3. WhatsApp/voice ordering parsed into a one-tap draft.

The platform should also support nearest-warehouse routing, split shipments,
inter-warehouse transfers, delivery batching, khata/UPI, GST invoices,
auto-replenishment, demand forecasting, and dead-stock classification as
follow-on work.

## Known hazards

- The Gemini API key was previously hardcoded in `frontend/src/App.jsx`.
- Admin login previously accepted any username.
- The UI offered `Cash` while the backend accepted `COD`.
- Warehouse orders used the admin user id instead of the related warehouse id.
- Stock quantity was a string and was decremented with a read-then-write race.
- Prisma schema relations and runtime initialization need careful verification
  against the deployed MongoDB database.

