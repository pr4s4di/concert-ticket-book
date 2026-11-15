# Contrast audit

Measured in Chromium against the rendered tokens (`getComputedStyle` on `:root`, converted
through canvas to sRGB) with the WCAG 2.x formula. Ratios are unrounded.

| Pair | Where | Ratio | Needs | Result |
|---|---|---|---|---|
| ink on paper | body copy | 13.88 | 4.5 | pass |
| ink-2 on paper | secondary copy | 7.88 | 4.5 | pass |
| ink-3 on paper | labels, captions | 5.15 | 4.5 | pass |
| ink-2 on paper-2 | footer, schedule band | 7.14 | 4.5 | pass |
| ink-3 on paper-2 | band captions | 4.66 | 4.5 | pass |
| red on paper | hero word, large display | 4.61 | 3.0 large / 4.5 normal | pass both |
| red-deep on paper | error text, links on hover | 6.48 | 4.5 | pass |
| paper on ink | price plate body | 13.88 | 4.5 | pass |
| paper at 75% on ink | price plate note | 8.39 | 4.5 | pass |
| paper at 55% on ink | seated/standing tag | 5.12 | 4.5 | pass |
| paper on red | primary button label | 4.61 | 4.5 | pass |
| paper on red-deep | button hover, selection mark | 6.48 | 4.5 | pass |
| ink-3 border on white-mixed input | field borders | >= 5.1 | 3.0 non-text | pass |

Notes

- The tightest pairing is the paper label on the red button at 4.61. The label is 15px
  semibold, so it is judged as normal text and passes; do not make that red lighter.
- Focus ring is `red-deep` at 6.48 against paper, above the 3:1 non-text minimum, and visible
  on input, button, link, row and summary focus targets.
- `ink-3` is the lightest text colour in the system and it only just clears AA on `paper-2`
  (4.66). Re-measure if it is used on `paper-3`.
