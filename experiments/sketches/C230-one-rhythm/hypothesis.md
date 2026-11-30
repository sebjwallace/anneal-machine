# C230 · One rhythm: design and expectations

Written before any code was run. Date: 2026-11-30. An exploration, as agreed with the owner: the first step towards
oscillation and synchronisation, one thing at a time.

## The question

C218 saw a tiring assembly blink, but only measured average spell lengths. Is the blinking a true rhythm (each cycle
about as long as the last) or random on-and-off? What sets its beat? Synchronisation only means something if there is a
real rhythm to synchronise, so this comes first.

## Setup (by hand: accepted crutches)

One stored item, X, alone (no rivals): six places of 12 symbols, X an assembly with its own cell (on with 3 of its 6
members, 2.5; calls each, 2). X's symbols held at 3 places; the other 3 free. X's cell tires by a fixed rate each sweep
it is on and recovers by a share of its tiredness each sweep it is off (C218), the tiredness subtracted from its support.
So: on, X completes (support 6) and tires; it lets go when tiredness passes about 3.5, its free letters drop (support 3);
it comes back when tiredness falls below about 0.5.

Swept one at a time from a baseline (tiring 0.03, recovery 5%, temperature 0.1): tiring 0.01, 0.1; recovery 2%, 20%;
temperature 0.001 (nearly no noise), 0.05, 0.2, 0.3. **Control:** no tiring, temperature 0.3, X's symbols held at 3
places with the other 3 held with different symbols (strained, so noise alone knocks it out, C228): switching by chance.

50 runs × 3000 sweeps each. Recorded: every on-spell and off-gap; the **period** (one on-spell plus the following
off-gap); its average; and its **regularity**: the spread of periods relative to their average (0 for a perfect clock;
about 1 for switching at random moments).

## Expectations

- Nearly no noise: a clock. Period about 3 / tiring rate (on) plus ln 7 / recovery (off): about 100 + 39 = 139 sweeps at
  the baseline; spread near 0.
- Noise makes it jitter, and switches come a little early (noise tips the cell before it reaches the threshold), so the
  period shortens and the spread grows with temperature, but stays well below 1 while tiring sets the beat.
- Faster tiring: shorter on-spells; faster recovery: shorter off-gaps; both shorten the period as computed.
- Control: spread near 1 (no rhythm).
