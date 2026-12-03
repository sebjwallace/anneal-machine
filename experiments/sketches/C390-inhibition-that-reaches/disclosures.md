# C390 · Disclosures

## Crutches carried in
C389's (C388's connectome, cell model, delayed fibres, start, sprinkled 20% inhibitory cells by seed). **Added**: inhibition reaching all cells within H local hops (g 1, 3 steps); a global brake (threshold 1 + β × share fired on the previous step).

## Part 2
Graded inputs (every link weight × 0.35, inhibition × 0.35), added after Part 1. In Part 2 every run, including a control with no inhibition, died at once; the finding is that this wiring cannot carry a wave needing several coincident inputs. Part 1 and Part 2 outputs are in `part1/` and `part2/`.

## Places the code could be wrong
- The brake uses the previous step's share of firing cells; the starting burst (one unit) already counts, which is what switches the brake on at the start.
- The local wiring (budget 6) comes from C386 via C387 and C388; the density limit is a property of that budget, not of the cell model.
