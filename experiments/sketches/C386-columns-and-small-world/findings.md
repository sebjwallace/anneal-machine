# C386 · Columns and a small world: findings

Eight graphs (two composite tissues; touch or unlike-first local wiring at reach 3 sp; with or without C384's bundles), seconds each. All 1,600 cells form one connected graph in every case.

## Readings

| Tissue · rule · global | Local edges | Long edges | Centre–wall | Inside (red units) | Clustering | Mean path (hops) | σ |
|---|---|---|---|---|---|---|---|
| 1 · touch · local | 5,201 | 0 | 116 | 100% | 0.439 | 17.6 | 24.2 |
| 1 · touch · bundles | 5,201 | 41 | 116 | 96% | 0.437 | 12.6 | 33.4 |
| 1 · unlike · local | 5,405 | 0 | 466 | 100% | 0.446 | 17.0 | 24.0 |
| 1 · unlike · bundles | 5,405 | 41 | 466 | 97% | 0.444 | 12.1 | 33.3 |
| 2 · touch · local | 5,222 | 0 | 130 | 99% | 0.437 | 17.5 | 24.2 |
| 2 · touch · bundles | 5,222 | 32 | 130 | 96% | 0.436 | 12.5 | 33.4 |
| 2 · unlike · local | 5,434 | 0 | 538 | 99% | 0.445 | 16.8 | 24.1 |
| 2 · unlike · bundles | 5,434 | 32 | 538 | 97% | 0.443 | 11.9 | 33.5 |

(The 140 bundle connections from C384 collapse to 32 to 41 distinct cell-to-cell edges, because many connections from one unit join the same pair of cells.)

## Predictions

- **Unlike-first: centre–wall edges at least three times touch's, inside share at least 90%: yes** (4.0 and 4.1 times; 99 to 100%).
- **Bundles cut mean path length by at least 25%, clustering falls under 5%: yes** (28 to 29% shorter; clustering down by under 1%).
- **σ rises with bundles in every case: yes** (about 24 to 33).

## By eye (`sheet.png`)
- Touch: each red unit is a red centre mesh inside a yellow wall mesh. Unlike-first: the same units are dominated by orange centre–wall links running from the centre out to the wall, like spokes: the two layers of the unit are now wired to each other, the column-like circuit.
- At reach 3 sp under touch, neighbouring ring compartments connect to each other through white cross-unit links: the honeycomb becomes one lattice of circuits.
- The bundles (magenta) are drawn as straight lines between their end cells; their real paths run round the core (C384).
