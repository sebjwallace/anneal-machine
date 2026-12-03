# C390 · Inhibition that reaches: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlogs B-101, B-105. **Where it sits: exploratory.**

## Question

C389: inhibition limited to an inhibitory cell's own neighbours could not contain a wave at any strength; coverage and timing were the limit. Two remedies from brains:
- **Wide reach**: cortical inhibitory cells reach further than excitatory ones (a basket cell contacts cells across a wide patch). Here an inhibitory cell quietens every cell within H local hops.
- **A global brake**: diffuse modulatory systems act across the whole tissue. Here every cell's threshold rises with the share of the tissue that fired on the previous step.
Does either give **contained** activity: the pulse reaches its far targets, fewer than half the cells fire, and the tissue falls quiet?

## Design

C389's connectome (C388's, unchanged), cell model (threshold 1, one step active, 8 refractory), delayed fibres, start in the same unit.
- **Wide**: C389's sprinkled inhibitory cells (20% of non-centre cells), g 1 for 3 steps, reaching all cells within **H = 2** or **H = 3** local hops.
- **Brake**: no inhibitory cells; a cell fires if arriving weight ≥ 1 + β × (share of cells that fired on the previous step), β 5, 10, 20 (at β 10, 10% of the tissue firing raises the threshold to 2).
- Two tissues: 10 runs. A video of one contained run, wiring drawn (as C388's revised videos).

## Readings

C389's: ever fired, steps to 90%, first arrival at the other red units, cells firing in the last 50 steps, **contained**.

## Predictions

- Wide H 3: contained in both tissues. Wide H 2: fewer cells fire than in C389 (under 80%) but not always contained.
- Brake β 10: contained in both tissues; β 20 stops the pulse before any far unit is reached; β 5 floods (no containment).
- In every contained run, at least half of the far red units are reached.
