# C293 · Local modulation: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Backlog B-46, brought forward in the modulation
thread after C292 (the owner agreed). **Where it sits: exploratory.**

## The question

C291 and C292 modulated with one signal per quarter of the sheet, computed by the code, unbounded and in absolute points:
strong signals locked the sheet into collective states, weak ones were absorbed. **What happens when each module sends its
own discomfort only along its own bundles, to the modules it actually connects to?** Does influence travelling through the
structure make whole-sheet decisions, patterns in space (patches of competition, waves of restraint), coordination along
the wiring, or nothing?

## Design

C291's substrate (C281 Part 3's arm N: all bundles, fully wired 4 × 4 modules, bundles of 6 needing 3 at levels 2 to 5,
t 0.5, most open gate, rivalry within 4 at β 1), self-balancing (rate 0.01, speed 0.05, bound ±10), temperature 0.3, no
input, and C291's set points by quarter (0.02, 0.04, 0.06, 0.08), so results can be read against C291 and C292.

- **A module's discomfort:** the mean of its 16 cells' running averages minus their target, in percentage points (as
  C291, but per module). A module can be at most about 98 points too busy or 8 points too quiet: bounded by its size.
- **Where it goes:** along the module's own bundles. Each module receives bundles from up to four source modules (one per
  level); every cell of a receiving module has its threshold shifted by gain × the sum of its sources' signals, raised
  (**inhibitory**) or lowered (**excitatory**). Signals **signed** or **unsigned** as before. No region-wide number exists.
- **Gain** (per sending module), mapped: **0, 0.05, 0.1, 0.2, 0.4, 0.8**. Two seeds. 2 couplings × 2 signals × 5 gains + 1
  = 21 settings × 2 seeds.
- **Run:** 3,000 sweeps to settle, a flood of quarter 0 (all its cells held on) for 200 sweeps, then 1,800 more (to
  5,000), as C292.

## The arithmetic, done beforehand

A settled module's discomfort wanders more than a quarter's (16 cells against 1,024): perhaps ±5 to ±20 points as a
module's activity comes and goes. With up to four senders, a receiving module's shift at gain 0.1 could reach a few units,
comparable to the regulator's offsets (3 to 5), and at 0.8 tens of units. So lock-in, if it comes, should appear at lower
gains than in C291 per unit of gain, but locally: a module and the few it reaches. A flood of a quarter sends large signals
along every bundle leaving it, to modules all over the sheet (bundles at level 5 cross the sheet).

## Readings

As C292 (labels by quarter, collective discomfort by quarter), plus readings at the level of modules, over sweeps 2,000 to
3,000: the share of modules dark (under 0.3% of cells on over the window), near their set point (half to twice), and busy
(over twice); **patchiness**: the correlation between each module's mean activity and the mean of its four grid neighbours
(near 0 for no spatial pattern, positive for patches, negative for a checkerboard); **coordination along the wiring**: the
mean correlation over time between modules joined by a bundle, against pairs not joined at the same distance; and the
spread of activity across modules within a quarter (does modulation make modules within a region alike or different?).

## What counts as "something emerging" (set beforehand, in general terms)

Patterns in space that no quarter-level signal could make (patches, checkerboards, fronts); modules joined by bundles
moving together, or against each other, more than others; whole-sheet lock-in appearing or not; a flood spreading along the
wiring rather than by region; differences between couplings and signals; anything else organised.

## What was given by hand (crutches)

The substrate's (see C290 and C291's disclosures). **Module-level discomfort computed by the code** replaces C291's
region-level signal (a smaller crutch of the same kind: a module's cells' average is not something any one cell knows,
though it travels along the module's own bundles). The set points, couplings, gains, seeds and readings.

## What might happen

My guess: at weak gains, nothing visible; around 0.2 to 0.4, excitation makes clusters of busy modules along the wiring
(each busy module encouraging the ones it reaches) and eventually floods; inhibition makes busy modules restrain the ones
they reach, producing a mixed pattern of busy and quiet modules (a checkerboard along the wiring, not in space), with
quarters no longer behaving as units. No whole-sheet winner, because no module can be heard by more than a few others.
