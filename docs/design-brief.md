# Design Brief — SORE BERSAMA (Concert Ticket Booking)

**Design Read:** a concert ticketing site for Indonesian ticket buyers on phones, in a
printed-gig-poster language, dial ENERGY 3 / RHYTHM 3 / MOTION 2.

## Audience and job

One job: pick a ticket category, hand over identity data, get a confirmation. The buyer is
on a phone, outdoors, deciding between categories by price and view. The landing page has to
answer "when, where, what is there, how much" before asking for anything.

## Register

Brand on the landing, product on the flow. The same artefact carries both: a ticket stub.

## Aesthetic direction

**Printed gig poster.** Bone paper stock, one ink (warm near-black), one accent ink
(vermilion), halftone dots, perforations, serial numbers, condensed signage type. Nothing
glows, nothing is glass, nothing floats. The page should look like it came off a press, not
off a dashboard.

## The unforgettable thing

The hero ticket stub: a rotated, perforated artefact with a serial number, barcode bars and
the show data set in condensed type, overprinted on the headline. It is the thing a client
screenshots, and it is the same shape reused as the order summary on payment and success.

## Colour

| Role | Value | Use |
|---|---|---|
| paper | `oklch(0.945 0.013 85)` | page surface |
| paper-2 | `oklch(0.912 0.017 82)` | recessed band |
| ink | `oklch(0.245 0.017 55)` | text, the inverted price plate |
| ink-2 | `oklch(0.40 0.018 55)` | secondary text |
| ink-3 | `oklch(0.50 0.02 55)` | labels, input borders |
| red | `oklch(0.545 0.185 30)` | accent: selection, one CTA, the price plate rule |
| red-deep | `oklch(0.465 0.165 30)` | small red text, focus ring |

Commitment level: restrained-plus. One accent at the moments that matter (selected ticket,
primary CTA, error state), never as a page-wide wash.

Verified pairings are recorded in `docs/audit/contrast.md` (measured from computed colors in
the browser, not eyeballed).

## Typography

- **Big Shoulders** (display): condensed signage. Reason: a gig poster is set in condensed
  wood/metal type; this face is the closest free equivalent and it makes the ticket stub
  believable. Not Space Grotesk, not Inter.
- **Familjen Grotesk** (body): a grotesque with slightly irregular curves. Reason: it reads
  like small press print rather than a UI kit.
- Prices and times use tabular figures instead of a mono face, because tabular numerals do
  the job without borrowing terminal costume.

## Composition

Asymmetric. Hero is 1.15 / 0.85 split with the stub overhanging the column. Sections vary:
an editorial two-column, a ruled ledger list, then a full ink plate for the price ladder.
No section repeats the previous one's shape. Whitespace is the separator; there are no cards
except the physical ticket.

## Motion

MOTION 2: one hero print-in on load, section reveals via CSS scroll-driven timelines where
supported, a zone highlight on the seat plan, and a real pending state on payment. All of it
stops under `prefers-reduced-motion: reduce`. No loops, no parallax, no scroll-jacking.

## Theme

Fixed light. Reason: the identity is paper stock and one ink. A dark mode would be a second
print run, not the same artefact, and no user has asked for it. Recorded here so the choice
is a decision rather than an omission.

## Content honesty

The event (name, date, venue, contacts, prices, facilities) is demo content supplied for the
client demo, and the footer says so. No statistics, no testimonials, no "trusted by", no
invented crowd numbers, no claims about data security.
