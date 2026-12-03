# C385 · Wiring inside units: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-103. **Where it sits: exploratory.**

## Question

From global to local (the owner). Brains wire locally cell by cell, over a few cell widths, mostly by overlap (Peters' rule: cells that touch connect), shaped by a few rules about which cell types pair. Inside a cortical column, layers connect to each other. On the composite tissue: does touch plus a small **role table** keep local wiring **inside units** (a red unit's centre and wall; a ring compartment's cells), with no unit identity anywhere in the rules?

## Design

C381's frozen composite tissues (both). Roles: **centre** (inner red layer, filled-cells minority sub-kind), **wall** (inner red layer, majority sub-kind), **ring** (core cells, by sub-kind), and **other** (outer layers, cap). Units as C381 (centre clusters; ring clusters); a wall cell belongs to the unit whose centre cell is nearest within 3 sp (else none).
- Each cell reaches a radius r and connects (undirected) to its **6 nearest eligible cells** within r (a budget, as cells have limited synapses).
- **Touch only**: any cell is eligible.
- **Role table**: centre–centre, centre–wall, and ring–ring of the same sub-kind are eligible; wall–wall is eligible; nothing else (outer layers stay unwired).
- Reach r: 1.5 sp and 3 sp. Two tissues × two rules × two reaches: 8 runs.

## Readings

Over edges between cells that belong to units:
- **Inside share**: share of edges joining two cells of the same unit.
- **Modularity** Q of the cell graph with units as communities (cells in units only).
- **Clustering coefficient** (mean over cells with at least two neighbours).
- Edge counts by kind (centre–centre, centre–wall, wall–wall, ring–ring, cross-unit).

## Predictions

- The role table raises the inside share by at least 0.15 over touch only, at both reaches.
- Longer reach lowers the inside share under both rules.
- Modularity Q at least 0.5 with the role table at 1.5 sp.
- Most cross-unit edges under the table are wall–wall (walls of neighbouring units touch).
