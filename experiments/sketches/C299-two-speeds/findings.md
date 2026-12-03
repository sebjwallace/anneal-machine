# C299 · Two speeds: findings

Run: `node lab/test-gated.js` (9 tests) first; then `SPEED=0.025|0.05|0.1 DRIFT=0|0.0003|0.001|0.003 node run.js` (12 runs,
about 1 minute each). Deterministic. Design in hypothesis.md, written before the run code. Date: 2026-12-02. Backlog B-51.
**Where it sits: exploratory. Nothing was changed after the run; one reading was taken afterwards from the saved results
(when each fixed-set-point sheet first became active), disclosed.**

## In short

**The rhythm's pace did not follow the regulator's speed, and drifting set points mostly killed the sheet. With fixed set
points the sheet kept a slow rhythm at every regulator speed, its period about the same (3,600 to 4,400 sweeps) whether the
regulator was twice as slow or twice as fast; most of each cycle was activity, with short silences between, not long
silences ended by ignition as I'd pictured. Drift decided whether the sheet lived at all. Of the nine drifting runs, five
sealed into silence for good, one partly died (a third of its cells sealed, the rest alive and out of step with each other),
and three lived. Only the middle regulator speed survived drift; both a slower and a faster regulator sealed under it (the slower one before it had ever woken, a design weakness I disclose). And a
little drift (0.0003 at speed 0.05) made the rhythm strikingly regular (intervals 4,100 to 4,250 sweeps).**

The map (30,000 sweeps after a 3,000-sweep settle without drift):

| offset speed ↓ / drift → | 0 (fixed) | 0.0003 | 0.001 | 0.003 |
|---|---|---|---|---|
| **0.025** | alive: 7 bursts, period 3,908, irregular (CV 0.61) | **sealed** (never woke) | **sealed** (never woke) | **sealed** (never woke) |
| **0.05** | alive: 8 bursts, period 3,621, irregular (CV 0.59) | alive: 8 bursts, period 4,036, **regular (CV 0.08)** | alive: 2 bursts, one long active spell; quarters loosely linked (0.38) | **sealed** (4,089 cells) |
| **0.1** | alive: 6 bursts, period 4,420, **regular (CV 0.05)** | **partly dead**: 1,408 cells sealed, activity 0.014, quarters out of step (0.12) | **sealed** (after waking) | **sealed** |

Further details:

| run | silence / burst length (means) | peak activity | quarters: correlation; bursts with all four | mean target at the end |
|---|---|---|---|---|
| 0.025, fixed | 1,283 / 2,625 | 0.090 | 0.88; 6 of 7 | 0.030 |
| 0.05, fixed | 929 / 2,693 | 0.092 | 0.82; 6 of 8 | 0.030 |
| 0.1, fixed | 690 / 3,730 | 0.083 | 0.55; 6 of 6 | 0.030 |
| 0.05, 0.0003 | 1,293 / 2,743 | 0.108 | 0.83; 8 of 8 | 0.033 |
| 0.05, 0.001 | 750 / 3,150 | 0.093 | 0.38; 2 of 2 | 0.040 |
| 0.1, 0.0003 | 267 / 2,689 | 0.030 | 0.12; 9 of 10 | 0.014 |

- **The period barely moved with the regulator's speed.** I expected it to halve as the speed doubled. It stayed near 4,000
  sweeps. What changed was regularity: the fastest regulator gave the most regular rhythm (intervals 3,950 to 4,600). The slower
  ones were irregular, partly because a burst sometimes restarted right after a silence (intervals of 450 to 800).
- **Cycles are mostly activity.** Bursts lasted 2,600 to 3,700 sweeps; silences 700 to 1,300. The sheet is active, wavering,
  most of the time, and drops out briefly.
- **The whole sheet keeps time together** with fixed set points (quarters correlated 0.55 to 0.88; nearly every burst involves all
  four), though only local inhibition connects modules. With a fast regulator they were less locked (0.55).
- **Sealing, two kinds.**
  - At speed 0.025, every drifting run sealed before the sheet ever woke. The settle gave it only 3,000 sweeps; a slow regulator
    had not yet brought any cell to firing (the fixed run first woke 4,400 sweeps after the settle). With drift on, targets
    followed the silence down to zero, and the offsets stopped at −4.75, short of firing.
  - At speed 0.1 and drift 0.001 the sheet woke, ran low and weak, and sealed within about 3,000 sweeps, with offsets stuck
    near −0.33: nowhere near the firing point, and no longer moving because the targets had reached zero.
  - At 0.003, every speed sealed.
- **Partly dead.** At speed 0.1 and drift 0.0003, a third of the cells sealed (target below 0.001; 1,862 cells never on in the
  last 5,000 sweeps) and the rest kept a weak, irregular activity (0.014) for the whole run, the quarters no longer in step
  (correlation 0.12). The living part kept going; the dead part never came back.

## Reading it

**What the arithmetic got wrong.** I pictured the rhythm as long silences, each ended by ignition when offsets had fallen far
enough, so the regulator's speed would set the period. But silences were short and activity long, so the period is mostly the
length of an active spell. How long a spell lasts doesn't depend simply on the regulator's speed. I don't know from this run
what sets it: tiring's recovery, the running average's timescale (100 sweeps), and the regulator all act during a spell. That's
a question, not a finding.

**Why drift kills.** The danger the hypothesis named is real and larger than I thought: in silence, a cell's target follows its
average down to zero, and a regulator with a zero target stops pushing a silent cell to fire. Whether the sheet escapes depends
on a race. Can the offsets fall far enough to ignite before the targets reach zero? At the slow regulator, no, from the very
start. At the fast regulator, activity was trimmed hard and stayed low (0.014 even where it survived), so the targets followed
it down. A fast regulator that holds activity low, with targets that follow, is a downward ratchet. The middle speed lived:
its spells were long and full enough to keep targets up. Life here sits in a band of speeds, with death on both sides.

**Partly dead.** Death came cell by cell, not all at once: once a region's targets reached zero it stayed silent, while
regions still active kept their own targets up. So a sheet with drifting set points can become a patchwork of living and dead
regions, each holding its own normal, and no longer keeping time together.

**A little drift regularises.** At the middle speed, slight drift turned an irregular rhythm into a nearly clockwork one. A
possible reading (untested): each burst raises targets and each silence lowers them, which shortens a silence that's too
long and lengthens one that's too short, so the cycle corrects itself.

## What it means (observations for the table)

- **A substrate left alone keeps a slow rhythm whose period (about 4,000 sweeps here) is set by something other than the
  regulator's speed**; most of the cycle is activity, with brief silences; the sheet keeps time as a whole.
- **Set points that follow their own history can follow silence to zero, and then nothing wakes the cell**: sealed silence is an
  absorbing state. Whether a sheet lives depends on a race between offsets falling and targets falling, and only a middle band of
  regulator speeds survived drift here. Drift begun before the sheet has ever been active seals it.
- **Death can be partial**: regions seal one by one, leaving a patchwork of living and dead parts, out of step.
- **A little drift can make the rhythm regular.**

## Noted, not pursued

What sets the period (tiring rates, the average's timescale); a longer settle at the slow speed (does it live once woken?); a
floor under the target (a minimum "normal") and whether that alone prevents death; something that wakes dead regions (input,
neighbours: B-50); more seeds, especially for the band of survival and the partly dead sheet.
