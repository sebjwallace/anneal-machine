# C433 · Partner swapping: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. Bond medium (B-125), after C432. **Lightweight**: 300 cells, standalone code.

## Question
C432: with fixed partners, sorting stops short (core and shell only 1.06 to 1.12). If each cell now and then **drops its farthest near partner and bonds to its nearest unbonded neighbour** (a gradual handover, no breaking threshold), can cells slip past each other so sorting goes further? And what does swapping do to the material (does it still spring back)?

## Design
- C432's medium and table (orange–orange pull 0.4, orange–blue 0.2, blue–blue 0.05); 6 near bonds and 4 distant bonds (within 0.3) per cell, all pulling; no holding bonds.
- **Swapping** (near bonds only): each step, each cell has a chance `rate` to swap: its bonded near partner that is farthest away is dropped, and it bonds to the nearest cell it is not bonded to, if that cell is closer than the dropped one. Distant bonds stay fixed.
- **Arms** (seeds 1, 2, 3): **none** (rate 0, as C432), **slow** (rate 1/200: about one swap per cell every 200 steps), **fast** (rate 1/20).
- Organise for 2,000 steps; then C432's squeeze (800 steps) and release (1,500).

## Readings
- Shell over core (blue cells' mean distance from the centre over orange cells'; random about 1.0), every 250 steps; swaps made; aspect before, squeezed, released, and kept.

## Predictions
- **none**: about 1.1 (as C432).
- **slow**: at least 1.25. **fast**: at least 1.35 (more swapping, more sorting).
- All arms still spring back after the squeeze (kept at most 0.3); fast squeezes further than none (a more fluid body).
