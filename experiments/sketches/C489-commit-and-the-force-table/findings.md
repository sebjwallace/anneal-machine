# C489 · Commit, then the force table: findings

Date: 2026-12-06. Data: `out-all.txt`, `out-form.txt` (from `analyse.py`), `sheet-s1.png`, `sheet-s2.png` (kind above, territory below), `video-commit-and-the-force-table.mp4` (seed 2).

| arm | kind switches per cell per 10k steps | committed | units | contacts | form |
|---|---|---|---|---|---|
| commit | 0.037 / 0.036 | 0.99 | 6 / 6 | 6.0 / 6.1 | C486's lobed body with arms (solidity 0.85, 0.83) |
| commit + table | 0.084 / 0.094 | 1.00 | 2 / 5 | **46 / 49** | crushed: one dense disc of rim inside a middle ring; cores pushed out as separate clumps |
| table, no commit | **2.3 / 2.4** | 0 | 2 / 2 | **48 / 48** | the same: a crushed disc, cores ejected |

- **Commitment settles the kinds.**
  - With commitment, cells switch kind about 0.04 times per 10,000 steps; nearly all are committed by the end.
  - Without it, under the table, cells switch about 2.4 times per 10,000 steps (the bubbling the owner saw).
  - Units and form stay as C486: 6 units of about 100 cells, a lobed body with arms. Commitment alone answers the bubbling.
- **The force table took the body over, and destroyed the units.** In both table arms and both seeds:
  - **It sorted the whole body by kind, not each unit.** Rim and middle cells gathered into one disc, rim inside and a middle ring around it (the ladder of reach placed short-reach kinds inward as designed, but across the whole body, not per unit). Units fell from 6 to 2 to 5.
  - **The rim pushed the cores out.** Core–rim is a push (−0.3). With rim the majority and gathered in one place, the cores were expelled into separate clumps around the body.
  - **It crushed the body as it grew:** 46 to 49 contacts per cell at 600 cells, against 6 at the start of the pilot. The pilot only checked the starting density, at 40 cells.
- **Why the per-cell pull grew despite local reaches:** each cell's pull sums over every cell within a few reaches. Pulls draw cells closer, more cells come within reach, and the pull grows: a runaway that a 40-cell pilot couldn't show.

## In short
- Commitment fixes the bubbling. That half worked: kinds settle, units and form unchanged.
- The force table, at the strength chosen, overrode the heartbeat's plan. It sorted the whole body by kind into one disc, crushed it, and pushed the cores out.
- Bringing the particle physics back means giving it a **per-unit** job. Forces should act within a unit (or be too weak to move cells between units), and should hold density steady as the body grows. A body-wide sorting table undoes the units.
