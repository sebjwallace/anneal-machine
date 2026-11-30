# C233 · Weak support and timing: design and expectations

Written before any code was run. Date: 2026-11-30. Recommended by the assistant and agreed by the owner, to check a
finding already in the table.

## What is being checked

C221 found that a context acting as an extra member of "cat" did nothing to the "c _ t" tie: both rival cells were
already over their threshold, and a cell calls at the same strength however much support it has. "Support beyond the
threshold is invisible." C232 then found that even a weak link synchronised rhythms, because a resting cell approaching
its threshold crosses it sooner with a small push. So: **does weak support matter after all, wherever cells come near
their threshold** (through tiring, or noise), by changing *when* they switch?

## Setup (by hand: accepted crutches)

C221's lab: three places, letters c a t o d g; letters at one place exclude each other (5); a letter comes on with
support above 1.5. "cat" and "cot" as wholes, each with its own cell (on with two of its letters, 1.5; calls each, 2).
"c _ t" held: a tie. A context cell, held on, adds w to "cat"'s own cell (C221's member mode), w = 0, 0.1, 0.25, 0.5, 1.

Conditions: no tiring or tiring 0.03 (recovery 5%, C218), at temperature 0.1 or 0.2. 100 runs × 600 sweeps.
Recorded: of the time either is whole, the share that is "cat" (50% = no bias).

## Expectations

- No tiring, temperature 0.1: no bias at any w (C221 reproduced): both cells sit well over threshold.
- No tiring, temperature 0.2: a small bias: noise brings the cells near their threshold now and then, and the supported
  one drops out less.
- Tiring: a clear bias, growing with w: when the two take turns, "cat" holds on a little longer and comes back a little
  sooner. Even w = 0.1 shows something.
- If so, C221's claim narrows to: support beyond the threshold is invisible **to a cell held well above it**; near the
  threshold it shifts timing, and timing decides contests.
