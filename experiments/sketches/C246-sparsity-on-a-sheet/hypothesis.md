# C246 · Sparsity on a sheet: design and what might happen

Written before any code was run. Date: 2026-12-01. An exploration, the owner's: sparsity as **how many cells can be
active**, which ties it to competition, one of the elemental dynamics. Different kinds of sparsity may bring different
kinds of competition. This is the first and most obvious kind, with a global version beside it. (A first version of
C246 took "sparsity" to mean cells per memory; the owner set it aside and it was removed.)

## How sparsity was handled before

C216 to C237: one cell per symbol at each place, symbols at a place pushing each other off, so in practice one winner
per place; C222 varied sparsity by the number of symbols per place. C238 to C244: competition between symbols at a
place, any number of cells on within a column, no overall cap. C245 (the sheet): no competition and no cap at all,
which is likely why floods took up so much of its range.

## The change

C245's sheet, with a cap on active cells, in one of two ways:

- **Local (sparse and distributed)**: the sheet is cut into 8 × 8 tiles (64 tiles of 64 cells). In each tile, at most
  k free cells can be on: after every sweep, if more are on, only the k with the most open gates stay. k = 1, 2, 4, 8,
  16 (from 1.6% to 25% of each tile).
- **Global**: at most k free cells on across the whole sheet, the same shares: k = 64, 128, 256, 512, 1,024.
- **None**: C245, for comparison.

Held cells (the cue on the page) are outside the competition: they don't count towards a cap and are never switched
off. Ties are broken at random. The cap is applied by the code after each sweep: competition written as a rule, not run
as dynamics (as C223 and C239 did with "the s most driven cells win"); declared.

Everything else is C245's: this folder's own copies of the lab code and the sheet; 100 memories of 48 cells, local (in
a patch of radius 8) or scattered; gates within radius r opening at t = 0.5; temperature 0.25. Radius r = 2, 4, 8, 16
and 46 (the whole sheet).

## Readings (30 trials per setting)

From C245: the corner cue (the third of the memory nearest one of its cells, held 60 sweeps), recall of the rest (near
half, far half), spill (cells on outside the memory, in memory sizes), and the scattered cue (a random third), recall.
New: **precision**, the share of free cells on that belong to the memory (how well competition picks the memory's own
cells over others). Regimes by C245's rule as written for C246's first version (flood: spill of 2 memory-sizes or more;
floor: under 10% of the rest back; travels: near at least 10 points above far, or 12+ sweeps to nine tenths; otherwise
all at once), with its known blind spot (slow noise reads as travelling).

## What might happen (written down so surprises can be seen)

- Any cap should stop the floods from covering the sheet; whether the memory's cells or others win the slots is open.
- A local cap limits how much of a memory can be on in one tile: a local memory has about five cells per tile it
  touches, so k = 1 or 2 can't hold it whole, and completion may look partial by construction.
- A global cap leaves room anywhere, so a flood could still concentrate somewhere; a local cap spreads activity evenly.
  The two may pick different winners.
