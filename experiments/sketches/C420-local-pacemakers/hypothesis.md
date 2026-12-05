# C420 · Local pacemakers: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. Backlog B-120, B-121. **Where it sits: exploratory.** On the main line (C417's route).

## Question

The owner, two things: (1) without aiming at a pattern, what happens when pulses can be **attended to or ignored**; (2) how pulsing can go from **global to local**: when the tissue comes apart into pieces that a pulse cannot cross, does a new pulse arise organically inside each piece, so each piece organises itself?

## The mechanism for new pulses (escape, as in the heart)

Every cell has its own slow inner timer (a period between 80 and 120 steps, its own): if no wave has reached it for that long, it fires by itself. While a faster source drives the tissue, every cell is reset by each passing wave before its timer runs out, so only the fastest cell anywhere fires on its own: **one global pacemaker**, nobody chosen in advance. When a piece is cut off, its waves stop arriving; the cell in that piece with the shortest timer runs out first and becomes **that piece's pacemaker**. Nothing is placed by hand.

## Design

- **Tissue**: C417's (one kind, 3,000 cells, type-blind cohesion, engine-expressed, world radius 2.0, started at radius 1.05), with C417's random arm to make it come apart: each cell has a fixed random state (0 or 1) and different states push each other, so the tissue sorts and splits into pieces over the run (C417: 34 pieces).
- **Pulses**: one shared channel, rest 8, fire on one firing neighbour, plus the escape timers above. Nothing else starts waves.
- **Attending**: a cell that attends crawls towards where each wave came from (C416's crawl: force 0.1 for 6 steps); a cell that ignores does not react (it still passes waves on).
- **Arms** (6,000 steps, seeds 1 and 2): **all attend**; **none attend**; **half attend** (each cell at random).

## Readings (every 500 steps)
- **Pieces** (at least 5 cells) and **pacemakers**: cells that fired on their own in the last 500 steps, and how many pieces had at least one.
- At the end: pieces with their own pacemaker; shape of pieces (by eye); pictures and a video.

## Predictions
- **Global to local**: at the start, 1 to 3 pacemaker cells drive the whole tissue; at the end, at least 80% of pieces (with at least 20 cells) have their own pacemaker, in every arm.
- **all attend**: each piece gathers round its own pacemaker: pieces round and compact; **none attend**: pieces keep the irregular shapes sorting gives them; **half attend**: in between (attending cells gather to the pacemaker, ignoring cells left at the edges).
