# C220 · Leading on: design and expectations

Written before any code was run. Date: 2026-11-30. An exploration, as agreed with the owner. "Leading on" is his name
for this dynamic, for now: one assembly reliably giving way to a particular next one, and not back.

## The taxonomy question

The owner wants something like a periodic table of dynamics. One distinction came out of C216 to C219: **elements and
compounds**. Completion, competition, strain, tiring and forming look elemental; turn-taking (competition with tiring)
and handover (overlap with tiring) look like compounds. This experiment asks which leading on is.

**Hypothesis.** Everything built so far is symmetric: overlap pulls both ways, so C218's handover from "cat" to "cot"
could just as well go back. Leading on needs one new ingredient, a **one-way link** from one assembly's own cell to
another's own cell, so that A calls B and B doesn't call A. If so, the element is the one-way link, and leading on is a
compound: one-way links plus tiring. It might instead turn out that one-way links add nothing tiring and overlap didn't
already do.

## Setup (by hand: accepted crutches)

C218's lab with tiring at 0.03 a sweep and recovery of 5% a sweep (C218's middle rate). Letters c a t o d g p i, three
places. Assemblies, each a whole with its own cell: "cat", "cot", "dot", "dog", "pig" ("cat", "cot" and "dot" overlap in
a row; "dog" shares "o" with "cot" and "dot"; "pig" shares nothing). **A one-way link** from A's own cell to B's own cell
adds support to B's cell while A's cell is on. Two strengths, as an axis: 1 (a nudge: B needs a letter too) and 2 (enough
to switch B's cell on alone). Both are choices.

Each run: "cat" given as a cue for the first sweep only, then nothing held, 400 sweeps, 100 runs. What follows is read
as a series of spells (C218's measure: gaps of nothing up to 2 sweeps are merged into a spell).

## Situations

1. **No links** (control): what follows "cat" by overlap alone.
2. **A chain with no overlap**: "cat" → "dog" → "pig".
3. **A chain along the overlap**: "cat" → "cot" → "dot". Does the link make the direction reliable (no going back)?
4. **Link against overlap**: "cat" → "dog" only, while "cot" overlaps "cat".
5. **A fork**: "cat" → "dog" and "cat" → "pig".
6. **A loop**: "cat" → "dog" → "pig" → "cat".

## Recorded

The first spells of each run; the share of runs whose spells follow the links in order; how often it goes back the way
it came; how far a chain gets before going quiet; at the fork, which branch.

## Expectations (to be checked, not to steer)

- Control: "cat" hands to "cot" or fades, as in C218; any further steps go either way.
- With links at strength 2: the chain with no overlap runs "cat", "dog", "pig" and then stops; along the overlap the
  direction becomes reliable; against overlap the link mostly wins; the fork is a chance pick; the loop cycles, because
  "cat" has recovered by the time "pig" tires.
- At strength 1: the link alone is too weak where there's no overlap (a nudge needs a letter), so the chain with no
  overlap stalls after "cat", and along the overlap it mostly biases which neighbour follows.
- A risk to watch: the linked assembly's cell comes on while A still holds the letters, so B's letters are called and
  refused. That is strain, B waiting its turn, and it might stop A from letting go cleanly.
