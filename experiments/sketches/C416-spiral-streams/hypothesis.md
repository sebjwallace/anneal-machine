# C416 · Spiral streams: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. Backlog B-121, B-120. **Where it sits: exploratory.** On the main line (C413's route).

## Question

The owner: stay with the core mechanics (the runtime: cells with general attraction and local repulsion, as a gene expressed by the engine) and add pulses: can pulses make **spiral structure in the tissue's form**? In slime mould, a rotating (spiral) wave of signal makes cells crawl towards its centre, and the cells gather in **spiral streams**. Here: start a rotating wave in an engine-expressed tissue, let every cell crawl towards where each wave came from, and see whether the tissue itself takes on a spiral form.

## Design

- **Gene** `genes/spiral-streams.json`: one kind, 3,000 cells, type-blind cohesion (C413's), in a disc world (radius 1.05); signal section: one shared channel, rest 12 steps, fire on one firing neighbour, each firing cell crawls for 6 steps (force 0.1, a fifth of the personal push) towards the neighbours that fired before it. Expressed by the catalogue's engine with the signal layer through its per-step hook. 300 steps settling, then 6,000 with pulses.
- **Starting a rotating wave** (a one-off stimulus, the standard way in excitable media; a crutch, disclosed): fire a strip at the left edge (a wave travels right); when it reaches the middle, fire every resting cell in the lower-left quarter. The second wave is blocked above by the first's resting tail, so it has a free end in the middle, which curls into a rotating wave.
- **Arms** (seeds 1 and 2):
  - **spiral + crawl** (as above).
  - **target + crawl**: no rotating wave; a pacemaker (the cells within 2 touches of the centre) fires every 25 steps, sending out rings.
  - **spiral, still**: the rotating wave without crawling (does it keep going, and where is its centre?).

## Readings
- **Rotating wave alive**: steps with activity (of 6,000).
- **Gathering**: mean distance of cells to the tissue's centre (or the wave's centre), start and end.
- **Spiral form**: in rings round the gathering centre, where along the ring the cells are densest; a spiral shows as that angle turning steadily with distance (a straight-line fit of angle against distance with R² at least 0.5); target rings: no turning.
- Pictures and videos.

## Predictions
- **spiral, still**: the rotating wave keeps going for all 6,000 steps.
- **spiral + crawl**: cells gather towards the wave's centre (distance down at least 20%) in **curved streams**: densest angle turning with distance (R² ≥ 0.5) in at least one seed; by eye, spiral arms.
- **target + crawl**: cells gather towards the centre in **straight radial streams** (or evenly): no turning (R² < 0.3).

## Part 2 (written after Part 1's first run, before any other)

Part 1 (spiral, still, seed 1): no rotating wave (activity for 70 steps). A design error in the stimulus: the second stimulus fired resting cells in the lower-left quarter, but the upper-left was resting too, so the second wave spread up and round with no free end. One fix, the textbook start for a rotating wave: at the first pulse step, fire a **half-line** of cells (a strip at the middle, from the bottom edge up to the centre) and set the strip just to its left **resting** (as if a wave had just passed), so the wave can only travel right and its upper end is free to curl. Same arms and predictions.
