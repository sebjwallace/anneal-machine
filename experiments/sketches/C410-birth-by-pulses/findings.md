# C410 · Birth by pulses: findings

C409's pulse paradigm (type-blind physics, one pulse channel per type, all relay, each type crawling towards its own type's pulses) on a tissue growing from 60 cells (20 per type) to 600. A cell divides after 6 waves of its trigger type. Seeds 1 and 2; 2,000 steps after reaching 600. Readings in `out-all.txt`. Picture: `sheet.png` (end states: own s1, s2; cycle s1, s2; random s1, s2). Videos (not committed): `video-own-s1.mp4`, `video-cycle-s1.mp4`.

## Readings

| Arm | Shares A/B/C at the end | Sorting | Pieces | Growth (steps to 600, s1, s2) |
|---|---|---|---|---|
| own (born on own pulses) | 23/23/53%; 30/40/30% | 0.78, 0.64 | 1, 1 | 3,043; 2,453 |
| cycle (A on B's, B on C's, C on A's) | 13/40/47%; 30/30/40% | 0.91, 0.79 | 1, 1 | 1,618; 2,877 |
| random (rate matched to own s1) | 32/32/37%; 30/34/36% | 0.83, 0.83 | 1, 1 | 2,946; 2,829 |

## How the tissue grows
With birth triggered by pulses, every cell of a type counts the same waves (every wave reaches every cell), so **all cells of a type divide on the same wave: growth comes in doublings**, a type's count jumping 20 → 40 → 80 → 160… (own s1: 60 cells until step 1,500, then 100, 120, 160, 220, 420, 600). The cap cuts the last doubling, so the final shares depend on which type's doubling came last. Random birth grows smoothly.

## Predictions
- **own: one type takes over (≥ 60%): no** (53% and 40%). The rich-get-richer effect is there in principle, but growth comes in whole-type doublings and the cap stops it before one type can run away.
- **cycle: no type above 50%: yes** (47%, 40%).
- **random: shares 25% to 42%: yes** (30% to 37%).
- **One piece and sorting ≥ 0.5 in every arm: yes** (one piece; sorting 0.64 to 0.91).

## By eye
- All arms end as three sorted lobes; with cycle (s1) the three lobes line up in a **chain** (A, B, C in a row) rather than a clover. Growth in the pulse-triggered arms is visibly in bursts: a whole colour suddenly swells.
