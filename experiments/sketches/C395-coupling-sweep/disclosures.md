# C395 · Disclosures

## Crutches carried in
C394's: tissue 2, dense local wiring, fibre arbors of 6, probabilistic cells, brake β 20, unit events. **Added**: two rings and two bridges grown by named targets; bridge strength set by keeping k of the 20 grown connections (evenly spread); two start units (29, 25).

## Changes after Part 1 (one)
- The plan made the faster ring the leader. P (faster) died alone in all 3 repeats, so Q (slower, steady) was made the leader and the sweep used bridge 25 → 27. The planned reverse check (27 → 25 at 20) was kept. This changes what the "slower driving faster" prediction tests (see findings).

## Readings added after seeing results
- Events at 25 and 27 per 800 steps and the share of 25 events followed by a 27 event within 3 to 8 steps (`lag-readings.txt`). Added because the planned phase locking was already high with no bridge. The window 3 to 8 was chosen after seeing lags of about 5.

## Places the code could be wrong
- The bridge's arbors land near 27's wall; with arbors merged into links (weights summed), "k of 20" connections is not k times the strength of one.
- Local wiring connects neighbouring units of the two rings, so strength 0 is not uncoupled.
- Three runs died (whole tissue silent): QP k2 r3 (step ~250), QP k5 r3 (step 58), QP k20 r3 (step 667). Q alone never died; the cause was not traced.
- Pulse dots in the videos stay magenta for every fibre; only the fibre paths are coloured by ring.
