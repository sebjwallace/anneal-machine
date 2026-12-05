# C409 · Response tables: findings

C408's model (type-blind physics, three types A orange, B green, C blue at random, one pulse channel per type, every cell relaying), with a response table: for each type, towards (+1), away from (−1) or ignoring (0) each type's pulses. 4,000 steps. Readings in `out-all.txt` (named tables, seeds 1 and 2) and `out-random.txt` (12 random tables). Pictures: `named.png` (self s1, flee s1 and s2, chase s1 and s2, cycle s1, cycle + self s1), `random.png` (random 1 to 12; tables printed as [A's row, B's row, C's row], each row = response to A's, B's, C's pulses). Videos (not committed): `video-flee-s1.mp4`, `video-random6-s1.mp4`.

## Named tables

| Table | Sorting (s1, s2) | Pieces | Domain motion (last 1,000 steps) | Outcome by eye |
|---|---|---|---|---|
| self | 0.78, 0.70 | 1, 1 | 8.5, 7.2 | a clover (as C408) |
| flee (B away from A's) | 0.87, 0.94 | 12, 8 | 5.9, 12.1 | A and C as round bodies; B pushed out and broken into islands round them (s1), or a separate body (s2) |
| chase (A to own and B's; B to own, away from A's; C ignores) | 0.74, 0.68 | 19, 10 | 6.4, 5.4 | A a compact core; B and C scattered as small islands (s1), or B a ring round A's core (s2) |
| cycle (A to B's, B to C's, C to A's) | 0.05, 0.04 | 1, 1 | 3.7, 3.2 | stays mixed: a round blob, no sorting |
| cycle + self | 0.43, 0.31 | 1, 1 | 4.6, 7.8 | partial sorting: a core of one type, the others mixed round it |

## Random tables (12)
- **Core and shell** (one type in the middle, others round it, in one piece or nearly): random 2, 6, 7, 9, 12 (e.g. random 6: C, drawn to B's pulses, forms a core; A and B, mixed, form the shell).
- **A core with scattered islands**: random 3, 4, 8, 10.
- **Shattered** (mostly small islands): random 1, 5, 11.
- Sorting 0.34 to 0.88; most tables break the tissue into many pieces (4 to 38).

## Predictions
- **flee: B further from A than from C: half** (s1 yes, 4.3 against 2.3; s2 no, 5.7 against 6.4). B was pushed out, and broke away.
- **chase: domains keep moving (motion ≥ 3 × self's): no** (5.4 to 6.4 against 7.2 to 8.5). It settled into a core and islands.
- **cycle: sorting below 0.5: yes** (0.04 to 0.05); **domains moving: no** (3.2 to 3.7). The pulls cancel: it stays mixed and still.
- **cycle + self: sorts ≥ 0.5 and keeps moving: no** (0.31 to 0.43; no extra motion).
- **random: at least three kinds of outcome: yes** (core and shell, core with islands, shattered).

## By eye: what the entries do
- **Towards own (+1 on the diagonal)**: a type gathers into one compact body.
- **Away from own (−1 on the diagonal)**: a type spreads into small islands, often leaving the tissue.
- **Towards another's**: a type moves into or round the other: cores with shells.
- **Away from another's**: a type is pushed to the edge and often breaks off.
- No table here gave lasting motion (rotation or chasing): every run settled.
