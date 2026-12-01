# C249 · One memory, tiring: design and what might happen

Written before any code was run. Date: 2026-12-01. An exploration, agreed with the owner: the first step back into the
tiring family (C218, C230 to C237) on the newer substrates. The question everything else in that family rests on: **does
a memory made of many cells, each tiring on its own, still blink as one?**

## Where this comes from

C218 and C230: a memory was one assembly cell; with tiring (it wears out while on, recovers while off) and part of the
memory held, it blinked: a real rhythm, its beat set by the tiring and recovery rates. C231 to C237 built falling into
step, binding by timing and learning on that, all with one cell per memory. Since C238 a memory is many cells and
nothing has tired.

## The change

Tiring, added to this folder's own copies of both lab substrates (pooled bonds, C238; gates, C244): after each sweep,
every free cell that is on gains `rate` of tiredness, and every cell that is off loses 5% of its tiredness (C230's
recovery); tiredness is taken off a cell's drive. Held cells never tire. Tested (`lab/test-gated.js`), and with no tiring
setting the substrates behave exactly as before (`lab/test.js`).

## Setup

**One memory, alone**: six places of 16 cells, 96 cells in all, no other memory and no competition. Pooled: every pair
bonded, a cell on with support above θ = 1.5 × 16 = 24. Gated: each cell one gate holding the other 95, opening at half
(t = 0.5). Temperature 1.6 for both (0.1 × 16, the scaling used since C238).

**Three places held** (48 cells, as C230 held part of its item); the other 48 cells are free and do the blinking.
1,000 sweeps, read over the last 800. Tiring rate 0 (control), 0.5, 1, 2 and 4. 10 trials each.

## Readings

- **On**: the share of free cells on, on average.
- **Rhythm**: the autocorrelation of the share on over time: the lag of its first peak (the period) and how high that
  peak is (1: perfectly regular; near 0: no rhythm).
- **Together or apart**: a synchrony measure, the spread of the share on over time compared with the spread of single
  cells: 1 when all cells switch together, about 0.14 (1 over the square root of 48) when they switch independently.
  Also the share of sweeps with nearly all (90%+) and nearly none (10%−) of the free cells on.

## What might happen (written down so surprises can be seen)

Pooled, the held half alone gives each free cell 48 against θ = 24, and its fellow free cells add up to 47 more. Gated,
the held half alone is 48 against 47.5 needed: just open, so gated cells depend almost entirely on each other. Beyond
that I have no expectation. The memory might blink as a whole, shimmer (cells off at different times), roll (some
order), or not blink at all if one substrate's support outweighs any tiredness.
