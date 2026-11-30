# C218 · Assemblies that tire: design and expectations

Written before any code was run. Date: 2026-11-30.

**An exploration, not a test.** The owner set the mode for this part of the line: novelty search, not objective search.
Nothing here is being optimised. The aim is to learn how assemblies behave once time is in play, and to write down only
what the runs actually show, so that anything kept can be relied on later.

## Why time

C216 and C217 only ever settled once and stopped. The dynamics that move (an assembly letting go, holding on
after its cue is gone, two assemblies taking turns, one handing over to another) need something that changes over time.
The smallest such change: **an assembly tires while it is on and recovers while it is off.**

## Setup (by hand: accepted crutches)

The lab of C216, rebuilt with C217's lesson that an assembly must be a whole:
- three places, a cell per letter (c a t o d g x y z) at each;
- assemblies "cat", "cot" and "dog", each with **a cell of its own**. It comes on when two of its letters are on (each
  gives 1, threshold 1.5), and when on it calls each of its letters (2);
- letters at the same place exclude each other (5); a letter comes on with support above 1.5;
- one cell at a time, temperature 0.1, as before. Written letters are held on, or given as a brief cue (the first sweep
  only).

**Tiring.** Each assembly cell has a tiredness that rises by a fixed amount every sweep it is on and falls back by 5% of
itself every sweep it is off. Tiredness is subtracted from the assembly cell's support. A whole assembly has support 3,
1.5 above its threshold, so it lets go once its tiredness passes 1.5 (or sooner, by noise). The rate is the one thing
varied: 0 (no tiring: the baseline, as C216 and C217), 0.01, 0.03 and 0.1 a sweep. Nothing else changes.

## Situations (100 runs each, 600 sweeps; every loop has a fixed length)

1. **Completion, held:** "c a ." held.
2. **A tie, held:** "c . t" held: "cat" and "cot" fit equally.
3. **A misfit, held:** "c o g" held: no assembly fits.
4. **A cue, then let go:** "c a ." for the first sweep only.
5. **A shared letter alone:** only "o" held, which belongs to both "cot" and "dog". Nothing can complete unless the noise
   briefly lights one more letter of one of them.

## What is recorded

Over time: which whole assemblies are on, each sweep. From that: the share of time each is on, how many times what is
on changes, how long it stays on each time, and the share of time nothing whole is on. One traced run per situation and
rate is saved for a viewer.

## Expectations (written to be checked, not to steer)

1. Completion with tiring: "cat" blinks, on until tired, off while it recovers, on again.
2. Tie: "cat" and "cot" take turns, the way a drawing flips between two readings. Faster tiring, faster turns.
3. Misfit: no whole assembly at any rate. Tiring may make the partial ones pulse.
4. Let go: without tiring, "cat" holds on forever with nothing on the page (each part keeps the others on). With tiring
   it holds for a while and then fades for good, since nothing is left to bring it back.
5. Shared letter: without tiring, the first assembly the noise happens to ignite stays for ever. With tiring, the
   substrate wanders, "cot", then "dog", then "cot", through the shared "o".
