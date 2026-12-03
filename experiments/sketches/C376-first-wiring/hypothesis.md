# C376 · First wiring: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-93 (new thread: wiring). **Where it sits: objective** (the owner's aim: modularity with wiring between modules).

## Question

The simplest wiring there is: each repeated unit sends out growing tips that follow a signal given off by the other units' cores, leaving a trail. What wiring comes **for free** from gradients alone: which units end up connected, how straight are the paths, do threads cross? This is a baseline to measure every later wiring idea against.

## Design

- **Tissue**: C375's settled 1,600-cell tissues (w 1, seeds 1 and 2), fixed: the threads do not move cells (that comes later). Units are core clusters of at least 3 core cells (linked within 1.5 spacings); C375's spacing sp 0.0082.
- **Signal**: each core cell gives off a signal falling as exp(−d / ℓ), straight-line distance (not yet spreading through the tissue cell by cell). A unit's field is the sum over its core cells.
- **Tips**: each unit sends **3 tips** from its centroid, initial headings 120° apart, rotated at random. Each step a tip moves 0.5 sp along a heading that turns towards: the gradient of the **other** units' summed field, minus the gradient of **its own** unit's field (it is pushed away from home, as axons are), with persistence (the new heading is 0.7 old + 0.3 new) and a little noise (±10°). A tip may not leave the tissue (it must stay within 2 sp of a cell; a blocked step turns it 30°). It **connects** when it comes within 1 sp of another unit's core cell. Iteration limit: 600 steps per tip.
- Arms: signal reach **ℓ 3 sp** (short) and **ℓ 8 sp** (long). Two tissues each: 4 runs.

## Readings

- Share of tips that connect.
- **Target rank**: for each connection, the target's rank among all units by distance from the source (1 = nearest).
- **Tortuosity**: path length over straight distance, for connections.
- **Graph**: distinct connected unit pairs; share of units with at least one connection; share of pairs connected both ways.
- **Crossings**: pairs of connected threads that cross.

## Predictions

- At least 70% of tips connect at both reaches.
- Most connections go to near units: at least 80% to ranks 1 to 3 (a local mesh), at both reaches.
- Long reach makes paths straighter than short reach (median tortuosity lower), because the gradient is felt from further away.
- Short reach leaves more tips wandering (lower connection share) where neighbours are beyond the signal's reach.
- Few crossings (under 10% of thread pairs that share a neighbourhood).
