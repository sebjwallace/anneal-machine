# C414 · Anchored spirals: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. Backlog B-121. **Where it sits: exploratory.** On the main line (gene → engine → phenotype), as C413.

## Question

C413: with two kinds mixed at random, waves heal round the small patches of slow-recovering cells; no spirals. Spirals need obstacles as large as the wave. Can the tissue make its own: first sort the two kinds into large domains by pulses (C408's paradigm), then run waves through a medium where one domain recovers slowly? Do waves then break at the domain boundary and form self-sustaining spirals?

## Design

- **Gene** `genes/sort-then-pulse.json`: C413's (type-blind cohesion, two kinds, 1,500 cells, disc world), with a **staged signal section**:
  - **Stage 1, sort** (3,000 steps): one pulse channel per kind (waves of different kinds pass through each other), rest 8 for both, starts 1 × 10⁻⁴; each kind crawls towards its own kind's waves (C408's self table; crawl half the personal push).
  - **Stage 2, pulse** (4,000 steps): one shared channel (one excitable medium); kind 0 rests 8, kind 1 rests 16; starts 1 × 10⁻⁴ for 2,000 steps, then none; no movement.
- **Expression**: the catalogue's engine with the staged signal layer through its per-step hook (C413's route).
- **Arms** (seeds 1 and 2): **sorted** (as above); **unsorted** (stage 1 without crawling, so the kinds stay mixed; stage 2 the same).

## Readings
- **Sorting** at the end of stage 1 (C408's measure: 0 chance, 1 complete).
- **Self-sustained activity**: steps of activity after starts stop (of 2,000); mean active cells over the last 1,000 steps.
- A video of stage 2.

## Predictions
- **Stage 1 sorted**: sorting at least 0.6 (unsorted: under 0.1).
- **Sorted, stage 2**: waves break at the boundary between fast and slow domains and form a spiral that keeps going: activity for all 2,000 steps after starts stop in at least one of two seeds.
- **Unsorted, stage 2**: dies within 200 steps (as C413).
