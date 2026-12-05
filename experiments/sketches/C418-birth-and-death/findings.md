# C418 · Birth and death: findings

A one-kind tissue (type-blind cohesion, a catalogue gene) expressed by the engine; through the engine's per-step hook, waves run on living cells (one started every 20 steps on average), cells divide after 4 waves if they have room (fewer than 5 touching living neighbours), and die after a lifespan counted in waves; unborn and dead cells are parked far away. 300 cells to start; 5,000 steps; seeds 1 and 2. Readings in `out-all.txt`. Picture: `sheet.png` (end states, cells coloured by age: young yellow, old violet). Videos (not committed): `video-life12-s1.mp4`, `video-life12-s2.mp4`.

## Readings

| Arm | Living at the end (peak) | Ring index | Pieces | By eye |
|---|---|---|---|---|
| no death | 2,216; 2,379 | −0.05, −0.05 | 1, 1 | a full round colony, old cells inside, young at the rim |
| lifespan 12 waves | 344 (382); 1,386 (1,386, still growing) | 0.14; −0.08 | 1, 1 | **s1: a ring with a hollow centre** (about 300 cells, steady); s2: a loose, porous, all-young colony that took off late and kept growing |
| lifespan 6 waves | 23 (343); 29 (348) | 0.13, 0.17 | 3, 3 | dwindles to small clumps |
| random death (mean 12 waves) | 240 (302); 351 (377) | −0.18, −0.23 | 1, 1 | ragged arcs and rings, holes, steady population |

## Predictions
- **no death: a full colony (ring index under 0.2): yes** (−0.05).
- **lifespan 12: an expanding ring with a hollow centre (ring index ≥ 0.6): partly.** In seed 1 the colony did become a **ring round a hollow centre** (by eye), but small and thick, so the ring index (inner half of the colony's radius) stayed at 0.14; it did not expand: births at the outer rim balance deaths. In seed 2 the tissue thinned until every cell had room; then every cell divided and the colony grew as a loose, all-young foam.
- **lifespan 6: dies out or below 20% of peak: yes** (23, 29 of about 345).
- **random death: porous, no ring (index under 0.3): yes by the reading** (−0.18, −0.23), but by eye random death also opened a central hole and left ragged rings and arcs.

## By eye
- With death, holes open where the oldest cells were (the middle); new cells are made where there is room, at the outer edge and round the holes. A ring forms when the outer rim's births keep pace with deaths; when the tissue thins enough, room appears everywhere and growth runs away.
