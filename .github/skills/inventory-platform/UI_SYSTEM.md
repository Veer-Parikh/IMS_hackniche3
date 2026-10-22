# StockPilot UI system

## Tokens

- Primary: `#2563EB`
- Action accent: `#EA580C`
- Canvas: `#F8FAFC`
- Surface: `#FFFFFF`
- Text: `#1E293B`
- Muted text: `#475569`
- Border: `#E2E8F0`
- Danger: `#DC2626`

Use semantic CSS variables instead of page-specific hex values.

## Layout

- Use a responsive app shell with a collapsible sidebar and a top utility bar.
- Start at mobile width, then enhance at `md`, `lg`, and `xl`.
- Use an 8px spacing rhythm and `max-width` content containers.
- Put dense tables inside an overflow wrapper or switch them to cards on small
  screens.

## Interaction and accessibility

- Use Lucide or another consistent vector icon family; never use emoji as
  structural icons.
- Icon-only buttons need an accessible label and at least a 44px hit target.
- Keep visible `:focus-visible` rings and do not rely on color alone for status.
- Respect `prefers-reduced-motion`.
- Keep operational actions explicit: show loading, success, and error states.

