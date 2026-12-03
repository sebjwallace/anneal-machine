# C303 · Disclosures

## Crutches carried in

From C302: the given modules (block gates); the partner search for growth (an on cell within reach, picked by the code); the padding
cells so a long gate opens at 3 real sources; pruning by deletion; tiring; local inhibition.

## Crutches removed

**Self-balancing's target** (since C275 and C286), in the energy arms: no cell has a target level of activity. Offsets follow energy
directly.

## Crutches added

**The energy rule's constants**: supply (mapped), firing cost 0.02, upkeep 0.00005 per link, growth cost 0.05, and the excitability
scale (offset = k × (0.5 − energy)). The midpoint 0.5 of the energy scale and k are choices; the activity level is not. Energy is per
cell, with no sharing.

## Changed after the first run (disclosed)

- **Part 1 failed by design**: with k = 10 a full cell's offset (−5) was short of the ignition point and every energy arm stayed dark.
  **Part 2** changed only k, to 15 (a full cell at −7.5, a silent module's gate margin), from arithmetic written in
  `hypothesis-part2.md` before Part 2 ran. Part 1's outputs are kept (`out-e-*.txt` without the `-x15` suffix).
- Part 2's arithmetic predicted activity ≈ 7.5 × supply; it came out about 20 to 25 × supply (energy sat lower than predicted). The
  proportionality held; the factor did not.
- The combined picture `wiring-all.png` was made from the SVGs after the runs.

## Weak spots in the code and design

- **The damage test** runs both copies with the same random numbers; differences then spread through the noise (a cell's slightly
  different chance meets the same random number) and through local inhibition as well as through wiring. Its result can't be read as
  relay alone. Also, 30 sweeps from one moment of the running sheet, once per arm.
- **Territories** are read from the picture, not measured.
- **Low supply had not settled** (links still rising).
- One seed per arm; one setting per cost; the picture shows module pairs with 3 or more links only.
- The fixed-target arm reproduced C302 exactly, which checks the copied code but not the energy branch, which has no reference.
