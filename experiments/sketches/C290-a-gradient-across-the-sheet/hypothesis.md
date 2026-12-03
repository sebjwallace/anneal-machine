# C290 · A gradient across the sheet: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Backlog B-31, the owner's choice. Frontiers F-01
and F-02.

**Where it sits: exploratory.** It lays one setting out across space and watches. Nothing is sought.

## The question

Every substrate so far has had the same settings everywhere. C286 found that the self-balancing target acts as a dial
between quiet (clean, hard to light) and lively (responsive, echoing), and C287 that self-balancing gives a substrate a
life of its own at rest. **What happens when the target changes smoothly across the sheet, so that every temperament is
present at once, side by side, connected by the same bundles? Does each region behave as a whole sheet at its target
would? What forms where regions meet? Does activity move between them?**

## The substrate (no memories, no learning, no input)

C281 and C282's modules and bundles, unchanged: 4 × 4 fully wired modules, bundles of 6 needing 3 at levels 2 to 5,
t 0.5, most open gate, rivalry within 4 at β 1. Two wirings: **all bundles present** (p = 1, C281 Part 3's arm N, seed
4200001; relay all or nothing) and **p = 0.3** (inside C282's band, C282's wiring 0). Cells regulate their own sensitivity
(C275's self-balancing: rate 0.01, speed 0.05, bound ±10), starting from zero offsets on a cleared sheet. **Temperature
0.3.** 6,000 sweeps.

## The gradient (chosen beforehand)

The target depends only on a cell's column x: it rises linearly from **0.01** at x = 0 to **0.1** at x = 32 and falls back
to 0.01 at x = 63 (up and back, so the wrapping sheet has no seam). Because bundles are hierarchical, a module's long
links reach across half the sheet or more, so regions of every target are wired together.

**Controls:** the same substrate with a uniform target of **0.01, 0.03, 0.055, 0.08 and 0.1** everywhere: what each
region would do on its own. Every run starts from the same cleared sheet and seed.

## The arithmetic, done beforehand

- With nothing on, every cell is below any positive target, so offsets fall at about 0.05 × target per sweep: at 0.1,
  0.005 per sweep (from 0 to −3 in about 600 sweeps); at 0.01, 0.0005 (−3 takes 6,000 sweeps). A resting cell's best
  margin is −3 (a bundle gate) or −7.5 (a block gate); noise at 0.3 starts lighting cells at margins near −2 (chance about
  0.1% per sweep per cell). So the high-target middle of the sheet should wake within several hundred sweeps, the
  low-target edges barely, on their own.
- Once the middle wakes, lit modules there send bundles across the sheet, including into the quiet edges. A quiet edge
  cell lit from outside runs above its tiny target, so its offset rises fast (0.05 × (0.5 − 0.01) per sweep while lit):
  the edges should defend themselves, becoming very hard to light. So the edges may end up quieter than a uniform 0.01
  sheet, with high offsets, and the middle may lose some of its input.
- Each cell regulates only itself, so on average a region should settle near its own target, if it can. Whether the
  middle can (its own activity might be pulled down by rivalry from nowhere, or up by relay) is open.

## Readings

Every 100 sweeps, per 8-column strip (8 strips; strips 0 and 7 at the edges, 3 and 4 in the middle): share of cells on,
mean offset, modules lit. Per run: each strip's mean share on over the last 3,000 sweeps against its target and against
the uniform control at the nearest target; how strips' activity moves together (correlation between neighbouring strips
and between middle and edge); activations of modules per strip; whether activity travels (a module lighting in one strip
followed within 5 sweeps by modules lighting in its bundle targets in other strips, counted per strip pair: traffic).

## What counts as "something emerging" (set beforehand, in general terms)

A strip behaving unlike the uniform sheet at its own target (driven, starved, defended); borders that differ from both
neighbours; activity travelling one way across the gradient (from lively to quiet, or the reverse); rhythms or waves
across strips; differences between the two wirings; anything else organised.

## What was given by hand

The substrate's crutches (see C281 and C282's disclosures); the gradient's shape and range; the uniform controls;
temperature 0.3; 6,000 sweeps; the strips as readings.

## What might happen

My guess: the middle wakes first and stays lively, the edges stay dark and raise their offsets high in response to
traffic from the middle, so the edges end up quieter than a uniform 0.01 sheet would be. Traffic runs mostly from middle
to edges and dies there. With p = 1 the middle may ignite in all-or-nothing bursts (the spaced pattern of lit modules),
with p = 0.3 more varied activity. The other possibility is that the middle's activity, spreading through bundles, keeps
the whole sheet near one level, washing the gradient out.
