# C231 · Two rhythms, unlinked: findings

Run: `node run.js` (seconds). Deterministic (mulberry32). Design and expectations in hypothesis.md, written before any
code was run. Date: 2026-11-30. The second step towards synchronisation, as agreed with the owner. Nothing was changed
after the run (an unused function was removed from the code; the output is identical).

**Accepted crutches:** two stored items on separate places; tiring, recovery, thresholds and noise set by hand; C230's
re-flickers (switch-ons less than 60 sweeps after the last) left out of the phase readings.

## Results (50 runs × 4000 sweeps)

| Setting | lock (1 = fixed offset, ~0 = any) | drift of the offset, first to last quarter (of a cycle) | where the offset ended up, by quarter of a cycle |
|---|---|---|---|
| same beat, temperature 0.001 | **0.84** | **0.08** | 16, 7, 11, 16 |
| same beat, temperature 0.1 | 0.30 | 0.26 | 16, 12, 12, 10 |
| same beat, temperature 0.2 | 0.15 | 0.24 | 14, 14, 12, 10 |
| different beats (0.03, 0.035), temperature 0.1 | 0.21 | 0.24 | 8, 13, 14, 15 |

## What it showed

**With nothing between them, two rhythms keep whatever offset they start with, until noise moves it.** With almost no
noise, each run held its starting offset (lock 0.84, drift 0.08 of a cycle), and the offsets were spread across runs:
nothing pulls them together or apart. They aren't perfectly locked even then, because each cycle varies by a few percent
(C230) and those small differences add up.

**Noise sets the offset wandering.** At temperature 0.1 the lock falls to 0.30, at 0.2 to 0.15, and the offset drifts by
about a quarter of a cycle across a run, which is what an offset moving anywhere at random gives. Different beats did the
same (lock 0.21): one gains on the other, and the offset slides.

**No sign of falling into step.** Across runs, offsets ended up anywhere. One borderline count: with almost no noise, 32
of 50 runs ended within a quarter-cycle of in step, against 25 expected by chance. It isn't seen at the other settings
and is about two standard deviations from chance, so it is noted, not claimed. If it were real, the only shared thing is
the update order.

## For the taxonomy and the next step

Unlinked rhythms are independent, as they should be: offsets kept without noise, wandering with it, sliding with
different beats. This is the baseline. Any synchronisation found with a link has to beat it: a lock well above 0.3 at
temperature 0.1, and offsets that gather near in step rather than spreading.

## Against the expectations

All right: offset kept without noise, wandering with it, beating with different beats, no falling into step (with one
borderline count noted).
