# C406 · Wiring by pulses: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. Backlog B-111 (and B-96 wiring). **Where it sits: exploratory.**

## Question

C405: with a separate channel per source, the 7 module sources' waves reach every cell, and a cell's arrival times locate it to within 2 spacings for 93% of cells. The owner's idea: pulses as a code that wiring can follow. Can a growth tip find a named target by moving towards where the arrival times it hears match the target's, with no chemical trail and nothing laid down for it?

## Design

- **Pulses**: C405's channels arm (settled tissue 2, fixed; touching neighbours; 7 module centres beating on their own periods). Each cell's **arrival delay** for each source is measured from the waves (time from a source's beat to the cell firing in that channel, median over beats in 1,000 steps).
- **Targets** are named by their arrival delays: the median over the target unit's cells. Targets: the other 6 modules and the 24 ring compartments (which are not sources).
- **Growth tips** start at a random centre cell of each module and move one touching cell per step: to the neighbour whose delays are closest to the target's (sum of squared differences), only if closer than where it stands; otherwise it stops. Limit 200 steps. Success: the tip reaches a cell of the target unit.
- **Arms**: **7 sources**; **3 sources** (only 3 of the modules beat, chosen at random: is the code rich enough?); **random walk** (a tip steps to a random neighbour, same 200-step limit).
- 7 starts × 30 targets = 210 tries per arm (180 for 3 sources' targets, as in 7). One tissue.

## Readings
- **Success** (share of tries reaching the target), separately for module and ring targets.
- **Path length** over the shortest path (in steps through touching cells), for successes.
- Where tips stop when they fail. A picture of all the wires, coloured by start.

## Predictions
- **7 sources**: at least 80% success; median path at most 1.3 times the shortest.
- **3 sources**: lower success than 7 (below 60%): fewer sources give an ambiguous code with more dead ends.
- **Random walk**: below 20%.
