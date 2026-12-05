# C402 · Cells that fire together stick together: findings

C401's settled tissues and waves, with every pair of touching cells a spring whose rest length learns: in step, it shortens towards 0.7 of its start; out of step, it lengthens towards 1.3. 6,000 steps, one seed per tissue and arm. Readings in `out-all.txt`. Picture: `sheet.png` (tissue 2: θ 2 learn, θ 2 shuffled, θ 1 learn; start left, end right; starting links coloured by length change). Videos (not committed): `video-s2-t2-learn.mp4`, `video-s2-t1-learn.mp4`.

A first run was numerically unstable (cells flew apart; `pilot/out-all-unstable.txt`); the time step was cut to a quarter and each cell's move per step capped. That run is discarded.

## Readings (tissues 1, 2)

| Arm | Starting links, length now over start: inside the ring texture | on its boundary | elsewhere | Share of firing outside the ring texture, by third of the run |
|---|---|---|---|---|
| θ 2 learn | **0.58, 0.56** | **1.36, 1.35** | 0.97, 0.97 | 0.18 → 0.15; 0.16 → 0.16 |
| θ 2 shuffled | 1.21, 1.21 | 1.07, 1.08 | 1.08, 1.07 | 0.32 → 0.57; 0.28 → 0.56 |
| θ 2 none | 1.00, 1.00 | 1.00, 1.00 | 1.00, 1.00 | 0.14 → 0.20; 0.18 → 0.08 |
| θ 1 learn | 0.42, 0.41 | 0.72, 0.72 | 0.55, 0.53 | 0.66 → 0.66; 0.69 → 0.63 |

## Predictions
- **θ 2 learn: inside shortens ≥ 10%, boundary lengthens ≥ 10%, elsewhere < 3%: yes** (inside −42 to −44%, boundary +35 to +36%, elsewhere −3%, at the limit).
- **θ 2 shuffled: inside shortening less than half of learn: yes**, and in fact reversed: with timing broken, almost every firing counts as out of step, so the ring texture **swells** (+21%).
- **θ 2 none: nothing moves: yes** (cells moved a median 0.005 spacings).
- **θ 1 learn: a uniform shrink, inside and boundary within 3%: no.** All links shorten, but unevenly (inside −58%, elsewhere −45%, boundary −28%), and by eye the tissue **comes apart into separate bodies**: the module region with its neighbours in one clump, the lower region in another, the sparse outer cells left in a ring.
- **Feedback: θ 2 learn's share of firing outside the ring texture does not grow: yes** (0.15 to 0.18 throughout).

## By eye
- θ 2 learn: the conducting region condenses into a tight ball and pulls away from the tissue round it, held by long stretched links; the rest of the tissue stays as it was. The modules' own pattern inside the region (walls and centres) is squeezed out: it becomes one dense blob.
- θ 1 learn: waves keep sweeping the whole tissue while it contracts; boundaries between regions stretch where waves cross them unevenly, and the tissue splits along them into clumps by region.
- θ 2 none, tissue 2: firing rose sharply in the last third with nothing moving (possibly a self-sustaining loop; not examined).
