# C408 · Pulses instead of charges: findings

A new minimal model: 600 cells of three types scattered at random in a packed disc; type-blind physics (personal-space push, mild short-range attraction); each type starts waves on its own channel; a cell reached by its own type's wave crawls towards where it came from. 4,000 steps after settling; seeds 1 and 2. Part 1 (crawl 0.1 for 5 steps) in `part1/`; Part 2 (crawl 0.5 for 10 steps, the fix) in `out-all.txt`. Picture: `sheet.png` (end states: no pulses; all relay, seeds 1 and 2; own relay, seeds 1 and 2; scrambled). Videos (not committed): `video-all-s1.mp4`, `video-own-s2.mp4`.

## Readings (Part 2)

| Arm | Sorting (0 chance, 1 all own type), start → end, seeds 1, 2 | Clumps per type at the end | Pieces |
|---|---|---|---|
| **all relay** | 0.03 → **0.83**; 0.00 → **0.85** | **1/1/1; 1/1/2** | 1, 1 |
| own relay | 0.03 → 0.30; 0.00 → 0.42 (still rising) | 13/16/12; 8/12/10 | 1, 1 |
| scrambled | 0.03 → 0.06; 0.00 → 0.10 | 17/18/16; 12/17/22 | **19, 24** |
| no pulses | 0.03 → 0.03; 0.00 → 0.00 | 23/24/21; 16/20/17 | 1, 1 |

Part 1: no arm changed (sorting within 0.01): the crawl was too weak to move cells past their neighbours in the packed tissue.

## Predictions
- **own: sorting at least 0.4, clumps ≤ 5 per type: partly** (0.30 and 0.42, still rising at the end; clumps 8 to 16).
- **all: rises, less than own (≥ 0.2): it rises far more than own**: complete sorting (0.83, 0.85), **one clump per type**: the tissue becomes three round domains joined in a clover. The prediction had the two relays the wrong way round.
- **scrambled, no pulses: below 0.1: yes** (0.06, 0.10; 0.03, 0.00).
- **One piece in every arm: no** for scrambled: crawling in fixed random directions tears the tissue into 19 to 24 pieces. The others stay whole.

## By eye
- all relay: waves of each colour sweep the whole tissue; each type's cells drift towards where its waves keep starting, which is where that type is densest; small groups merge into larger ones, and the three types end as three round lobes pressed together.
- own relay: waves only run through connected patches of a type, so patches tighten and merge slowly; the tissue becomes a patchwork that keeps coarsening.
