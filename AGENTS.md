<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Concert Ticket Booking

Demo ticketing site for the fictional concert SORE BERSAMA. No backend, no database.

## Commands

| Task | Command |
|------|---------|
| Dev server | `npm run dev` (port 3000) |
| Rules check | `npm run check` |
| Types | `npm run typecheck` |
| Lint | `npm run lint` |
| Build | `npm run build` |

## Conventions

- **Rules live in `lib/rules.ts`** and import nothing, so `scripts/check.mjs` can assert on
  them with plain node. Put every new validation or price rule there, then add a case to the
  script.
- **Page files stay server components** so each route keeps its own `metadata`; the
  interactive parts are `components/*-flow.tsx` client components.
- **`sessionStorage` only**, through `lib/booking.ts`. Read it with `useSessionValue`
  (`lib/use-session.ts`) so the server renders a loading state instead of throwing. Never
  keep the NIK past the payment step.
- **Design tokens** are in `@theme` in `app/globals.css`: paper / ink / red only. Use the
  `display`, `btn`, `input`, `field`, `link`, `stub`, `punch`, `tier-row` component classes
  instead of repeating utility stacks.
- **Copy is Indonesian**, sentence case, no em dashes.
- **Every route is dynamic** (nonce CSP in `proxy.ts`). `export const instant = false` in the
  root layout makes that explicit; do not remove it while the nonce CSP is in place.

## Pitfalls

- `proxy.ts`, not `middleware.ts` — that is the Next 16 name.
- Adding a cache to a page breaks the nonce CSP. Keep routes dynamic.
- The ticket stub uses `.punch` for the perforation; the notch position is tied to the 1px
  dashed line, so move `top`/`left` together if the stub padding changes.
- Contrast was measured against these tokens. If you change a colour, re-measure instead of
  eyeballing it; `docs/audit/contrast.md` has the pairs and the ratios.
