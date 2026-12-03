# C377 · Picking partners: findings

Eight runs (two C375 tissues; reach 4 and 8 spacings; pairs and cycle), seconds each. Every tip connected in every run.

## Readings

| Tissue · reach · scheme | Specificity | Chance | Top two units' share of arrivals | Pairs connected both ways |
|---|---|---|---|---|
| 1 · 4 · pairs | 91% | 40% | 30% | 13 of 31 |
| 1 · 8 · pairs | 97% | 49% | 46% | 9 of 30 |
| 2 · 4 · pairs | 91% | 50% | 19% | 16 of 45 |
| 2 · 8 · pairs | 87% | 50% | 42% | 5 of 50 |
| 1 · 4 · cycle | 98% | 37% | 32% | 1 of 37 |
| 1 · 8 · cycle | 90% | 39% | 39% | 0 of 34 |
| 2 · 4 · cycle | 72% | 37% | 15% | 8 of 54 |
| 2 · 8 · cycle | 78% | 35% | 23% | 3 of 56 |

Full lines: `out-all.txt`.

## Predictions

- **At least 70% connect: yes** (100% in all 8).
- **Pairs specificity at least 80% (chance about 50%): yes** (87 to 97% against 40 to 50%).
- **Cycle specificity at least 70% (chance about 33%): yes** (72 to 98% against 35 to 39%).
- **Long reach more specific than short: no, mixed** (higher in 2 of 4 comparisons). **Long reach more hub-like (top two over 40%): partly** (2 of 4: both pairs runs).
- **By eye, threads pass neighbours of the wrong type: yes** (`sheet-pairs.png`, `sheet-cycle.png`).

## By eye
- Threads skip the nearest units when they are the wrong type and travel on to the right one; the cycle's wiring is **directed**: A connects to B, B to C, C to A, and almost no pair connects both ways (0 to 8 two-way pairs, against 5 to 16 for the pairs scheme, where two-way links are expected).
- Wrong-type arrivals (white crosses) are mostly bumps into a wrong unit just next to the source, on the way out: contact, not choice.
- At short reach some tips cannot sense any unit of their sought type and wander along the tissue's edge before finding one: long detours.
