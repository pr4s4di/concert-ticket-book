# Anti-slop audit

Mode: `after` (session override: "use anti-slop when the design is finished").
Scope: every route and shared component in this repo. Findings are numbered, cite the rule,
and record the fix that shipped.

## Findings

| # | Priority | Rule | Finding | Fix |
|---|---|---|---|---|
| 1 | HIGH | R-39 | Tier and payment rows used square selection marks. A square reads as multi-select, but the controls are exclusive radios. | Marks are now circles with a filled dot, the radio convention. The terms control stays a square checkbox. |
| 2 | HIGH | R-24 | The header carried a "Daftar" button on `/payment`, `/success` and `/terms`, where registering again competes with the flow. | Header reduced to wordmark plus event data. The CTA lives in the hero and the price plate, where it is the next action. |
| 3 | MEDIUM | R-05 / RHYTHM 3 | Three sections repeated the same left-heading / right-content split, so the declared rhythm was not visible. | Schedule became a ruled four-column strip, facilities a quieter ledger at a smaller heading size, the price plate full-width rows on the ink plate. |
| 4 | MEDIUM | R-39 | Tier rows are `<label>` wrappers, so `label[for]` did not match them and the cursor stayed default over a clickable row. | Base layer now includes `label:has(input:not([disabled]))`; measured `cursor: pointer` on the row. |
| 5 | MEDIUM | R-14 | On a 320px screen the price column squeezed the tier description into a narrow column of text. | Description spans the full row width under the name and price. |
| 6 | LOW | R-25 | The seated/standing tag on the ink plate sat at 5.12:1 at 11px, and the footer disclaimer at 4.66:1 at 12px. Legal, uncomfortable. | Tag raised to ~7.9:1, disclaimer to 13px at 7.14:1. Re-measured, see `contrast.md`. |
| 7 | LOW | R-31 | Perforation notches sat 1px off the dashed tear line. | `top`/`left`/`right` corrected to -8px so the notch centre sits on the line and on the card edge. |
| 8 | LOW | R-16 | "Beli tiket" style phrasing would be generic; the checkout button had to say what it charges. | Pay button reads the exact amount, `Bayar Rp 1.915.000`, per the payments guidance. |

## Purpose notes (R-31, one line each)

- Paper, ink, one vermilion: a printed gig poster has two plates, not five.
- Big Shoulders: condensed signage type is what a handbill is set in; it makes the stub believable.
- Familjen Grotesk: slightly irregular grotesque, reads as small-press print rather than a UI kit.
- Radius 0 everywhere except notches and radio dots: paper stock has crisp corners.
- Halftone block (one instance): the dot screen of the second plate, not a background pattern.
- Text shadow on the hero word: ink misregistration between two plates.
- Scroll reveals: draw the eye down a long landing; disabled under reduced motion.
- Light only: the identity is paper and one ink; a dark theme would be a different print run.

## Residual, documented, not fixed

- Big Shoulders has no font-override metrics in `next/font`, so no size-adjusted fallback is
  generated. A small reflow can occur on slow font loads.
- Event content (name, date, venue, contacts, facility details) is demo data for the client
  walkthrough. It is labelled in the footer and on the stub, not presented as verified fact.

## Process note

One CSS rule was renamed with an inline replace while the file was being authored. It was not
a feature added by a patch script, and no such script exists in the repo (`scripts/` holds only
`check.mjs`). All subsequent edits went through the normal edit path.

## Delivery gate

See the report in the hand-off message. Every item was re-run after the fixes above.
