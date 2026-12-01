# C259 · Heat that spreads: design and what might happen

Written before any code was run. Date: 2026-12-01. An exploration from physics, the owner's choice: so far temperature
has been one fixed number for the whole substrate. In physics heat is a field: produced somewhere, spreading to
neighbours, cooling by flowing away. Here strain produces heat where it happens, the heat spreads over the sheet and
fades, and each cell's own temperature (how noisy it is) follows the heat where it sits. This is close to the owner's
parked idea that strain sits in one place and heat propagates out from it. Nothing is aimed at a result.

## The change

A **heat field** over the sheet, one value per cell, starting at 0. After each sweep:

1. **produced**: every strained cell (called by its memory and refused by a rival nearby, C255) adds 1 to its heat;
2. **spreads**: every cell moves a share D = 0.2 of the way towards the average heat of its four neighbours (up, down,
   left, right; the sheet wraps);
3. **cools**: every cell loses a share c = 0.1 of its heat.

Each cell's temperature is 0.25 + k × its heat; k = 0 is no heat (C255). Added to this folder's own copy of the gated
substrate as a per-cell temperature (tested); the field itself lives in `run.js`.

## Setup

C255's sheet and competition (this folder's own copies): 100 local memories of 48 cells, gates within r = 4 (t 0.5),
local inhibition between non-partners within r (β = 1), no tiring, no cap. 200 sweeps, 16 trials. k = 0, 0.5, 1, 2.

- **Part A, two fronts meeting** (C255's Part B): two overlapping memories cued from opposite corners. At r = 4 they
  stopped short of each other, with strain gathered towards the line between them.
- **Part B, one front** (C255's Part A): one memory, corner held; inhibition halved its front at r = 4, with a few strained
  cells.

Strain, and so heat production, is read for cells within 16 of the cued memories (beyond that nothing is on to refuse
anything); declared, to keep the run short.

## Readings

Part A: each memory's facing half recalled; the stretch between them held by the first, the second, or neither; strain
(cells, averaged over the last 50 sweeps); heat: its total, and how close it sits to the midpoint between the two
memories (heat-weighted distance), against the active cells; and **churn**: how often cells near the midpoint switch, per
sweep, against cells elsewhere in the two memories.

Part B: recall near and far; spill; strain; total heat.

## What might happen (written down so surprises can be seen)

Heat should pool where strain is, along the boundary between the two fronts, and raise churn there. That could let the
fronts reorganise (one advancing, the two mixing, the empty stretch filling) or just keep the boundary restless. It
might also melt parts of the memories near the boundary. In Part B, heat around the stalled front might let it advance,
or dissolve it.
