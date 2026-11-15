# Concert Ticket Booking

Demo ticketing site for a fictional one-day concert, **SORE BERSAMA**, built for a client
walkthrough. Landing page, category selection with a seat plan, a validated registration
form, a simulated payment, and a confirmation with a ticket stub.

There is no backend. The whole flow runs in the browser: the registration draft and the
finished order live in `sessionStorage` for the current tab, and the NIK is only kept until
the payment step finishes.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run check        # asserts on the validation and pricing rules
npm run typecheck
npm run lint
npm run build
```

## Flow

1. `/` — when and where, the day's timetable, facilities (bazaar, shuttle bus, water refill,
   medical post), the price ladder, and the organiser contacts in the footer.
2. `/register` — seven categories (VIP, CAT 1 to CAT 5, Festival) with a top-down seat plan
   that highlights the chosen zone. The form collects full name, NIK, place and date of
   birth, WhatsApp number, email, address, and the rules checkbox.
3. `/payment` — order summary, three mock payment methods, a pay button carrying the exact
   total, and a pending state. Nothing is charged.
4. `/success` — order code, masked NIK, printable stub, copy-to-clipboard.

`/terms` holds the event rules the checkbox refers to.

## Stack

Next.js 16 (App Router, Turbopack, cache components), React 19, Tailwind 4 through the
`@tailwindcss/turbopack` loader, TypeScript strict. No UI library, no state library, no
animation library.

## Structure

```
app/            routes; page files are server components that render the client flows
components/     header, footer, step rail, seat map, tier list, ticket stub, three flows
lib/rules.ts    ticket catalogue, pricing, validation (pure, no imports)
lib/booking.ts  sessionStorage draft and order
lib/format.ts   IDR and date formatting
scripts/        check.mjs, assertions on lib/rules.ts
proxy.ts        per-request CSP nonce
docs/           design brief, plan, audit
```

## Notes for the demo

- Event details (name, date, venue, contacts, facilities, prices) are placeholders for the
  client demo. The footer says so, and the ticket stub is labelled as a sample.
- `/` links to Google Maps for the venue. Everything else stays on the site.
- All routes render dynamically because the CSP nonce is minted per request. `instant = false`
  in `app/layout.tsx` is the documented trade that allows it.
- No analytics, no third-party scripts. Fonts are self-hosted by `next/font`.
