# C491 · Creases between units: findings

Date: 2026-12-06. Data: `out-all.txt`, `out-form.txt`, `out-pieces.txt`, `sheet-s1.png`, `sheet-s2.png` (kind above, territory below), `video-creases-between-units.mp4` (seed 1).

| rim push | pieces of 10+ cells, s1 / s2 | first split | units | solidity | contacts | form, by eye |
|---|---|---|---|---|---|---|
| −0.03 | 1 / 1 | none | 5 / 4 | 0.89 / 0.95 | 9.3 / 9.5 | s1: a three-lobed body, each lobe a unit; s2: a rounder body with two shallow lobes |
| −0.05 | 1 / 1 | none | 5 / 3 | 0.87 / 0.87 | 8.8 / 14.1 | s1: **a cluster of five round lobes, each one unit, still joined**; s2: two or three pinched lobes |
| −0.07 | 2 / 3 | steps 83,000, 81,000 | 5 / 4 | 0.70 / 0.74 | 8.4 / 16.4 | the body comes apart late, into lobes joined by thin bridges or separate |
| (C490, −0.1) | 7 / 8 | 41,450, 20,200 | 6 / 7 | 0.64 / 0.66 | 7.3 / 7.1 | separate one-unit pieces |
| (C490, no push) | 1 / 1 | none | 4 / 6 | 0.96 / 0.96 | 10.5 / 8.8 | one round body |

- **Lobes, yes: a weak push between units creases the body at its unit seams while it stays one piece.** At −0.05 in seed 1 the body is five round lobes clustered together, each lobe one unit with its own core and ring. At −0.03 it is a three-lobed body. Both stayed one piece to the end.
- **The change is graded, not abrupt.** No push: one round body. −0.03: shallow lobes. −0.05: deep lobes. −0.07: lobes that separate late (around step 80,000). −0.1: early splitting into many pieces. So the push sets how far units separate, and the risk of an all-or-nothing switch didn't happen.
- **The second seed lobes less deeply.** Seed 2 had fewer, bigger units (3 or 4), so fewer lobes. Its contacts reached 14 to 16 at −0.05 and −0.07: a squeeze inside its large units, where pulls within a unit sum over many cells.
- **Solidity understates the lobes.** Round lobes packed side by side leave only small notches between them, so solidity stays at 0.87 to 0.95 while the pictures show clear lobes. Contacts across seams fall (2.1 to 3.2 per seam cell) but there is no clean baseline for them. The lobes are judged by eye.

## In short
Forces with a per-unit job give lobed form. Pulls within units, plus a weak push between them, make a body of round lobes, one per unit, still joined; the strength of the push dials it from round, to lobed, to split. This is form from particle physics again (checkpoint 19's way), but organised by units the heartbeat makes as the body grows. The lobes are the units, bulging. The seams are where waves meet.
