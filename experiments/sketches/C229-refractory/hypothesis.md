# C229 · Refractory: design and expectations

Written before any code was run. Date: 2026-11-30. The owner's idea: when a neuron fires it has a refractory period in
which it can't fire again. Is that a fundamental dynamic, and what does it do to the others?

## How it differs from tiring (C218)

Tiring builds up while an assembly is on and wears it down. A refractory period starts when a cell **switches off**:
for R sweeps it can't switch on, however much it is called. Tiring is wear while holding; refractory is a lock-out after
letting go. Here the substrate's cells are on or off over time, not spikes, so a cell "fires" while it is on, and the
refractory period follows its switching off.

## Setup (by hand: accepted crutches)

Six places of 12 symbols; cells at one place exclude each other (5); a cell on with support above 1.5; temperature 0.1.
Ten stored items as assemblies with their own cells (on with 3 of 6, 2.5; calls each, 2). X and Y are two of them.
**Refractory period R** = 0 (none), 1, 3, 10 sweeps, applied to (a) the letter cells, (b) the assemblies' own cells, (c)
both. 100 runs per point.

## The other dynamics, re-run with it

1. **Completion**: X's symbols held at 3 places, the rest free, 200 sweeps. Does X complete and stay?
2. **A tie**: X and Y share 4 places (held); they differ at the 2 free places. 400 sweeps. How often does the winner
   change?
3. **A mixture**: 3 of X's places and 3 of Y's (X and Y share none) given for one sweep, then let go. How long does the
   mixture last?
4. **Stickiness**: X on, then 2 places held with X's symbols and 2 with Y's, 2 free, 100 sweeps. Does X hold?
5. **Holding in mind**: X given whole for one sweep, then let go, 300 sweeps. Is X still on at the end?

## Expectations

Refractoriness turns noise's brief flickers into real gaps. A letter that flickers off can't come back for R sweeps, so
a rival can take its place; an assembly cell that flickers off leaves its letters uncalled for R sweeps. So: more
changes in the tie, shorter mixtures, weaker stickiness, holding that breaks down. Stronger on assembly cells than on
letters, and stronger with longer R. Completion unaffected (nothing competes for the free places). If so, it is not a
new element but a way of turning noise into change, related to tiring but working per flicker rather than by wear.
