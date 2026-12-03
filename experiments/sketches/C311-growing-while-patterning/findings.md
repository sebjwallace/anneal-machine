# C311 · Growing while patterning: findings

Run: `node run.js` (about 30 seconds). Deterministic. Design in hypothesis.md, written before the run code. Date: 2026-12-02. Backlog B-61.
**Where it sits: exploratory. Nothing was changed after the run, and no checks were added.**

## In short

**Growth made the front, and the segments were as clean as any so far. With the sheet growing at its right edge and the tip making the signal
that keeps clocks running, cells stopped ticking as the tip moved away from them, and the clocks froze into straight stripes whose width
followed the growth speed: 5.1 cells at a column per 20 steps (predicted 5), 8.9 at a column per 10 steps (predicted 10), straight (1.00 and
0.99) and the same in every seed (99.9% and 98.2%), with a band of still-ticking cells at the tip. Spots on a growing sheet were a different
story: growth made them form gradually, a few at a time as space was added, and made them a little more reproducible at middling growth
(field correlation between seeds 0.24, against −0.04 on the fixed sheet), but slow growth, which I expected to order them most, didn't (0.05).
Growth gave order along its own direction only; nothing anchored where spots sat up and down.**

**Part A · clocks with a front made by the tip** (started 4 columns wide; clocks started together, ±5%, coupled K 0.02):

| growth | predicted stripe width | stripes per row | width (CV) | straightness | agreement between seeds |
|---|---|---|---|---|---|
| a column every 20 steps | 5 | 12.0 | **5.1 (0.06)** | **1.00** | **99.9%** |
| a column every 10 steps | 10 | 7.0 | **8.9 (0.39)** | 0.99 | 98.2% |

(Read over the frozen columns, 0 to 58; the last 5 columns at the tip were still ticking.)

**Part B · spots on a sheet growing from 16 to 64 columns** (then 20,000 steps):

| growth | spots per seed | field correlation between seeds (thirds, first-grown → last) | spots in the same place | spots during growth, seed 1 (width:count) |
|---|---|---|---|---|
| fixed sheet (C306) | 30, 31, 31, 28, 29 | −0.04 (−0.01, −0.07, −0.04) | 17.1% | – |
| a column every 100 steps | 29, 27, 28, 28, 30 | 0.13 (0.09, 0.14, 0.15) | 28.1% | 24:1 32:1 40:1 48:8 56:14 |
| a column every 500 steps | 25, 26, 25, 26, 25 | **0.24** (0.17, 0.17, 0.38) | **38.2%** | 24:6 32:9 40:12 48:15 56:18 |
| a column every 2,000 steps | 26, 27, 27, 26, 26 | 0.05 (−0.05, 0.00, 0.20) | 22.5% | 24:8 32:12 40:16 48:18 56:21 |

Pictures: `part-a.png` (one seed per growth speed; still-ticking tip cells in orange), `part-b-fixed.png`, `part-b-100.png`, `part-b-500.png`,
`part-b-2000.png` (five seeds each), `part-b-growth-snapshots.png` (slow growth, seed 1, during growth; grey is not yet grown).

- **The front from growth works without a hand-made line.** The tip's short-range signal defines a band of running clocks that moves with the tip;
  cells leaving it stop. Width = growth speed × half a period, as in embryos (faster growth, longer segments).
- **Faster growth, less tidy segments**: at a column per 10 steps the widths varied more (CV 0.39 against 0.06), still straight.
- **Spots are added as the sheet grows**: at middle and slow growth the count rose steadily with width (6 at 24 columns to 18 at 56, middle growth); at
  fast growth almost none formed until near the end (the chemistry is slower than the growth), then many at once.
- **Fewer, more regular spots under growth**: 25 to 27 against 28 to 31 on the fixed sheet; the slow-growth pictures look more like rows of an even lattice
  (by eye, not measured).
- **Reproducibility rose only modestly and not with slowness**: best at the middle speed (0.24; 38% of spots in the same place), lowest at the slow one
  (0.05), its last-grown third the most reproducible (0.20).

## Reading it

**Why growth works for the clocks.** The tip is a moving organiser: its signal reaches about 4 cells, so "behind the tip" is a well-defined, moving place.
Clocks in step (started together, coupled, and new cells inheriting the tip's phase) are read by it as the tip passes. Every condition that made C309's and
C310's hand-made front work is still met, and the hand-made part is gone.

**Why growth orders spots only along one direction.** New tissue appears in a column at the edge, so each new spot forms next to the ones already there, at
the spacing the chemistry prefers: order in x. But nothing in the new column says where up and down a spot should sit: that still comes from the noise and from
the shape of the edge of the existing pattern, which itself came from noise. So growth turns a free pattern into an orderly lattice in kind, not into the same
lattice each time. Why the middle speed did best and the slowest didn't I can't say from this run; slow growth gives each new column the longest time to be
shaped by noise before the next arrives, which might undo order, but that's a guess.

## What it means (observations for the table)

- **A growing tip can make the front**: clocks freeze into straight, reproducible segments whose length is set by growth speed and clock period (5.1 cells
  predicted 5; 8.9 predicted 10).
- **Growth adds spots one by one at the growing edge**, making a more even lattice, but doesn't fix where they sit across the growth direction; reproducibility
  rises only modestly (best 0.24), not monotonically with slowness.

## Noted, not pursued

Spots on a growing sheet with an organiser along the growth axis (the cascade's horizontal boundaries) to anchor them up and down; the cascade's regions on a
growing sheet (scaling or adding); segments that become organisers; lattice regularity measured; growth speeds between 100 and 2,000 mapped; the clock's period
varied.
