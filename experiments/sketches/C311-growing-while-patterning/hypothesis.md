# C311 · Growing while patterning: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Backlog B-61 (the owner's go-ahead). **Where it sits: exploratory.**

## The question

Real tissue grows as it patterns. Until now the sheet was fixed and, for the clocks, the front was a line moved by hand. **Part A: if the
sheet grows at one edge and the growing tip makes the signal that holds clocks running, does the front come from growth, and are segment
sizes set by growth speed and clock period? Part B: on a sheet that grows, do self-organised spots get inserted one by one in order, and does
that make their layout reproducible where on a fixed sheet it wasn't (C306: correlation −0.04)?**

## Growth

The sheet is 64 tall and starts narrow; it grows at its right edge by one column at a time (every G steps), the new column a copy of the current
right edge's cells (daughters of the tip inherit its state), up to 64 wide. Everything else as the chemistry lab: four-neighbour diffusion, nothing
leaking off the edges (the right edge moves).

## Part A · clocks and a front made by the tip

Clocks as C310 Part C: started together (phase 0), ±5% noise per cell, coupled to neighbours (K 0.02), period 200 steps. The tip (the right-most
column) makes a signal F (held at 1 there), which diffuses and decays with decay length 4 cells. A cell's clock runs while F is above **e⁻¹ (about
0.37)**; when F falls below that (the tip has moved on), the clock stops for good: the front is the line about 4 cells behind the tip, moving with
it. Identity: the half of the cycle frozen in (as C309). Start 4 columns wide. Arms: growth **every 20 steps** (0.05 columns a step, C309's front
speed) and **every 10 steps** (0.1). New tip cells inherit the tip's phase, frequency factor drawn fresh (their own noise).

## Part B · spots on a growing sheet

Schnakenberg as C306 (γ 1, spacing about 12 cells, ±5% per-cell rate noise, initial noise 0.01), running continuously while the sheet grows from 16
to 64 columns. New columns copy the edge's chemical state. Arms: a new column every **2,000**, **500** and **100** steps (slow, middle, fast), and the
fixed 64-wide sheet (C306's free condition, the reference). After growth ends, 20,000 more steps. 5 seeds each.

## Readings

Part A: stripes per row, width (mean, spread), straightness, agreement between seeds; predicted width = growth speed × period / 2. Part B: spots, their
spacing, **field correlation between seeds**, **spots in the same place** (within 3 cells, as C307), and, every so often during growth, the spot count
(how spots are added). Pictures: Part A's stripes (one seed per arm); Part B's final patterns (five seeds per arm) and snapshots during growth.

## The arithmetic, done beforehand

- **Part A.** The front moves with the tip, so at growth speed v the stripe pair is v × 200 cells: **5 cells per stripe at 0.05, 10 at 0.1** (14 and 7
  stripes across 64 columns, minus the starting 4). Clocks started together, coupled and inheriting the tip's phase: straight, reproducible stripes as in
  C310 Part C (straightness near 0.96, agreement over 90%). The tip's signal also sets how far behind the tip cells still tick: a 4-cell band of running
  clocks at the tip.
- **Part B.** Spots form over about 10 time units (2,000 steps at dt 0.005). At the slow growth (a column per 2,000 steps), a spot's worth of new tissue
  (12 columns) takes 24,000 steps: each new row of spots forms at the growing edge in the space just added, next to the spots already there, **so spots
  are laid down one column of spots at a time, positioned by their neighbours**: more ordered (a lattice) and more reproducible than on the fixed sheet.
  Fast growth (a column per 100 steps: 4,800 steps to grow) is quicker than spots form: closer to the fixed sheet. I expect field correlation between seeds
  to rise as growth slows, from about 0 (fast) towards 0.3 to 0.6 (slow), with the vertical positions in each new column still set partly by noise.

## What counts as "something emerging" (set beforehand, in general terms)

A front that comes from growth and segments of a size set by growth and clock; spots added in order, a layout that records growth, reproducible where the
fixed sheet's wasn't (or not).

## What might happen

As above; the open question is how much order slow growth gives the spots' vertical positions, since nothing along that axis is anchored.
