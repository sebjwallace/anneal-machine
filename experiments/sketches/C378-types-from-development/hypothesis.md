# C378 · Types from development: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-96. **Where it sits: exploratory** (the owner: from here, explore wiring with ideas from biology, on settled tissue snapshots).

## Question

C377 dealt unit types by hand. In a brain, what a cell is (and so what it seeks) comes from development: where it sits in a gradient, or what its neighbours became. If types come from the tissue, the circuit's layout should follow the tissue's layout. Two mechanisms:
- **Position**: a signal made at one side of the tissue spreads through it, cell to cell, and fades. Each unit reads its level and takes a type by level (French flag): bands across the tissue.
- **Neighbours**: units inhibit their neighbouring units (lateral inhibition at the level of units, C364's rule); neighbouring units end up different, like a chequerboard.

## Design

C377's wiring on C375's settled 1,600-cell tissues (snapshots, fixed), reach 6 spacings, with types from:
- **Position, 2 types and 3 types**: source cells are those in the 10% of the tissue's width at one side (the left); the signal relaxes on the cell graph (neighbours within 1.6 sp; spread 0.5 towards the neighbour mean, loss 0.002 per round, sources held at 1; 3,000 rounds). A unit's level is the mean over its core cells. Thresholds at e^−1.5 (2 types) or e^−1 and e^−2 (3 types), set by hand (equal widths in distance for an exponential fall).
- **Neighbours, 2 types**: each unit has a state relaxing to 1/(1 + (10 I)^4) at rate 0.05, I the mean state of its neighbouring units (centres within 1.5 times the mean nearest-unit distance), 2,000 rounds from 0.1 with 1% noise; type A where the state is above 0.5.
Wiring rules: pairs (A↔B) for 2 types, cycle (A→B→C→A) for 3 types. Two tissues: 6 runs.

## Readings

C377's (connected, specificity, chance, top two, two-way pairs), plus **type layout** (position: units' types against their x order; neighbours: share of nearest-unit pairs of unlike type, chance about 50%) and **wire length** (straight distance of each connection, in spacings), per link kind for the cycle.

## Predictions

- Position gives bands: types ordered across the tissue in every run. Neighbours: at least 70% of nearest-unit pairs unlike.
- Specificity stays at least 80% for pairs (both mechanisms) and 70% for the cycle.
- Neighbours + pairs gives the **shortest** wiring (median length lower than position + pairs): every unit has a partner next door.
- Position + cycle: A→B and B→C links short (next band), C→A long (across the tissue): median C→A length at least twice the others. The same rule table makes a chain with a long return loop, because of where types sit.
