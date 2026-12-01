# C254 · Content and phase: design and what might happen

Written before any code was run. Date: 2026-12-01. An exploration, the owner's idea after C253: if memories settle at
their own points in a background rhythm, can a change of content (what is cued) move memories between points? Nothing
is built to move them; the cue is changed and we watch.

## Setup

C253's condition where memories settled at different points: this folder's own copies of the lab code (gated sheet with
tiring and a background bias) and the sheet; 100 local memories of 48 cells; gates within r = 8 (t 0.5); temperature
0.25; tiring 0.25 (×0.95 recovery); bias = 1 × sin(2π × sweep / 60). Four memories that share no cells (A, B, C, D) are
cued with their corner thirds held.

At sweep 800 the content changes, in one of six ways:

1. **control**: nothing changes;
2. **swap**: D's cue is let go and a new memory E (sharing no cells with the others) is cued instead;
3. **add**: a fifth memory E is cued as well;
4. **remove**: D's cue is let go;
5. **re-cue**: D stays, but its held corner is replaced by a different corner of the same memory;
6. **add a neighbour**: a memory sharing cells with A is cued as well.

Each memory's preferred point in the cycle is measured **before** (sweeps 200 to 800) and **after** (1,000 to 1,600,
leaving 200 sweeps for the change to settle). 16 trials per condition; the same four memories and change in each trial
across conditions where possible.

## Readings

- **How far the unchanged memories moved** (A, B, C; for "add a neighbour", B and C, with A reported apart): the
  distance between each one's point before and after, as a share of a cycle, against the control's drift.
- **The changed memory**: D's move when re-cued; A's move when a neighbour is added; E's point after a swap, against
  the point D had before (does the newcomer take the place of the one it replaced?).
- **The spread after**: average gap between locked memories after the change, and the share of pairs more than a tenth
  of a cycle apart; how many memories are on at once.

A memory counts as locked with locking 0.3 or more (C253's threshold); moves are read only for memories locked both
before and after.

## What might happen (written down so surprises can be seen)

C253 found each memory's point stable within a run and the rhythm weak. So a change elsewhere may leave the others
where they are (they share nothing), or the newcomer may take a free point, or the whole arrangement may shift. A
neighbour shares cells with A, so it may pull A to its point or join A at A's point (C253: neighbours share one point).
