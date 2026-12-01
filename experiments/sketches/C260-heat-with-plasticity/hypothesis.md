# C260 · Heat with plasticity: design and what might happen

Written before any code was run. Date: 2026-12-01. An exploration, the owner's choice after C259 (heat that only shook
activity melted memories and left strain where it was). The owner's original picture: strain makes heat, and heat
reconfigures structure until things fit. His newer suspicion, from last night: that mechanism would **patch**, building
new structure that lowers the heat at the symptom without fixing the cause, which leads to more problems later. He holds
both loosely. This experiment gives heat plasticity and watches which, if either, it does.

## The change

C259's heat field (strain makes heat, it spreads and cools), plus **forming where it is hot**: every 10 sweeps, every
cell that is on and has heat of 1 or more gets a new gate holding the other cells on within r, unless one of its gates
is already 80% on (C252's rule, now only where hot). Additive only: nothing is ever removed (the owner's nothing-breaks
view). Four arms:

1. **neither**: no heat effects (C255's setup);
2. **noise only**: heat raises noise (temperature 0.25 + 1 × heat; C259), no forming;
3. **forming only**: heat triggers forming, noise stays at 0.25;
4. **both**.

## Setup

This folder's own copies of the lab code and the sheet. 100 local memories of 48 cells, gates within r = 4 (t 0.5),
local inhibition between non-partners (β 1), as C255 and C259. A fresh substrate every trial (forming changes it). 16
trials; an **episode** of 200 sweeps with the arm's heat effects on, then **tests** with heat effects off (60 sweeps
each).

**Scenario 1, a wrong memory (a cause and a symptom).** A memory X, and a wrong memory F stored with it: F holds 16 of
X's cells and 32 other cells in X's patch that aren't X's. F is the cause; the symptom is strain when X is recalled
(F's gates on X's cells open, F's other cells are called and refused by X's, and F's active cells refuse X's). Episode:
X cued from a corner third. Tests: X cued from a different corner; and F cued from a third of its own (non-X) cells.

**Scenario 2, a contradiction (no single cause).** C255's two overlapping memories A and B cued from opposite corners for
the episode. Tests: A alone, then B alone.

## Readings

During the episode: strain and heat over the first and last 50 sweeps (does structure bring them down?); gates formed.

Tests, scenario 1: X recalled (share of X's free cells on); F's own cells on (its non-X cells); strain. **Clean X**: X
80%+ and F's own under 10%; **X with F**: both 50%+. Cue F: does X come back with it?

Tests, scenario 2: cue A alone: A's recall, and B's cells on (B shouldn't be there); the same for B.

**How to tell the owner's two pictures apart (written before running):** a **repair** would leave a re-cued X cleaner
than before (less F, less strain) without dragging X into F's cue. A **patch** would lower strain and heat during the
episode by binding the contested cells together, so that afterwards X brings F with it (or F brings X), or A brings B:
the symptom gone at the time, the cause now built in.

## What might happen

Forming binds whatever is on together where it is hot. Where it is hot is exactly where the rivals meet, and both
rivals' cells are on there. So my guess is binding across the rivals: a patch. But the inhibition also keeps rivals' cells
from being on together, so what is on in a hot place may be mostly one memory: then forming might strengthen whichever
side holds the ground there.
