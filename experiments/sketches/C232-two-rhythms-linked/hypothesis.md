# C232 · Two rhythms, linked: design and expectations

Written before any code was run. Date: 2026-11-30. The third step towards synchronisation, as agreed with the owner:
C231's two rhythms, now with a supporting link between them.

## Setup (by hand: accepted crutches)

C231 exactly (two rhythms on separate places; each with its symbols held at 3 of its places; tiring 0.03, recovery 5%;
random starting points), plus **a link**: while X's own cell is on, it adds w to the support of Y's own cell, and the
other way round. A supporting link, not competition: nothing is excluded.

Settings: w = 0 (C231's baseline), 0.25, 0.5, 1, 2, both ways, at temperature 0.1; the same at temperature 0.001; and a
**one-way** link (X to Y only, w = 1) at 0.1. 50 runs × 4000 sweeps.

Measured as C231: **lock** (1 = a fixed offset, about 0 = any), **drift**, and where the offset ends up, by quarter of a
cycle; plus the average **period** and the share of time **both are on**. The bar from C231: lock about 0.30 and offsets
spread, at temperature 0.1.

## Expectations

- How the link would act: while X is on, Y's cell gets w more support. If Y is resting, it comes back on sooner (when its
  tiredness falls below 0.5 + w instead of 0.5): **X switching on pulls Y on**. While both are on, each holds the other
  up, so both stay on longer.
- So with a strong enough link, the two fall into step: lock well above 0.3, offsets gathering near 0 (in step), and
  both on together most of the time; cycles longer.
- A threshold of link strength below which nothing happens (C221: support below the threshold is invisible).
- One-way: Y follows X (in step, Y slightly behind); X unaffected.
