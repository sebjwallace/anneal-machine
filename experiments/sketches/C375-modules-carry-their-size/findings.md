# C375 · Do modules carry their own size? Findings

Six runs at w 1: 400, 800 and 1,600 cells, two seeds each. About 25 minutes on two cores (the 1,600-cell runs dominate). The 800-cell runs are this experiment's own (same code as C374, seeds offset by the cell count), not C374's.

## Readings

| Cells | Seed | Modules at commit → end | Per 100 cells (commit) | Core cells per module | Core in inner half (all cells) | Layered |
|---|---|---|---|---|---|---|
| 400 | 1 | 7 → 8 | 1.75 | 6.3 | 0.432 (0.375) | 1.00 |
| 400 | 2 | 5 → 7 | 1.25 | 8.4 | 0.286 (0.365) | 1.00 |
| 800 | 1 | 12 → 13 | 1.50 | 6.3 | 0.347 (0.405) | 0.92 |
| 800 | 2 | 10 → 9 | 1.25 | 8.0 | 0.300 (0.406) | 0.67 |
| 1,600 | 1 | 22 → 19 | 1.38 | 5.8 | 0.367 (0.426) | 0.90 |
| 1,600 | 2 | 22 → 26 | 1.38 | 6.3 | 0.403 (0.429) | 1.00 |

Middle cells per module (commit): about 22 at 800 cells, about 24 at 1,600.

## Predictions

- **Modules scale with cells, per 100 cells within 25% of about 1.5 at 400 and 1,600: yes** (1.25 to 1.75).
- **Core cells per module within 25% of about 7: yes** (5.8 to 8.4).
- **At 1,600, core share in the inner half within 0.1 of all cells': yes** (differences 0.06 and 0.03).
- **By eye, the larger tissue is the smaller one tiled further, not bigger units: yes** (`sheet.png`, drawn at one scale).
- **The named failure (patterning not finishing in a larger tissue): did not happen.**

## By eye
- Drawn at the same scale, the units are the same size in all three tissues; the 1,600-cell tissue simply holds about twice as many as the 800.
- At every size a few neighbouring units touch or join (one pair at 400, one or two at 800 and 1,600), and a thin ring of small spots forms along the edge; the end counts move by up to 4 from the commit counts for these reasons.
