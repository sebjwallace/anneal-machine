# C387 · Local meets global: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlogs B-96, B-103, B-106. **Where it sits: exploratory.**

## Question

The owner: what does it look like when the local wiring (C385, C386) and the global wiring (C381 to C384) are combined? In a brain they plug into each other: long fibres leave from one layer and arrive in a specific layer of the target (the input layer), and the local circuit carries the signal on through the unit. Here: real routed fibres (C384) on top of column-like local wiring (C386's unlike-first), with fibres arriving on the target's **wall** (an input layer) or straight on its **centre**.

## Design

The frozen composite tissues. Local wiring: C386's unlike-first rule at reach 3 sp (one connected graph). Global wiring: C384's routed fibres (one prototype arm, matching contact), each a fibre from the source unit's centre cell nearest its start to:
- **wall ending**: the wall cell of the target unit nearest its end (within 3 sp; else the nearest centre cell);
- **centre ending**: the target's centre cell nearest its end.
A fibre is one edge (one hop), however long its route.

## Readings

- **Unit-to-unit hops**: for each pair of red units joined by a fibre, the fewest hops from any centre cell of the source to any centre cell of the target, through the combined graph; and the same through local wiring only.
- **Route through the input layer**: share of those shortest routes that pass a fibre ending on a wall cell then local edges into the centre.
- Whole-graph clustering and mean path length (as C386).

## Predictions

- Joined unit pairs: median centre-to-centre hops with fibres at most a quarter of local-only.
- Wall ending costs about one extra hop over centre ending (median at most 2 more).
- Clustering unchanged by either ending (within 0.01); mean path length within 5% between endings.
