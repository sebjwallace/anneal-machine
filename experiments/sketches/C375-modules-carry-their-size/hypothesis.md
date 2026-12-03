# C375 · Do modules carry their own size? Design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-93. **Where it sits: objective.**

## Question

C374 made about a dozen repeated units in an 800-cell tissue. Brains grow by adding more copies of a module of roughly fixed size (more columns, not bigger columns). If the unit's size is set by the activator–inhibitor's spreads (counted in neighbours) and not by the tissue, a bigger tissue should get **more units of the same size**, and a smaller one fewer. Is that so?

## Design

C374's run unchanged except the final cell count: **400** and **1,600** cells (C374's 800-cell w 1 runs are the middle point; same code and parameters). Growth continues by clock to the cap; the spacing step starts 400 steps after the last division and runs 1,400 steps; roles commit then; the module program (w 1, the strength that kept units separate) runs 2,000 steps. Two seeds each.

## Readings

C374's, plus **cells per module** (all cells divided by modules, and the mean size of a unit's home territory) and **core cells per module**.

## Predictions

- Modules scale with cells: about 6, 12 (C374: 11, 13) and 24; modules per 100 cells within 25% of C374's (about 1.5) at both 400 and 1,600.
- Core cells per module within 25% of C374's (about 7) at both sizes: the unit keeps its size.
- At 1,600 cells, the core share in the inner half within 0.1 of all cells' share (spots through the bulk, not the edge).
- By eye: the 1,600-cell tissue looks like the 800-cell one, tiled further, not with bigger units.
- A way it can fail: the body's share-out (100 / N) changes tissue density with N, so spacing in neighbours stays the same but the reaction's 30 rounds a step may not finish patterning a larger tissue in 1,400 steps (named in advance).
