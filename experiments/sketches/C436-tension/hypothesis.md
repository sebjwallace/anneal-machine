# C436 · Tension: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. The owner's idea: cells of one class **push each other away**, while fibers hold them together as a counterforce, coupled to a class with the opposite dynamic (pulling together), joined to it by sparse fibers; and more classes, all interconnected by forces and fibers. **Where it sits: exploratory, on the main line** (particle world plus the engine's fibers). Small: 400 cells, seconds per run.

## Engine
Fibers (C435) now also take `stiffnessBy[a][b]` (stiffness by kind pair). Genes without it are unchanged (checked). Here fibers form **at once** (formRate 1) between cells within 0.05 in the packed start, so even cells that push each other apart begin tied into a net; at most 6 per cell; they never break.

## Design (one run each per seed; 3,000 steps; no outside load: just watch)
- **contract**: one class (two kinds alike) whose cells pull together (the usual cohesion), fibers 50%.
- **expand**: one class whose cells **push each other apart** (a push reaching to 0.1), fibers 100%: a net under tension.
- **coupled**: orange pulls together (fibers 50% among orange); blue pushes apart (fibers 100% among blue); no forces between orange and blue; fibers 25% between them.
- **coupled, soft blue**: the same with blue's fibers softer (stiffness 8 instead of 30).
- **chain** (three classes, no fibers): each class pulls its own; orange and blue pull, blue and green pull, orange and green push. (A true chase needs one-way forces, which the engine does not have: every force here is mutual.)
- **chain, fibers**: the same with fibers 50% between every pair.
- All start as one packed, randomly mixed disc (radius 0.42). Seeds 1 and 2.

## Readings
Spread of each class (mean distance from its own centre); mixing (share of a cell's touching neighbours of another class); speed late in the run (still or moving); pieces; by eye.

## Expectations (loose)
- **expand**: swells into a larger, evenly spaced, taut net and stops.
- **coupled**: blue swells and orange gathers; orange clumps held inside a stretched blue net (like cells in a membrane), or orange pulled into a core with blue spread round it; softer blue spreads further.
- **chain**: three layers (orange, blue, green), blue between; with fibers, the layering is held back by the starting mix.
