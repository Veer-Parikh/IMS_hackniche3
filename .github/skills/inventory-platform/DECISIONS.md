# Decisions

## 2026-10-22

### Keep Prisma + MongoDB for this delivery

The existing application is already built around Prisma Client and MongoDB.
Replacing the persistence layer during a UI/reliability pass would multiply
the risk and break deployed integrations. We will repair the schema and
queries first; a migration to another database is a separate decision.

### Demo mode is explicit and local-only

Demo mode is available from the login screen for judges and local development.
It uses clearly labeled seeded data, never pretends to be production
authentication, and must not silently replace a failed production request.

### Use one auth context

The app had two auth contexts with different localStorage keys. The frontend
uses `src/lib/auth-context.jsx` as the single source of truth, with role,
token, and demo-mode state stored together.

### UI direction

Use a light-first B2B dashboard with trust blue, orange action accents, Plus
Jakarta Sans, glass-like surfaces only where they preserve contrast, Lucide
icons, visible focus rings, and responsive layouts. Avoid emoji icons and
decorative motion that competes with operational data.

### Stock quantities are integers

Stock and order quantities are domain counts and must be represented as
integers. MongoDB deployments that still contain string quantities need an
explicit migration/backfill before production rollout.

