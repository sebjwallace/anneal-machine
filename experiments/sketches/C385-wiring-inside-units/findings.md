# C385 · Wiring inside units: findings

Eight runs (two composite tissues; touch only and role table; reach 1.5 and 3 spacings), seconds each. 30 and 31 units (23 to 24 ring compartments and 7 red units per tissue).

## Readings

| Tissue · rule · reach | Edges | Inside units | Modularity | Clustering | Centre–centre / centre–wall / wall–wall | Cross-unit |
|---|---|---|---|---|---|---|
| 1 · touch · 1.5 | 3,667 | 94% | 0.89 | 0.37 | 477 / 72 / 176 | 113 |
| 1 · touch · 3 | 5,201 | 94% | 0.89 | 0.44 | 508 / 116 / 219 | 121 |
| 1 · table · 1.5 | 2,205 | 100% | 0.95 | 0.52 | 479 / 72 / 176 | 0 |
| 1 · table · 3 | 2,786 | 100% | 0.95 | 0.60 | 559 / 172 / 259 | 0 |
| 2 · touch · 1.5 | 3,637 | 93% | 0.88 | 0.38 | 467 / 80 / 237 | 155 |
| 2 · touch · 3 | 5,222 | 93% | 0.88 | 0.44 | 507 / 130 / 296 | 164 |
| 2 · table · 1.5 | 2,189 | 99% | 0.95 | 0.53 | 467 / 80 / 237 | 14 |
| 2 · table · 3 | 2,796 | 99% | 0.95 | 0.60 | 553 / 169 / 340 | 17 |

## Predictions

- **The role table raises the inside share by at least 0.15: no** (by 0.06: touch only is already 93 to 94% inside). Units are compact and tightly packed, so a cell's six nearest neighbours are almost all in its own unit: **geometry alone keeps local wiring inside units**.
- **Longer reach lowers the inside share: no** (unchanged). With a budget of six connections, the six nearest are filled before the reach matters; longer reach mainly adds centre–wall and wall–wall edges at the unit's edge.
- **Modularity at least 0.5 with the table at 1.5 sp: yes** (0.95).
- **Cross-unit edges under the table mostly wall–wall: yes in tissue 2** (all 14); tissue 1 had none.

## By eye (`zoom-s1-table-r3.png`)
- Each ring compartment is its own closed little network (cyan), and the honeycomb is a set of separate circuits.
- Each red unit is a dense red mesh of centre cells wrapped in a yellow wall mesh, with orange centre–wall links only at the interface between them.
- Wall cells too far from any centre to belong to a unit (grey) form a continuous mesh joining the red units round the ring: the walls are a shared border network, not part of any one unit.

## A finding not predicted
Like connects to like by default: centre cells wire mostly to centre cells (467 to 559 edges) and only a few to walls (72 to 172), because a cell's nearest neighbours are of its own kind. The "top to bottom" wiring of a column (between layers, here centre to wall) is rare under touch, and only the longer reach adds much of it.
