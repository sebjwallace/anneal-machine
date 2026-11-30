# C231 · Two rhythms, unlinked: design and expectations

Written before any code was run. Date: 2026-11-30. The second step towards synchronisation, as agreed with the owner:
before any link, how do two rhythms behave side by side with nothing between them?

## Setup (by hand: accepted crutches)

Two copies of C230's rhythm, X and Y, in the same substrate but on **separate places** (X on six places, Y on six
others), so nothing links them: no shared cells, no exclusion between them. Each: its symbols held at 3 of its places, the
other 3 free; its own cell tires while on and recovers while off. Each starts at a random point in its cycle (a random
tiredness, on or off at random).

Settings: the same beat (tiring 0.03, recovery 5%) at temperatures 0.001, 0.1, 0.2; and different beats (X tiring 0.03,
Y 0.035) at temperature 0.1. 50 runs × 4000 sweeps.

## Measures

The **phase** of each: how far through its current cycle it is (0 at switching on, rising to 1 at the next switching
on). At every switch-on of X, Y's phase is read. Two numbers per run:
- **lock**: how consistent that reading is over the run (1 if Y is always at the same point of its cycle when X switches
  on; about 0 if anywhere);
- **drift**: how far the phase difference moves from the first quarter of the run to the last.

## Expectations

- Same beat, almost no noise: each keeps the offset it started with (lock near 1 in each run, but a different offset in
  every run): no coupling, nothing pulls them together or apart.
- Same beat with noise: the offset wanders (noise jitters each beat independently), so lock falls and drift grows with
  temperature.
- Different beats: the offset slides steadily (Y gains on X each cycle), so lock is low: **beating**.
- In no setting do they fall into step, because nothing links them. Any apparent preference for an offset would be a sign
  of a link I haven't seen (for example, through the update order).
