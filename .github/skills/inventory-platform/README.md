# StockPilot project skills

This folder is the source of truth for agents working on StockPilot, the
hackathon inventory platform. Read `PROJECT_CONTEXT.md`, `DECISIONS.md`, and
`IMPLEMENTATION_TRACKER.md` before making product changes.

## Agent operating rules

- Prefer real API/database data over mock data, and label unavoidable demo data.
- Never put secrets, API keys, service credentials, or JWT signing material in
  frontend code.
- Preserve the two product roles: warehouse admin and shop owner.
- Keep the UI usable at mobile widths, keyboard accessible, and visually
  consistent with `UI_SYSTEM.md`.
- Make changes small, testable, and observable with explicit error logging.
- Do not claim a feature is real when it only writes to localStorage or uses
  mocked data.

