# C239 · Forming at scale: findings

Run: `PART=A node run.js` (about eight minutes) and `PART=B node run.js` (seconds); `node lab/test.js` first, eight
tests. Outputs in `out-A.txt` and `out-B.txt`. Deterministic. Design and expectations in hypothesis.md, written before
any code was run. Date: 2026-12-01. **Nothing was changed after the run.**

**Accepted crutches:** "the s most driven cells in a column win" is competition written as a rule (as in C223); forming
once per experience; each experience shown once, in a random order; the page holds whole columns; strengths, θ, T and
exclusion set by hand (C238's values, exclusion by cell). The "fewest bonds" arm is the code reading how used a cell is:
a reference, not a candidate for the substrate.

**The lab substrate** is C238's, copied into this folder, with one change: bonds can be added while cells are on (forming
with the page held). A new test checks that support still matches a full recount when bonds are added that way.

## In short

When the substrate chooses each whole's cells itself, the result depends entirely on whether a cell **feels its own
strain**.

- **Plain forming collapses.** Reusing whatever is already supported, every sum ends up on the same few cells of each
  column, and the substrate is back to one cell per digit: 25% right on the ordinary sums, 2 to 7% on the clock sums,
  whatever the column size.
- **Forming with strain felt by the cell gives every whole fresh cells**, exactly as the code's "fewest bonds" reference
  does, and does better than random everywhere: **100% right with no strays** wherever the columns have room, where
  random choice made 95 to 97%. When columns run out of room, it spreads the reuse more evenly than chance and still
  beats random (for example 80% against 66% at 1,600 sums).
- **C223's balance holds on the new substrate:** strain felt separates similar experiences up to three shared places of
  six and merges them from four. Plain forming merges anything that shares even one place.

The cell of its own, which C238 showed isn't needed as a separate cell, comes back in a new form: **a substrate that
feels strain while forming gives each whole cells of its own, by itself.**

## Part A: sums

Right answers (and strays, the result cells in wrong digits the page alone calls).

| Sums | K | random | plain | strain felt | fewest bonds (reference) |
|---|---|---|---|---|---|
| ordinary, 55 | 16 | 66% (4.4) | 27% (17.1) | 80% (2.4) | 81% (2.4) |
| | 32 | 88% (2.2) | 27% | 98% (0.2) | 98% (0.2) |
| | 64 | 97% (1.1) | 25% | **100% (0)** | 100% (0) |
| | 128 | 97% (0.6) | 25% | 100% (0) | 100% (0) |
| clock, 400 | 32 | 61% (9.4) | 5% (76) | 72% (6.3) | 69% (6.4) |
| | 64 | 84% (4.7) | 5% | 93% (1.6) | 93% (1.6) |
| | 128 | 94% (2.2) | 7% | **100% (0)** | 100% (0) |
| | 256 | 97% (1.2) | 5% | 100% (0) | 100% (0) |
| clock, 1,600 | 64 | 66% (9.9) | 2% (156) | 80% (6.5) | 76% (6.4) |
| | 128 | 88% (5.0) | 3% | 94% (1.7) | 94% (1.7) |
| | 256 | 95% (2.5) | 2% | **100% (0)** | 100% (0) |

**Plain forming collapses, and not for the reason predicted.** I expected plain to behave like random, because no stored
sum shares two places with a new one. That was wrong. The page holds a digit's whole column, so the cells earlier sums
already use in that column are all on, and they are bonded to each other (each sum's cells in one column are bonded
together). Each of them has support s − 1 = 3 from its own column-mates, more than any fresh cell. So plain forming
picks them again, every time: 75 to 98% of cells are never used, and every sum shares the same four cells per column.
That is one cell per digit again, with C217's result (17 to 156 strays per question).

**Strain felt picks fresh cells.** A used cell has the same support from its column-mates, but its partners at the other
places belong to other sums and are refused by the page (8 or more refused for each other sum it belongs to, against 3 support), so it loses. A fresh
cell has neither. Every choice the felt arm made matched the fewest-bonds reference wherever there was room, as
predicted. Strays vanish once every sum can have its own cells: K at least s times the number of sums sharing a column
(40 for the ordinary sums' busiest column, 80 for clock 400, 160 for clock 1,600).

**Under pressure, strain felt still beats chance.** When columns are too small, every cell must serve several sums. Felt
forming then chooses the least contradicted cells, which spreads use evenly (no unused cells, against 7% unused at
random), and that cuts strays to about a third in the middle range (1.6 against 4.7 at clock 400, K = 64). At the tightest settings it
was a few points ahead of the fewest-bonds reference too (72% against 69%, 80% against 76%). That may be noise; I
didn't test it further.

**The cost.** With strain-felt forming and enough room, the substrate is exact at three places × s cells per sum: 30,720
cells for 1,600 sums at 100%, about 19 cells per sum, where random choice needed the same cells for 95% (C238). Fewer
cells cost accuracy gently (94% with a quarter of the cells shared).

## Part B: similar experiences (C223's balance)

Overlap: in the shared columns, the share of the second experience's cells that are the first's (chance 6%). In every
row, overlap was either 0% or 100% across all 300 pairs.

| Shared places | random | plain | strain felt | fewest bonds |
|---|---|---|---|---|
| 1 of 6 | 6% | **100% (merged)** | 0% | 0% |
| 2 of 6 | 6% | 100% | 0% | 0% |
| 3 of 6 | 6% | 100% | **0%** | 0% |
| 4 of 6 | 6% | 100% | **100% (merged)** | 0% |
| 5 of 6 | 6% | 100% | 100% | 0% |

**The balance holds, and its boundary is where C223 found it.** A first-experience cell in a shared column has support
from its column-mates (3) and from its partners in the other shared columns (4 each), and is refused by its partners in
the differing places (4 each). That is positive from four shared places (3 + 12 − 8) and negative at three (3 + 8 − 12).
So strain felt separates up to three of six shared and recognises the same thing from four. In C223 the switch was
graded (82% at four); here it is a clean switch, because every pair sees the same numbers and nothing random enters the
choice. The prediction for plain (merging from two places) was off by one, for the same column-mate reason as Part A:
plain merges anything that shares a single symbol.

**Separation is now better than chance, not just a little below it.** Random choice already gives near-chance overlap in
a 64-cell column (6%). Strain felt gives 0% below the boundary: the second experience is steered off the first's cells
entirely.

## What it means

- **Forming at scale needs strain.** Without it, completion applied to forming (reuse what is supported) undoes the
  benefit of large columns entirely. This confirms C219 and C223 on the new substrate, and more strongly: at scale,
  plain forming isn't a bit worse, it collapses.
- **Strain-felt forming is a way for the substrate to give each whole cells of its own**, and to choose them better
  than chance: zero strays with enough cells, fewer under pressure. That makes C238's cell cost a design choice (how many
  cells you give the substrate) rather than a gamble on chance overlap.
- **The trade-off from C238 gets sharper.** C238 found that a wrong whole strains its neighbours only through cells
  shared by chance. Strain-felt forming removes that sharing whenever there is room. A substrate formed this way will be
  exact, and almost entirely blind to a wrong whole unless something contradicts it directly. That wasn't measured here;
  it is the clearest next question on strain.
- **The column-mates finding is worth keeping in mind.** Because a whole's cells within one column are bonded to each
  other, a page that switches a whole column on wakes every whole that column is part of. That is what made plain
  forming collapse. It may matter for completion and waking too, which are next on the list to re-check.

## What was given by hand (how much to trust it)

The winner-take-the-top-s rule and its tie-breaking; forming once per experience; the page holding whole columns
(probably the most consequential choice here, given the column-mates effect); random experiences in Part B; sums in
Part A. Strain felt is the code reading support and refused partners off the substrate's state; the substrate doing it
as dynamics (C223 showed one way: strain lowering a cell's drive) isn't tested here.

## Open

- Does a substrate formed with strain felt still notice a wrong whole it isn't directly contradicted on?
- A page that writes only some cells of a column (bringing its own context) instead of the whole column.
- Forming run as dynamics rather than a top-s rule.
