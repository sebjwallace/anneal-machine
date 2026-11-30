# C218 · Assemblies that tire: findings

Run: `node run.js` (4 seconds). Deterministic. Design and expectations in hypothesis.md, written before any code was
run. Date: 2026-11-30. An exploration (novelty search): nothing was tuned towards an outcome.

**Disclosed change after the first look.** One measure was added after seeing the first results and two traced runs:
when a spell of a whole assembly ends, does the same assembly come back next, or a different one? Gaps of nothing up to
two sweeps long are merged into the spell, so a one-sweep flicker doesn't count as a change. Nothing in the dynamics was
changed.

**Accepted crutches:** the assemblies, strengths, thresholds, noise, tiring rate and recovery rate are all set by hand.

## The setup in one paragraph

C216's three places and letters, with "cat", "cot" and "dog" rebuilt as wholes (C217's lesson). Each assembly
has a cell of its own that comes on when two of its letters are on, and when on it calls the third. Letters at one
place exclude each other. One new ingredient: each assembly's own cell **tires** while it is on (its tiredness rises by
a fixed rate each sweep) and **recovers** while it is off (tiredness falls by 5% of itself each sweep). Tiredness is
subtracted from the cell's support. A whole assembly lets go once tiredness passes about 1.5. Four rates: 0 (none, as
before), 0.01, 0.03 and 0.1 a sweep. Five situations, 100 runs of 600 sweeps each.

## Results

| Situation | No tiring | With tiring |
|---|---|---|
| 1 "c a ." held | "cat" on throughout | "cat" **blinks**: on until tired, off while it recovers, on again. Spells of 82, 29 and 10 sweeps at the three rates; always the same assembly back |
| 2 "c . t" held (a tie) | one wins for a long time (spells of 137 sweeps); noise flips it now and then (2.5 flips a run) | **turn-taking**: "cat", then "cot", then "cat". Spells of 65, 27, 9 sweeps; another takes over 99% of the time at 0.01 and 0.03, 94% at 0.1 |
| 3 "c o g" held (a misfit) | no whole assembly, ever | no whole assembly, ever, at any rate |
| 4 "c a ." as a brief cue, then let go | **never fades, but drifts**: "cat" holds with nothing on the page, then hands over to "cot" and back (2.4 times a run) | **fades**: last anything is on, on average, at sweep 177, 52 and 16; often **hands over to "cot" before fading** (37 of 100 runs at 0.03) |
| 5 "o" alone held (shared by "cot" and "dog") | the first assembly noise ignites stays for good (after 600 sweeps, 1 return, 0 changes in 100 runs) | **wanders**: spells of 75, 36 and 14 sweeps with gaps between; next time it's the other one more often than the same (184 against 105 at 0.03) |

## What each showed

**1. Blinking.** With its page held, a tiring assembly doesn't stay on. It holds, lets go, rests and comes back, with
spells that shorten as the tiring rate rises. Nothing else can take over, because nothing else fits.

**2. Turn-taking on a tie (as expected), and why.** In a traced run the mechanism is visible. The winner has all three
letters on (support 3), so it holds through its tiredness for a while. The loser has only the two held letters (support
2, just above its threshold), so a little tiredness is enough to switch its own cell off, and it rests while the winner
tires. When the winner lets go, the rested loser takes over. Without tiring, noise alone also flips a tie, but rarely and
irregularly. Tiring turns that into regular turns, much like a drawing that flips between two readings.

**3. The misfit has no whole assembly at any rate.** Tiring doesn't change that. (Strain wasn't measured here; it was
C216's subject.)

**4. Holding in mind: it holds, but drifts (not expected).** Expected: without tiring, a cue let go would hold "cat" for
ever. It does hold something for ever, but not reliably "cat". Once "t" is on, "cot" also has two of its letters ("c"
and "t"), so it is called too, and a noise flicker of "a" lets "o" in. The held memory drifts to its neighbour and back.
With tiring, the memory fades within a time set by the rate. Before it fades, it often hands over to the neighbour: "cat"
tires, the fresh "cot" (two letters already on) takes over, then "cot" tires too, "cat" is still tired, and the whole
thing goes out. A short chain, cue to "cat" to "cot" to nothing, that no one put in.

**5. Wandering through a shared letter (partly as expected).** With only "o" held, nothing can happen until noise
briefly lights one more letter of "cot" or "dog". Without tiring, the first one ignited stays for good: expected.
With tiring, the substrate wanders, ignites, tires, goes quiet, and ignites again. But it doesn't strictly alternate:
the next spell is the other assembly about two times in three. The gaps of nothing between spells (tens of sweeps) give
the tired one time to recover, so the history fades before the next ignition.

## Against the expectations

1. Blinking: **right.**
2. Turn-taking on a tie: **right**, with the mechanism found: the loser rests because it is only just supported.
   Noise alone flips ties too, rarely.
3. Misfit, no whole assembly: **right.**
4. Without tiring, "cat" held for ever: **wrong.** Something is held for ever, but it drifts between overlapping
   assemblies. With tiring, fades for good: **right**, and often hands over first.
5. Without tiring, the first stays: **right.** With tiring, wanders between the two: **right**, but not strict
   alternation.

## What this adds to the picture

- **Tiring brings in time.** One ingredient, tiring while on and recovering while off, produced blinking, turn-taking,
  fading, handover and wandering. None were put in by hand.
- **What the substrate holds after a cue drifts towards neighbours.** Assemblies that share most of their cells call each
  other. Holding in mind is stable only for an assembly with no close neighbour.
- **Being only just supported matters.** An assembly held up by exactly two letters is fragile: a little tiredness switches
  it off. That fragility is what made turn-taking regular. Being fully supported or barely supported behaves
  differently, not just more or less.
- **A sequence can appear without anything that encodes order**: a fading assembly hands over to the neighbour it
  already half-lit.

## Re-run with a corrected random generator (2026-11-30, after C227)

The random generator used here fell into a cycle of about 11 million draws (in JavaScript, seed × 1103515245 exceeds what a number holds exactly), so runs and settings partly reused the same sequences. It was replaced (mulberry32) and this experiment re-run; the original outputs are kept as `*-before-rng-fix.txt`, and the current `out*.txt` files are from the corrected run. The tables above are from the original run. Numbers shifted by a few points; every conclusion above stands.
