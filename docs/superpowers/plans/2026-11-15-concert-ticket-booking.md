# Concert Ticket Booking — Implementation Plan

> **For agentic workers:** Execute task by task. Each task ends with a runnable check.

**Goal:** A demo concert ticketing site: landing page, ticket registration with validated form, mock payment, and confirmation.

**Architecture:** Next.js 16 App Router, all data client-side. Pure rules in `lib/rules.ts` (validation + pricing) so they can be asserted from a plain node script. Route pages are server components that render client flows, so each route keeps its own metadata. No backend, no database: the registration draft and the finished order live in `sessionStorage` per tab.

**Tech Stack:** Next.js 16.4, React 19, Tailwind 4 (`@tailwindcss/turbopack`), TypeScript strict, Playwright-free verification (build + lint + node check script + real browser click-through).

**Spec:** `docs/design-brief.md`

## Global Constraints

- Event data is demo content: event name `SORE BERSAMA`, Saturday 22 May 2027, Lapangan Banteng Jakarta.
- Copy is Indonesian. No em dashes anywhere in UI text.
- Palette: paper (bone), ink (warm near-black), one accent (vermilion). No second accent.
- Type: Big Shoulders (display), Familjen Grotesk (body). No Inter/Geist.
- Fixed light theme, reason documented in the brief (printed poster identity).
- Every interactive control is native, keyboard reachable, and does something real.
- No fabricated statistics, testimonials, or trust claims.
- `prefers-reduced-motion` kills every non-essential animation.
- Mobile first: no horizontal scroll at 320px.

## File Structure

```
app/layout.tsx            root shell, fonts, metadata template, header, footer
app/page.tsx              landing (server)
app/globals.css           tokens, base layer, print texture, motion
app/register/page.tsx     server wrapper + metadata
app/payment/page.tsx      server wrapper + metadata
app/success/page.tsx      server wrapper + metadata
app/terms/page.tsx        event rules (server)
components/site-header.tsx
components/site-footer.tsx
components/step-rail.tsx
components/seat-map.tsx        SVG plan, aria-hidden, driven by the radio list
components/ticket-stub.tsx     hero artifact + order stub
components/register-flow.tsx   client: tier list + form + validation
components/payment-flow.tsx    client: summary + method + simulate
components/success-view.tsx    client: order + copy code
components/tier-list.tsx       client: radio group rows
lib/rules.ts              types, ticket catalog, validation, pricing (no imports)
lib/format.ts             IDR + date formatting
lib/booking.ts            sessionStorage draft/order read/write
scripts/check.mjs          asserts on lib/rules.ts
proxy.ts                   CSP nonce middleware (Next 16 name)
```

## Tasks

### Task 1: Tokens and type scale
- [ ] Write `globals.css` @theme tokens in OKLCH, base layer (cursor, focus-visible, selection, print texture), reveal keyframes behind `@supports` + `prefers-reduced-motion`.
- [ ] Load Big Shoulders + Familjen Grotesk in `app/layout.tsx`, set `<html lang="id">`.
- [ ] Check: `npm run build` exits 0 and fonts resolve.

### Task 2: Pure rules
- [ ] `lib/rules.ts`: `TIERS` catalog, `validateRegistration(draft)` returning `Partial<Record<FieldKey, string>>`, `total(price)`.
- [ ] `scripts/check.mjs`: assert valid draft passes, each bad field returns its message, total maths.
- [ ] Check: `node scripts/check.mjs` prints PASS.

### Task 3: Landing
- [ ] Header, hero with misregistered display type + ticket stub artifact, schedule, facilities ledger, price ladder on ink plate, footer with WhatsApp + email.
- [ ] Every in-page anchor resolves to a real section id.
- [ ] Check: sections visible at 320 / 768 / 1280.

### Task 4: Register
- [ ] Radio tier list (7 categories), SVG seat plan reflecting the selected zone, sticky summary.
- [ ] Form with 7 fields + terms checkbox, validate on submit, focus error summary, `aria-invalid` + `aria-describedby` wired.
- [ ] Check: submit empty → summary + messages, valid → `/payment` with draft stored.

### Task 5: Payment + success
- [ ] Summary stub, 3 methods, pay button carrying the exact total, processing state, order written, draft cleared.
- [ ] Success page: order code, masked NIK, copy button, empty state.
- [ ] Check: full happy path in a real browser, and direct visit to `/payment` with no draft shows the empty state.

### Task 6: Audit
- [ ] Anti-slop delivery gate, contrast measured from real computed colors, click-through recorded.
- [ ] `npm run lint`, `npm run build`, `node scripts/check.mjs`.

## Review Focus

- A user who opens `/payment` or `/success` directly (no draft): must see a way back, never a crash or blank page.
- NIK entered with spaces or dashes: rejected with a message that says what to type.
- Double click on the pay button: only one order is written.
- 320px viewport with a long address and a 7-row tier list: no horizontal scroll, no clipped labels.
- Keyboard only: tier radios reachable with arrows, error summary focusable, Escape-free flow.
