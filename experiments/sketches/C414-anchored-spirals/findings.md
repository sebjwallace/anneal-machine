# C414 · Anchored spirals: findings

A catalogue gene with a staged signal section (`genes/sort-then-pulse.json`), expressed by the catalogue's engine with the signal layer through its per-step hook (C413's main-line route). Stage 1 (3,000 steps): each kind crawls towards its own kind's pulses (sorted arm) or does not move (unsorted arm). Stage 2 (4,000 steps): one shared excitable medium, kind 0 resting 8 and kind 1 resting 16; random starts for 2,000 steps, then none. Seeds 1 and 2. Readings in `out-all.txt`. Picture: `stills.png` (left: sorted s1 at the start of stage 2, two domains; right: unsorted s1, step 3,600 of stage 2, a wave circling a hole). Videos (not committed): `video-unsorted-s1.mp4` (all of stage 2), `video-sorted-s1.mp4` (first 800 steps of stage 2).

## Readings

| Arm | Sorting after stage 1 | Stage 2 activity after starts stop (of 2,000) | Mean firing cells, last 1,000 steps |
|---|---|---|---|
| sorted | 0.87, 0.89 | 10, 0 | 0, 0 |
| unsorted | −0.01, 0.02 | **2,000**, 44 | **89.6**, 0 |

## Predictions
- **Stage 1 sorting ≥ 0.6 (unsorted under 0.1): yes** (0.87, 0.89; −0.01, 0.02). Pulse-driven sorting works on the main line, in the engine.
- **Sorted: a self-sustaining spiral at the boundary in at least one seed: no** (10 and 0 steps). The tissue sorts into two halves, fast and slow, with one long straight boundary, and compacts; waves cross the boundary and die.
- **Unsorted: dies within 200 steps: no in seed 1**: activity kept going for all 2,000 steps (about 90 cells firing at a time); seed 2 died (44 steps).

## What kept going (unsorted s1)
The unsorted tissue (no crawling) left **holes** in itself: four or five cell-free gaps a few cells across. Waves **circle round the holes**: a wave front runs round a hole and comes back to where it started just as the cells there have recovered, so it keeps going on its own (re-entry anchored on an obstacle, as in heart tissue round a scar). The sorted tissue was pulled together by crawling and had no holes.

## By eye
- Sorted: two half-discs, teal (fast) and violet (slow); waves sweep across and die.
- Unsorted s1: one or two wave fronts endlessly rotating round the holes in the middle of the tissue.
