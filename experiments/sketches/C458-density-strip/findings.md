# C458 · A sparse top on a dense bottom: findings

Date: 2026-12-05. Hypothesis in `hypothesis.md`. The plain layered strip (orange contracting on top, blue expanding below), the top layer spaced out with fewer cells. Part 1 (4,000 steps, `part1/`) curls were still growing, so Part 2 ran 12,000 steps; Part 2 is reported. Deterministic, one run each. Video `video-density-strip.mp4`; `still-start.png`, `still-end.png`.

## Readings (12,000 steps)

| arm | cells (orange + blue) | total turn | orange layer length, start → end | blue layer length, start → end | by eye |
|---|---|---|---|---|---|
| equal density (reference) | 132 + 132 | **-392** | 1.48 → **1.15** | 1.48 → 2.22 | both ends **rolled into scrolls**; the orange cells gather into a **dense knot at the centre of each scroll**, a thin orange thread between, the blue layer wrapped round |
| top 1.5x, fibers hold that spacing | 87 + 132 | -259 | 1.47 → **1.57** | 1.48 → 2.34 | hooks at both ends with small orange knots; the orange layer stays thin and spread along the strip |
| top 2x, fibers hold that spacing | 66 + 132 | -174 | 1.48 → **1.84** | 1.48 → 2.59 | a shallow U with hooked ends; the middle wobbles; orange cells spread thinly through the strip |
| top 1.5x, top fibers pull to normal spacing | 87 + 132 | **-395** | 1.47 → 1.17 | 1.48 → 2.21 | scrolls with orange knots, as the reference |
| top 2x, top fibers pull to normal spacing | 66 + 132 | -320 | 1.48 → 1.05 | 1.48 → 2.16 | scrolls at both ends and a **third bend**: the middle buckles down into a dip, a W |

All still creeping slowly at the end (2 to 4 degrees per 250 steps). Total turns past 360 mean a scroll wound more than once round.

## Against the expectations
- **Reference about -115 degrees: not met.** -392. Letting orange attraction reach 0.1 (needed so that the sparse cells could feel each other) was by far the biggest change in the experiment: orange cells gather into knots at the ends and roll them into scrolls.
- **Fibers hold the spacing: a bit more curl: not met, the opposite.** Less curl (-259, -174), and the orange layer ends **longer** than it started (1.57, 1.84): the expanding layer stretches the sparse top rather than the top pulling in.
- **Top fibers pull to normal spacing: much stronger curl, a full ring at 2x: not met.** At 1.5x the same as the reference (-395 against -392); at 2x less (-320). The orange layer shrinks about as much as the reference's (to 1.17 and 1.05, against 1.15).
- **Buckling or tearing of the sparse top: buckling met at 2x** (a middle dip with pulling fibers, a wobble with holding fibers); no tearing (fibers never break here).

## What this says
1. **A sparse contracting layer is a weak one.** Spacing the top out gives it fewer cells and fewer fibers per length, so it has less pull. The expanding layer then wins and stretches it, and the strip curls less. Room to contract doesn't help if there's little to contract with.
2. **Pre-stretching the sparse layer's fibers only brings it back to equal.** With top fibers set to the normal spacing, the sparse top pulls in as hard as the dense one did, but not harder: the curl matches the reference at 1.5x and falls short at 2x.
3. **What rolls the strip is the contracting layer gathering into knots.** In every strongly curled strip the orange cells collect into dense knots at the ends, and the ends roll up round them like scrolls (fern fiddleheads). That needs enough orange cells, and attraction that reaches far enough.
4. **Too sparse, and the layer buckles instead of curling evenly.** At 2x, the middle dips into an extra bend.
