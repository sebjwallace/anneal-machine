# C423 · Rhythm as a push: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. Backlog B-122 (rhythm as repulsion; fission by rhythm). **Where it sits: exploratory.** On the main line (gene → engine; signal layer through the hook).

## Question (chosen by me)

C421: attending to waves gathers a body; rhythm did not split it. C422: the fastest beat takes over every body it touches. Here the response to a wave is a gene value that can be negative (C409's response tables): a cell crawls **away** from where the wave came from. If the slow kind moves away from waves and the fast kind towards them, the fast kind's beat (which rules the whole tissue, C422) should pull the fast cells in round its sources and push the slow cells out. Does a **mixed** tissue then **sort and split** into a fast body and a slow body, by rhythm alone (cohesion identical for both kinds)?

## Design

- **Gene** `genes/push-by-rhythm.json`: C422's two kinds, identical type-blind cohesion; signal section: escape periods fast 30 to 35, slow 60 to 70; rest 8; response: fast +1 (towards), slow −1 (away); crawl 0.1 for 6 steps. 1,000 cells of each kind; disc world of radius 2.0. 200 settling steps, then 5,000 with pulses.
- **Arms** (seeds 1 and 2):
  - **mixed, away**: one disc (radius 0.78), kinds mixed at random.
  - **mixed, towards** (control): the same, both kinds respond +1.
  - **pair, away**: C422's two touching discs, the slow kind responds −1.

## Readings (every 500 steps)
- Own-firing by kind (who leads); **mixing** (average share of a cell's touching neighbours of the other kind; random mix about 0.5); **pieces** of at least 20 cells and their **purity** (share of the majority kind); distance between kind centres (pair arm: relative to start).

## Predictions
- **mixed, away**: the tissue sorts (mixing below 0.2 at the end) and the slow kind ends in at least one piece of its own (purity at least 0.9) separate from the fast kind's piece.
- **mixed, towards**: stays one mixed piece (mixing above 0.35).
- **pair, away**: the slow body is pushed off: centre distance at least 1.3 of start, and at least 2 pieces.
