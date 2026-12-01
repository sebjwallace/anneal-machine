# C276 · Balance on memories: findings

Run: `ARM=off node run.js` (about 35 seconds), `ARM=0.1 node run.js` and `ARM=0.2 node run.js` (about 70 seconds each),
`PART=A node run.js` (about 45 seconds); `node lab/test-gated.js` first (eight tests). Deterministic. Design in
hypothesis.md, written before any code was run. Date: 2026-12-01. Frontier F-01, backlog B-25. **Nothing in the runs was
changed after them.**

**Disclosed after the runs: a relabelling of the outcome.** The rule for "alive with relighting" (something lit at the
end, short of latched, at least one memory switching on in the last 1,000 sweeps) was set beforehand. Reading the runs, it
also catches **whole-sheet swings** caught lit at the end: nearly every memory switching on together (about 100 on, and
often about 100 off) between checks. Those aren't circulation. So below, a run is called **swinging** when 90 or more
memories switched on, or 90 or more switched off, within the last 1,000 sweeps; **circulating** when memories switched on
and the sheet was neither swinging nor latched. This reads the printed counts only; the outputs are unchanged and keep the
original labels.

**Accepted crutches:** C269 Part 3's sheet and flashes; C275's self-balancing rule, unchanged; two targets and two speeds;
3 sheets (Map B), 4 trials (Map A).

## In short

**On the memory sheet, self-balancing didn't find the band. It turned the sheet into one slow, whole-sheet swing:
nearly every memory lighting together, then nearly all going dark together, again and again. It removed the latch, but it
also destroyed the hand-found band where activity circulated. A lone memory did "relight" under self-balancing, but only
as part of the whole sheet igniting at once. This is C275's failure at weak rivalry, now on memories: with no rivalry,
nothing makes neighbouring cells differ, so they regulate in unison.**

- **Without self-balancing (the control), C269 reproduced exactly:** latched at tiring 0 (every sheet, every
  temperature), circulating at tiring 0.02 in 4 of 9 runs (temperatures 0.35 and 0.5; e.g. sheet 0 at 0.35: 84, 63, 64,
  55, 38, 64 memories lit every 500 sweeps), dark at 0.05 and up.
- **With self-balancing, no latch anywhere.** At tiring 0, every setting ended dark, swinging or nearly empty: the sheet
  lit fully at the start (100 memories), then busy cells made themselves harder to light and it dropped.
- **Whole-sheet swings.** At the faster speed (0.05) especially, most runs show about 100 memories switching on and about
  100 switching off within the last 1,000 sweeps (for example target 0.2, temperature 0.5, tiring 0.05, sheet 0: lit 0,
  100, 0, 100, 0, 100 every 500 sweeps). The sheet flooded and emptied as one, on a cycle of several hundred to a thousand
  sweeps.
- **The circulating band was lost.** At tiring 0.02, where the control circulated in 4 of 9 runs, self-balancing gave
  dark runs (speed 0.01, both targets: 0 of 9 alive) or swings (speed 0.05). No setting with self-balancing showed the
  control's kind of circulation (a partial, changing set of memories).
- **By the original labels**, "alive" runs were 0 of 45 (target 0.1, speed 0.01), 8 of 45 (target 0.1, speed 0.05), 6 of
  45 (target 0.2, speed 0.01) and 12 of 45 (target 0.2, speed 0.05), against 4 of 45 off. **Relabelled**, nearly all of
  those are swings caught lit: switching counts of +98 to +101 in the last 1,000 sweeps. The exceptions are a handful of
  runs with small numbers lit at the end (1, 2, 4 or 42 memories, switching on and none off), which look like the start of
  the next ignition rather than circulation.
- **Map A, one memory: relit only with the whole sheet.** Without self-balancing, as C269: a timer (latched at tiring 0;
  423 sweeps at 0.02; 72 at 0.1; no relighting). With self-balancing, relightings rose (up to 4 per trial, in all 4 trials
  at tiring 0.1, target 0.2, speed 0.05), but in every such setting 99 other memories also lit: the lone memory came back
  only because the whole sheet ignited.

## Results

**Map B** (3 sheets; per sheet, memories lit at the end, switched on / off in the last 1,000 sweeps; relabelled outcome)

| self-balancing | tiring 0 | tiring 0.02 | tiring 0.05 | tiring 0.1 | tiring 0.25 |
|---|---|---|---|---|---|
| off | latched (all) | circulating 4 of 9 (temperatures 0.35, 0.5); dark otherwise | dark | dark | dark |
| target 0.1, speed 0.01 | dark (all) | dark | dark | dark | dark |
| target 0.1, speed 0.05 | dark, one with 1 lit | swinging (+98 to +100) or dark | swinging or dark | swinging or dark | swinging or dark |
| target 0.2, speed 0.01 | dark (all) | dark | dark, one with 4 lit | 3 swinging lit (+100, +42) | swinging or dark |
| target 0.2, speed 0.05 | dark or near-empty (−100) | swinging (+100) or dark | swinging (+99 to +100) | swinging | swinging, dark, one with 2 lit |

Every run, with lit memories every 500 sweeps and offset spreads, in out-B-*.txt.

**Map A** (one memory, temperature 0.35, 4 trials)

| tiring | self-balancing | lasts (median) | relightings (trials with 2+) | others lit (ever) |
|---|---|---|---|---|
| 0 | off | 3,000 (latched) | 0 | 1.3 |
| 0 | on (four settings) | 885 to 2,741 | 0 to 1.0 | 1.8 to 99 |
| 0.02 | off | 423 | 0 | 1.0 |
| 0.02 | on | 311 to 2,998 | 0 to 1.3 (0 to 1) | 1.3 to 99 |
| 0.1 | off | 72 | 0 | 0.8 |
| 0.1 | on | 69 to 2,652 | 0 to 4.0 (0 to 4) | 0.8 to 99 |

Wherever relightings appeared, others lit was 99: the whole sheet.

## Reading it

**The prediction from C275 held, in the unwanted direction.** C275 found that self-balancing settles a sheet only where
something makes neighbouring cells differ; at weak rivalry, cells regulated in unison and the sheet swung as one. The
memory sheet has no rivalry at all, and its memories overlap, so lighting spreads through shared cells until nearly
everything is on. Then every cell is equally busy, every cell raises its threshold at the same rate, and everything drops
together. In the dark, every cell lowers its threshold at the same rate, and everything ignites together. The regulation
turns a sheet that would latch or die into one that cycles between the two.

**It also wiped out the one thing that worked by hand.** The circulation C269 found needed memories to be out of step
with each other (staggered flashes, tired at different times). Self-balancing pulls every cell towards the same level on
the same clock, which erases exactly that difference.

**So the mechanism isn't universal as it stands.** It found the band on a sheet with rivalry (C275) and failed on one
without. That supports the narrower statement made before this run: local self-balancing can find and hold a band where
parts can sense the thing that defines it **and something makes neighbouring parts differ**. Here nothing did.

**The swing itself is worth a note.** A slow whole-sheet alternation between nearly everything on and nearly everything
off, with no input, looks a little like the slow "up and down" states of sleeping cortex. That's a resemblance only, not
something tested.

## What it means (observations for the table)

- **On overlapping memories with no rivalry, self-balancing doesn't hold the substrate in a band: it makes the whole sheet
  swing between flood and darkness, together, on a slow cycle.**
- **It removes the latch but also the hand-found circulation**, which depended on memories being out of step.
- **A lone memory relights under self-balancing only as part of the whole sheet igniting.**
- **Self-balancing needs something that makes neighbours differ** (rivalry, in C275); without it, regulation becomes
  unison.

## What was given by hand (how much to trust it)

C269's sheet (no rivalry), the flashes, C275's rule unchanged (on purpose, to test it as it was), two targets and speeds,
3,000 sweeps (swings may have longer cycles than seen), 3 sheets and 4 trials. The relabelling of outcomes is disclosed
above.

## Noted, not pursued (backlog B-25)

The memory sheet with rivalry added (C267 and C268's inhibition between non-partners), with and without self-balancing,
since rivalry was what let C275 settle; self-balancing that differs from cell to cell (different targets or speeds), as
another way of making neighbours differ; the whole-sheet swing over long runs (its period, and what sets it).
