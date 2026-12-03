# C370 · Switch by signal: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Continuous-development line (C368, C369). **Where it sits: objective.**

## Question

In C368 and C369 every cell switched to its texture at once, on the clock. Biology picks a cell's program from its surroundings. Here a cell switches only when its neighbourhood says it is **inside its own region**. Does that keep the region borders as plain body cells, hold the body's layout better, and spare a core that a strong island maker (spots) would otherwise break?

## Design

C369's run, with one change to the switch. At the last division (step 1,600) cells still get their sub-kind (asymmetric division) but do not switch. From then on, every 50 steps, each unswitched cell looks at its six nearest neighbours: if at least 5 are of its own region it switches, and stays switched (commitment). Texture forces act only between two switched cells of the same region, as before.

Arms, all at w 3: **signal, swapped** (rings core, spots cap; compare C369 w 3 swap) and **signal, plain** (spots core; compare C368 w 3). Two seeds each: 4 runs.

## Readings

C368's (integrity, layout, sorting among switched cells, end/peak speed) plus the **share switched** at the end, and the share switched among cells that touch another region (any of six nearest from another region).

## Predictions

- Share switched between 0.5 and 0.9; among border cells, under 0.3.
- Signal, plain: the core holds better than C368 w 3: core mean radius at most 0.09 in both seeds (C368 w 3: 0.108; control 0.075).
- Layout rank order (control: 1, 0, 3, 2) kept in at least 3 of 4.
- Integrity at least that of the matching clock arm, in all 4.
