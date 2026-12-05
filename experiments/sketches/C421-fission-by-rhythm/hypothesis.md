# C421 · Fission by rhythm: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. Backlog B-122 (bodies by rhythm), B-120. **Where it sits: exploratory.** On the core mechanics (C418's route: a catalogue gene expressed by the engine; birth through the hook by parking cells).

## Question (chosen by me, the owner away)

C420: pulses started only by escape (a cell fires if no wave has reached it within its own inner period) make every separate piece find its own pacemaker; attending cells (crawling towards each wave's source) hold a body together round its beat. What happens when a body **grows**? A wave takes time to cross a body (one cell per step). Once the body is wider than the escape period, cells far from the leader run out before its wave arrives and start waves of their own: **two pacemakers in one body**. Their waves meet along a line; attending cells crawl towards their own leader, away from that line. Does a growing body **split in two by its own rhythm** (fission), each half with its own beat, like dividing colonies?

## Design

- **Gene**: C418's (one kind, type-blind cohesion), expressed by the engine in a box world of side 8, with birth and parking (C418): a living cell with room (fewer than 5 touching living neighbours) divides after 3 waves; no death; up to 3,200 cells; 200 to start in a small disc.
- **Pulses**: only escape (C420): each cell has its own inner period; rest 8; fire on one firing neighbour.
- **Attending**: crawl towards where each wave came from (force 0.1 for 6 steps).
- **Arms** (6,000 steps, seeds 1 and 2):
  - **short beat, attend**: inner periods 30 to 40 steps (a body splits once it is wider than about 30 cells).
  - **short beat, ignore**: the same, no crawling.
  - **long beat, attend**: inner periods 200 to 250 steps (one leader can cover a body far larger than this colony gets).

## Readings (every 500 steps)
- Living cells; **pieces** (at least 20 cells); **pacemakers**: cells that fired on their own in the window; **pieces with two or more pacemakers far apart** (more than 10 cells apart).
- At the end: pieces and their pacemakers; pictures and a video.

## Predictions
- **short beat, attend**: as the colony grows past about 30 cells across, its pacemakers multiply and it **splits into several bodies** (at least 3 pieces at the end), each with its own pacemaker.
- **short beat, ignore**: several pacemakers appear in one body, but it does **not** split (1 or 2 pieces).
- **long beat, attend**: one pacemaker; one body (1 piece).
