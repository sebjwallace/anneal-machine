# C350 · Polar alignment: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-87. **Where it sits: exploratory.**

## Question

The owner's version of polarity: the closer two particles' headings agree, the stronger their relationship: full when both face the same way, half at 90° apart, none when they face opposite ways. C348's
alignment was two-lobed (cos²): facing the same way and opposite ways counted alike. Here g(Δ) = (1 + cos(Δ − φ)) / 2, Δ = θ_i − θ_j: φ 0° is the owner's rule; φ 180° the reverse (opposites attract).

## Design

C348's code and world (C346's rosettes: own kind +1 from 0.035 to 0.1, other kinds +0.05 from 0.1 to 0.2; personal space; N 400; energy-derived forces and overdamped turning), with a one-sided factor option.
Arms (own-kind / cross-kind): **control** (none / none); **two-lobed parallel both** (C348's own-par-cross-par, for comparison); **polar own** (polar 0° / none); **polar both** (polar 0° / polar 0°); **polar own,
cross opposite** (polar 0° / polar 180°). Seeds 1 to 4; 20 runs, cap 3,000.

## Arithmetic

- Alignment gates a pull without giving it a direction (C348): shapes should stay rosette-like; only texture changes.
- Polar own: each petal points one way (two-lobed allowed half its members to point the opposite way along the same line). Polar both: a whole body points one way. Cross opposite: neighbouring petals point
  opposite ways; with four kinds and only "same" or "opposite" available, kinds across a ring are frustrated (as C348's perpendicular case).
- Expected cost: polar factors fade more gradually (half effect at 90°), so turning is slower; settling may take longer.

## Readings

1. **Line order** (as C348): mean cos 2Δ over close own-kind pairs (1 = all along one line, either way).
2. **Direction order** (new): mean cos Δ over close own-kind pairs (1 = all pointing the same way; 0 for a line with half reversed).
3. **Cross direction**: mean cos Δ over cross-kind pairs within 0.06 (+1 same way, −1 opposite).
4. Bodies, empty share, settling, energy; pictures with a dot at each particle's front.

## Predictions

- Shapes: bodies within ±1 of the control in at least 3 of 4 seeds per arm.
- Two-lobed parallel: line order at least 0.9, direction order under 0.5 (lines with mixed directions). Polar own and polar both: direction order at least 0.8.
- Polar both: cross direction at least 0.8. Cross opposite: cross direction at most −0.3.
- Energy falls in every run; at least 3 of 4 settle per arm.
