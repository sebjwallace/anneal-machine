# C227 · Stickiness: design and expectations

Written before any code was run. Date: 2026-11-30. An exploration, as agreed with the owner. Chosen from observation:
whatever was on tended to stay on (a broken tie held in C216 and C218; the old assembly held after the context switched
in C221; a cue let go was held indefinitely in C218).

## The question

Does what was on before decide what wins now, for the same evidence? If so, the substrate has history in its state
(hysteresis): the same page can end in two different places depending on the path. How sticky is it, and what makes it
more or less so? And is it an element, or a compound of completion (an assembly holding itself up) and competition (its
letters blocking rivals' places)?

## A design point found while planning

If every place is written and held, there can be no stickiness: the page decides every letter. So the evidence covers
only some places; the rest are free, and that is where history can live.

## Setup (by hand: accepted crutches)

Six places of 12 symbols, cells at one place excluding each other (β), a cell on with support above 1.5. Ten stored
items (random strings), each an assembly with its own cell (on with 3 of its 6 members; calls each, 2). Two of them, X and
Y, differ at all six places.

**Evidence**: some places held with X's symbol, some with Y's, the rest free. Compositions (X's places, Y's places): with 4
places held, (4, 0), (3, 1), (2, 2), (1, 3), (0, 4); with 2 held, (2, 0), (1, 1), (0, 2); and none held.

**Three starting states** for each composition: **X on** (X's cell and all its symbols, except where the page writes
otherwise), **Y on**, **nothing on**. Then 100 sweeps. Recorded: what is on at the end (X whole, Y whole, a mixture, other,
nothing). 100 runs each.

**History effect**: for each composition, how often the X-start and Y-start runs end differently. **Width**: how many
compositions end with X from an X-start and Y from a Y-start (in most runs).

Swept, one at a time from the baseline (temperature 0.1, β 5, no tiring): temperature 0.05, 0.2, 0.3; β 3, 10; tiring
0.03 (C218's rate, recovery 5%).

## Expectations (to be checked, not to steer)

- Baseline: strongly sticky. From X-start, X holds unless the page gives Y at least 3 places and X fewer; then it ends
  mixed rather than switching cleanly. Symmetric for Y. From nothing, the page decides. History matters most at (2, 2)
  and (1, 1), where the page is balanced, and at (3, 1) and (1, 3), where the incumbent can hold against a minority.
- More noise: less sticky (easier to dislodge). Tiring: much less sticky, because the incumbent wears out (C218).
  Stronger exclusion: more sticky (the incumbent's letters block harder).
- Compound: an assembly holding itself up (completion) plus its letters blocking places (competition).
