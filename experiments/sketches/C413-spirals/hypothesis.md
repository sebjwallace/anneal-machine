# C413 · Spirals: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. Backlog B-121, B-120. **Where it sits: exploratory.**

## Question

Towards patterns seen in nature: spiral waves (heart muscle, the Belousov–Zhabotinsky reaction, slime mould aggregation, where cells stream into spiral arms). Pulses come back in, and the owner asks that the work fit the main line (genome → expression engine → phenotype) rather than being an ad hoc model. Can pulses on a tissue expressed from a gene by the catalogue's engine form self-sustaining spirals, and can cells following those waves stream into spiral arms?

## Fitting the main line

- **Genome**: a gene file in the catalogue's format (`genes/spiral-medium.json`: kinds, count, personal space, pair terms), with a new **signal section** (per kind: resting time, start rate, response to waves; the relay rule; crawl strength). The force part is ordinary catalogue gene: type-blind short-range cohesion (C408's paradigm in the catalogue's units).
- **Expression engine**: the catalogue's own `engine.express`, unchanged in its physics; the signal section is run as a layer through the engine's existing per-step hook (`external`). One small engine change: an opt-in `noSettle` flag so expression runs all its steps (otherwise it stops once the physics settles, before pulses have run). The signal layer lives in this experiment for now; if it holds up it belongs in the engine.
- **Phenotype**: positions, kinds and activity, as returned.

## Design

- 1,500 cells, two kinds (750 each) scattered at random in a disc world (radius 0.75), one shared pulse channel (waves cancel where they meet; one excitable medium). Touching: within 1.4 × the personal radius. Fire on one firing neighbour; random starts at 2 × 10⁻⁵ per cell per step until step 2,000; 4,000 steps.
- **Arms** (seeds 1 and 2):
  - **uniform**: both kinds rest 8 steps.
  - **mixed**: kind 0 rests 8, kind 1 rests 16 (patchy recovery breaks waves).
  - **mixed + moving**: as mixed, and every cell crawls towards where each wave came from (C408's crawl, half the personal push).

## Readings
- **Self-sustained activity**: steps of activity after starts stop (2,000 possible); mean active cells in the last 1,000 steps.
- **Streaming** (moving arm): unevenness of cell density (coefficient of variation over squares of 0.1), start against end.
- Videos: activity (spirals) and cell positions.

## Predictions
- **uniform**: activity dies within 200 steps of starts stopping (C401: no self-sustained activity with one rest time).
- **mixed**: waves break on slow-recovering patches and curl into spirals: activity lasts all 2,000 steps in at least one of two seeds.
- **mixed + moving**: self-sustaining as mixed, and cells gather into streams: density unevenness at least 1.5 times its start.

## Part 2 (written after Part 1's first run, before any other)

Part 1 (mixed, seed 1): waves spread across the tissue (up to about 80 cells firing at once) but no spiral formed: activity stopped as soon as starts stopped. At one start every ~33 steps, each wave finds the tissue fully recovered; a wave can only break if it meets tissue that is partly recovered (the slow kind still resting, the fast kind ready). One fix: **starts five times as often (1 × 10⁻⁴ per cell per step, about one every 7 steps)**, in every arm, so waves often run into each other's recovering tails. Same arms and predictions.
