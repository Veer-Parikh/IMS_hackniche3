# StockPilot Production Readiness Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Stabilize navigation, document the monorepo, and harden the runtime configuration enough for a repeatable production deployment.

**Architecture:** Keep the existing React/Vite frontend and Express/Prisma backend. Fix sidebar state at the responsive interaction boundary, make backend deployment configuration environment-driven, and document the actual AI paths instead of introducing a new AI abstraction.

**Tech Stack:** React 18, Vite, Tailwind CSS, Express, Passport, Prisma, PostgreSQL-compatible Prisma datasource, Gemini API, TensorFlow.js.

**Spec:** User request: fix sidebar collapsing, add root/frontend/backend README files, make the project production ready, and explain AI integration.

## Global Constraints

- Preserve the existing demo login and route structure.
- Do not commit `.env`, credentials, or generated dependency/build directories.
- Use environment variables for deployment-specific URLs, origins, secrets, and API keys.
- Keep AI providers server-side when external credentials are involved.

## Review Focus

- Desktop navigation clicks must not collapse the sidebar; mobile navigation clicks may close it.
- A missing deployment environment variable must produce an explicit startup/configuration signal.
- Health checks must not expose secrets or require an authenticated session.
- Documentation must distinguish implemented AI features from experimental/local-only code.

---

### Task 1: Stabilize responsive sidebar state

**Files:**
- Modify: `frontend/src/components/sidebar.jsx`
- Test/verify: `frontend` production build and browser interaction at desktop/mobile widths

- [x] Make navigation links close the sidebar only when the viewport is below the desktop breakpoint.
- [x] Keep the existing desktop expanded/collapsed state stable across route changes.
- [x] Add accessible state attributes to the mobile close control where appropriate.
- [x] Run `npm run build` and manually verify navigation at desktop and mobile widths.

### Task 2: Harden backend runtime configuration

**Files:**
- Modify: `backend/server.js`
- Modify: `backend/modules/analytics/analyticsController.js`
- Modify: `backend/utils/auth.js`
- Modify: `backend/package.json`
- Create: `backend/.env.example`

- [x] Add an unauthenticated `/health` endpoint with service and timestamp metadata.
- [x] Read allowed CORS origins and OAuth callback URL from environment variables.
- [x] Use a production-safe `start` script and a separate development script.
- [x] Make AI and authentication configuration failures explicit without leaking secrets.
- [x] Run syntax and Prisma validation checks.

### Task 3: Document the deployable project

**Files:**
- Create: `README.md`
- Replace: `frontend/README.md`
- Create: `backend/README.md`
- Create: `frontend/.env.example`

- [x] Document local setup, environment variables, demo roles, deployment commands, and health checks.
- [x] Document the current AI integrations: Gemini server endpoint, deterministic analytics insights, and TensorFlow.js experiment.
- [x] Document production limitations and required external services.
- [x] Ensure all README examples use the current repository layout and StockPilot naming.

### Task 4: Verify and publish

- [x] Run frontend build and changed-file lint.
- [x] Run backend build/syntax/Prisma validation.
- [x] Confirm no tracked environment files or credentials were added.
- [ ] Commit and push the completed production-readiness changes.
