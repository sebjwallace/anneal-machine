# C251 · Phases on a sheet: design and what might happen

Written before any code was run. Date: 2026-12-01. An exploration, the owner's idea: put the sheet's ingredients
together (neighbourhood radius, local sparsity, tiring) with several memories on at once, and watch how their activity
relates in time. The owner wonders whether different memories might be on concurrently at different phases, and
whether content could flip them between phases, and explicitly doesn't want that engineered in. Nothing here is built
to produce phases; the experiment combines ingredients that already exist and reads what happens.

## Setup

This folder's own copies of the lab code (C249's tiring) and the sheet. 100 local memories of 48 cells (patches of
radius 8), gates within radius r opening at t = 0.5, temperature 0.25. Each trial cues **four memories at once**: one
chosen at random and the three whose patches are nearest to it (so they can touch: share cells, compete in the same
tiles). Each has its corner third held throughout; the rest of each is free.

Three ingredients varied:

- **radius** r = 6 and 8 (C245's working band for local memories);
- **local cap** (C246): none, or k = 4, 8, 16 free cells per 8 × 8 tile, keeping the cells with the highest drive
  (gate margin less tiredness); applied by the code after each sweep, as before;
- **tiring** (C249): rate 0, 0.25 or 0.5, recovery ×0.95.

1,000 sweeps, read after 200; 8 trials per setting.

## Readings

For each pair of cued memories (six pairs per trial), from the share of each memory's free cells on over time:

- **in step**: correlation at lag 0 of 0.5 or more;
- **opposite**: correlation at lag 0 of −0.3 or less;
- **offset**: neither, but the strongest cross-correlation (within ±150 sweeps) is 0.5 or more at a lag of 5 or more:
  related, at a different phase;
- **unrelated**: otherwise (including memories that stay off or flat).

And: how many of the four are on at once (a memory counts as on with a quarter or more of its free cells on), on
average; each memory's share on.

These thresholds are fixed here, before running.

## What might happen (written down so surprises can be seen)

From C250: shared cells pull memories into step, competition pushes them to opposite phase, and unlinked memories keep
an offset. Neighbouring patches here share some cells and also compete in tiles under a cap, so all three may appear,
in different mixtures across the settings. Without tiring, nothing rises and falls, so there should be no phases at
all, only on or off. Whether anything else appears, I don't know.
