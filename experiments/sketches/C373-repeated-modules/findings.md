# C373 · Repeated modules: findings

Three parts, six runs each (control, w 1, w 3; two seeds), about seven minutes per batch. **The experiment failed at its first step: the spacing mechanism put every centre on the tissue's edge**, so no module was ever built inside the tissue. The module program was never really tested.

## Part 1 (as designed)
Spacing measured in the same step as the last division, while the tissue was in flux: sp 0.0039 (the settled tissue's is about 0.0082). Reach and role distances were therefore about half the intended size: 70 to 75 centres, every core a single cell, no modules.

## Part 2 (disclosed: measure spacing 400 steps after the last division)
sp 0.0082; 15 to 17 centres, spacing 5.7 to 5.9 sp, CV 0.009 to 0.025: by the numbers, a near-perfect regular spacing. Each core was still a single cell (the signal was scaled by the centre's own u, which sat near 0.6, so only the centre passed the core level).

## Part 3 (disclosed: a centre sends a full signal)
No change: still one cell per core. **The picture shows why: every centre sits on the outer edge of the tissue** (`part3/sheet.png`, white rings), evenly spaced round the rim. The interior is uniform rim cells. The very low CV was the spacing of points along a circle, not across a sheet.

## Why
Summed inhibition (Σ (1 − d/L) u) is weaker for cells with fewer neighbours, so edge cells escape inhibition and win. The pilot that chose g = 3 and L = 6 sp printed only counts and CV, and was never looked at; its 15 centres were almost certainly on the edge too.

## A second pilot (after the fact, not a part)
Mean-normalised inhibition with a steeper rule (Hill power 12, gain 4), on Part 3's control tissue (`pilot-after.js`): at reach 6 sp the tissue stays uniform (all undecided); at reach 4 sp, 62 high cells, **all on the edge again**. C364's finding stands: long-reach lateral inhibition is fragile; at long reach the tissue edge dominates.

## Predictions
- 12 to 18 centres, CV under 0.15: met by the numbers (Parts 2, 3) but meaningless: the centres are on the edge.
- Module count, sorting, size CV, layering: not testable (no modules).
