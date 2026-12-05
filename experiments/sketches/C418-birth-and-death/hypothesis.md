# C418 · Birth and death: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. Backlog B-121, B-120. **Where it sits: exploratory.** On the core mechanics (a catalogue gene expressed by the engine), with birth and death added through the engine's per-step hook.

## Question

The owner: patterns from the interplay of cell birth and death, orchestrated by pulses, the tissue's communication medium. In nature, growth at an edge with death behind it makes **fairy rings** (fungi), expanding rings of coral and lichen, and rings that break into arcs. Here: cells are born when they have room and enough waves have passed; they die after a lifespan counted in waves. What forms?

## Design

- **Gene** `genes/birth-and-death.json`: one kind, type-blind cohesion (C416's), up to 3,200 cells, a signal section (one shared channel, rest 8, fire on one firing neighbour; a wave started at a random living cell every 20 steps on average).
- **Birth**: a living cell with room (fewer than 5 touching living neighbours) divides after 4 waves have passed it since its last division (the daughter half a personal radius away, random direction).
- **Death**: a cell dies once a set number of waves has passed it since it was born (its lifespan, counted in waves).
- **Through the engine**: the engine works with a fixed set of cells, so unborn and dead cells are **parked** far away in the (wrapped) world, spaced beyond any force's reach; birth brings a parked cell to its parent, death sends a cell to the park. A box world of side 8; 300 living cells to start, in a small disc. 5,000 steps.
- **Arms** (seeds 1 and 2): **no death**; **lifespan 12 waves**; **lifespan 6 waves**; **random death** (each wave kills a living cell with chance 1/12: the same mean lifespan, not coordinated).

## Readings
- **Living cells** over time.
- **Ring index**: 1 − (living cells per area inside half the colony's radius ÷ living cells per area overall); 0 for a full disc, near 1 for a hollow ring.
- **Pieces** (at least 5 cells). Pictures over time, a video.

## Predictions
- **no death**: a full round colony (ring index under 0.2).
- **lifespan 12**: an expanding ring with a hollow centre (ring index at least 0.6), the population levelling off.
- **lifespan 6**: death outpaces birth: the colony dies out or shrinks below 20% of its peak.
- **random death**: a porous colony with holes throughout, no ring (index under 0.3).
