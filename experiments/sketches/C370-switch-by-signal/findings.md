# C370 · Switch by signal: findings

Four runs at w 3 (plain: spots core; swapped: rings core, spots cap; two seeds), about a minute each. λ 0.358 to 0.363. A cell switched when at least 5 of its 6 nearest were of its own region (checked every 50 steps after step 1,600) and stayed switched.

## Readings

| Run | Integrity | Layout (0 / 1 / 2 / 3) | Sorting, switched cells (0 / 1 / 2 / 3) | Switched | Border cells switched |
|---|---|---|---|---|---|
| plain s1 | 0.684 | 0.115 / 0.106 / 0.168 / 0.134 | 0.27 / 0.67 / 0.35 / 0.13 | 0.733 | 0.579 |
| plain s2 | 0.695 | 0.115 / 0.104 / 0.169 / 0.134 | 0.24 / 0.65 / 0.34 / 0.12 | 0.740 | 0.581 |
| swapped s1 | 0.799 | 0.128 / 0.055 / 0.208 / 0.125 | 0.28 / 0.53 / 0.56 / 0.28 | 0.836 | 0.699 |
| swapped s2 | 0.797 | 0.128 / 0.058 / 0.209 / 0.128 | 0.24 / 0.53 / 0.51 / 0.25 | 0.830 | 0.681 |

Matching clock arms: C368 w 3 integrity 0.84, 0.86, core radius 0.108; C369 w 3 swapped integrity 0.89, 0.89.

## Predictions

- **Share switched 0.5 to 0.9: yes** (0.73 to 0.84). **Border cells under 0.3: no** (0.58 to 0.70).
- **Plain: core radius at most 0.09: no** (0.104, 0.106 against the clock's 0.108). The core still breaks into islands.
- **Layout rank order kept in at least 3 of 4: no, 2 of 4.** Plain keeps it; swapped has the fragile middle pair swapped (by 0.003 and 0.0003).
- **Integrity at least the clock arm's in all 4: no, lower in all 4** (by 0.09 to 0.18).

## By eye

- Unswitched cells (dimmed on the right) are scattered through the body, between compartments, and are most of the thin green layer: a thin layer rarely gives a cell 5 of 6 own neighbours, so it hardly switches.
- A mixed population (some cells on texture, their neighbours not) tears more than all switching together: switched cells pull into compartments and squeeze unswitched ones out between them.
- Cells that switched while inside their region often end on a border later, because switching is permanent and the tissue rearranges after.
