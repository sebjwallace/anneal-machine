# C257 · Tiring connections: design and what might happen

Written before any code was run. Date: 2026-12-01. An exploration, the owner's choice: short-term changes in the
**connections** rather than the cells. Brains have both: connections that weaken briefly with use (depression) and
connections that strengthen briefly with use (facilitation). All the tiring so far (C249 to C254) was in cells.

## The change

Added to this folder's own copy of the gated substrate (tested): every gate carries a factor, 1 as formed, and counts its
members on times that factor. After each sweep, a gate that was **used** (its owner on and the gate open) changes:

- **depression**: the factor loses a share `rate` of itself;
- **facilitation**: the factor moves a share `rate` of the way towards `max` (above 1);

and a gate not used moves a share `recovery` of the way back to 1. Gated substrate only (the pooled substrate has no
per-connection place to keep a factor).

## Setup

This folder's own copies of the lab code. Gates open at t = 0.5; temperature 1.6 (0.1 × 16, as C249).

**Part A, one memory alone** (C249's layout: six places of 16 cells, three held). Depression at rate 0.02, 0.05, 0.1,
recovery 0.05. Readings as C249: share on, period and rhythm (first autocorrelation peak), synchrony (1 all together,
about 0.14 independent). 1,000 sweeps, read after 200; 10 trials.

**Part B, two memories** (C250's layout, gated): sharing an eighth of their free cells, or rivals (exclusion β 3 per
rival cell). Depression 0.05, recovery 0.05; every gate starts at a random factor between 0.3 and 1 (as C250 started
cells at random tiredness). Readings as C250: correlation at lag 0, strongest match and its lag, both/one/neither on.

**Part C, a trace left by use.** Twenty memories on columns (six places, 12 symbols, columns of 64 cells, 16 cells per
place each, no two memories sharing a cell), exclusion between symbols at a place (β 3 per rival cell). A memory X is
**used**: held whole for 20 sweeps. Then everything is switched off and nothing is held for a delay of 0, 20, 50, 100 or
200 sweeps. Then X is cued with part of itself (held 30 sweeps) and we read how much of the rest comes back. The same
for a memory Y that was never used, as control. 20 trials.

- **Facilitation** (rate 0.2, max 2 or 3, recovery 0.02), weak cues: 1 or 2 places of 6 (normally too little: 16 or 32
  of 95 members against 47.5 needed).
- **Depression** (rate 0.05, recovery 0.02), ordinary cues: 3 or 4 places of 6.

## What might happen (written down so surprises can be seen)

- Part A: depressed connections may make a memory blink as tired cells did (C249), or differently, since each cell's
  several gates tire separately.
- Part C: facilitation may let a recently used memory come back from a cue too small for any other memory, for a while
  after it was used, with nothing on in between: a memory kept "loaded" with no activity. Depression may do the
  opposite: a recently used memory harder to bring back than one never used.
