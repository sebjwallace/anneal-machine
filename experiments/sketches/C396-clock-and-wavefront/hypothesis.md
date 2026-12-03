# C396 · A clock lays down segments: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-107. **Where it sits: exploratory.**

## Question

Embryos lay down their repeated segments with a clock and a wavefront: cells oscillate together while the body grows from a tail; a front trailing the tail freezes each cell's clock where it stands, so each tick becomes one segment. We can make steady rhythms (C393, C395) and repeated modules by a pattern (C374, C375). Can a growing tissue lay down repeated segments by a clock, with segment length set by growth speed × clock period?

## Design

A new, minimal particle model (not C368's development), to isolate the mechanism:
- **Body**: particles in an open plane, unit cell size; short repulsion (d < 1) and short adhesion (1 to 1.6); overdamped. No global body force.
- **Tail (growth zone)**: a column of 6 tail cells moving steadily forward at v = 0.02 cells per step; each leaves a daughter behind it every time it has moved one cell length. 5,000 steps: a strand about 100 cells long and 6 wide.
- **Clock**: every cell has a phase advancing at its own rate (period T, each cell's rate varied ±10% at random) and pulled towards its neighbours' phases (coupling K). Daughters inherit their tail cell's phase.
- **Front**: tail cells make a signal; every other cell relaxes towards its neighbours' mean and decays (length scale about 5 cells). A cell whose signal falls below 0.05 (about 15 cells behind the tail) **freezes**: its phase stops for good.
- **Segments**: frozen cells in the first half of the cycle vs the second (as in the halves of a somite); a stripe is a connected patch of one half. 1,500 steps after growth stops, so the front finishes.
- **Arms**: T = 150, 300, 600 steps with coupling K = 0.05; **control**: T = 300, no coupling (K = 0). Seeds 1, 2.

## Readings
- **Wavelength**: distance along the strand between consecutive stripes of the same half (median), against v × T (3, 6, 12 cells).
- **Clean stripes**: share of stripes spanning the strand's full width; regularity (CV of stripe widths).
- Pictures (strand coloured by frozen phase) and a video of one growth.

## Predictions
- With coupling, regular stripes at every period: wavelength within 15% of v × T; at least 80% of stripes span the full width; CV of widths < 0.3.
- Doubling the period doubles the wavelength (ratio 1.8 to 2.2 between neighbouring arms).
- Without coupling, stripes are ragged: fewer than 50% span the full width (cells' rates differ by 10% and drift apart during the ~750 steps between birth and freezing).
