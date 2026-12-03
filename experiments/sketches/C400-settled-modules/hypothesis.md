# C400 · Settled modules: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-107. **Where it sits: exploratory.**

## Question

The 2D try of C399's rules (`try-clock-in-2d`): rings bead up into round modules, but the field is loose and jostling, with gaps between modules and cores broken into clumps. The owner: what makes cells settle? Three changes, together:
1. **Borders glue to neighbouring segments' borders** (border–border across segments +0.2); the push (−0.3) acts only where a core meets another segment. Modules should separate yet stay packed, cores in a sheet of border.
2. **Maturation**: a frozen cell's mobility fades with time since freezing (halves every 1,000 steps).
3. **A clearer ranking inside a segment**: core–core 0.5, core–border 0.25, border–border 0.2.
Also, tail cells couple to the mean of all tail cells (one shared growth-zone clock), to stop the try's sectors and spirals.

## Design
The try's 2D growth (ring tail growing from radius 3 to 36 at 0.02 per step; front, clock, roles, identity by tick count), period 300, 4,000 steps after growth. Arms: **C399 rules** (push between all segments, no maturation, the try's adhesion) and **settle** (the three changes); both with the shared tail clock. One seed each (a try-scale run, about a minute).

## Readings
- **Pieces** (≥ 5 cells, contact 1.3): a packed sheet is 1 piece.
- **Core patches** (≥ 3 cells) and the share of cores touching no core of another segment (separate modules).
- **Settling**: mean distance moved by frozen cells over the last 1,000 steps.
- Picture and video.

## Predictions
- settle: 1 to 3 pieces (a sheet), against tens for C399 rules.
- settle: at least 80% of cores separate from other segments' cores.
- settle: frozen cells move less than a tenth as far as with C399 rules over the last 1,000 steps.
- By eye: round cores in a continuous border sheet, roughly in rings.

## Part 2 (written after Part 1, before running Part 2)

Part 1, settle: cores now one ball each inside their border, and the field is still (frozen cells moved 0.024 over the last 1,000 steps against 1.27 with C399 rules), but it is **not a sheet**: 77 pieces, as many as C399 rules (76). The push still acts wherever a core meets the next segment's border, and the next segment's core touches this segment's border early on, so the beads are pushed apart before borders can glue. One fix (arm **sheet**): the push acts only **core to core** across segments; every other contact across segments (core–border, border–border) glues at 0.2. Borders become a shared matrix between cores.
- Predictions: sheet: 1 to 3 pieces; ≥ 80% of cores separate from other segments' cores; frozen cells move less than a tenth as far as with C399 rules.
