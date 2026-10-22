# Implementation tracker

## Current delivery

- [x] Create project-specific agent context and decisions.
- [x] Unify authentication and add explicit demo login mode.
- [x] Remove frontend Gemini secret exposure.
- [x] Repair critical ordering/payment/warehouse query bugs.
- [x] Repair Prisma quantity types and schema invariants.
- [x] Refresh the app shell, login, and role dashboards.
- [x] Run frontend build and backend syntax checks.

## Not silently implemented

FEFO batches, proof-of-delivery persistence, split shipments, transfers,
WhatsApp/voice ordering, khata, GST invoices, real forecasting, and dead-stock
classification remain follow-on features unless they get their own models,
endpoints, tests, and UI acceptance criteria.
