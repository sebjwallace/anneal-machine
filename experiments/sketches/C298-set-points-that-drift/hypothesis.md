# C298 · Set points that drift: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Backlog B-49, first of the adaptive set points
thread (the owner's go-ahead). **Where it sits: exploratory.** Not a fix for anything; what does the substrate become when
each cell's sense of "normal" comes from its own history?

## The substrate (kept plain: no learning)

C294's sheet (64 × 64 cells, 256 modules of 4 × 4) with **block gates only** (each cell listens to the other 15 cells of its
module, needing 7.5), local inhibition (reach 4, β 1), temperature 0.2, **tiring 0.05 / 0.9** (C296, now standard). No bundle
gates: modules don't talk to each other except through inhibition. Self-balancing as C286 (running average rate 0.01, offset
speed 0.05, offsets bounded ±10), **with each cell's own target**.

## The drift (the one new thing)

Each cell's target moves towards its own running average: target += **drift** × (average − target), every sweep, kept between 0
and 1. **Drift 0** (fixed at 0.03, the control), **0.0001, 0.0003, 0.001** per sweep (set points that follow over about
10,000, 3,300 and 1,000 sweeps). All four arms start from the same state and random seed.

## The world, in three phases

1. **Settle** (3,000 sweeps): no input, target 0.03 everywhere, no drift in any arm.
2. **Busy** (6,000 sweeps): one quarter of the sheet (a level-4 block: 64 modules) is shown things: every 30 sweeps, 8 of its
   modules at random are held for 3 sweeps. The rest of the sheet gets nothing. Drift is on from here.
3. **Quiet** (9,000 sweeps): no input anywhere.

## Readings

Every 500 sweeps: the busy quarter and the rest, each: mean activity (share of cells on, averaged over the window), mean
target, mean offset. At the end: (a) **does normal hold**: the rest's mean target and activity at the end against 0.03; (b)
**after-effects**: the busy quarter's activity against the rest's through the quiet phase (higher: a rebound; lower: a
lingering restraint), against the fixed arm; (c) **memory in set points**: the busy quarter's mean target minus the rest's,
through the quiet phase, and how long until it halves.

## The arithmetic, done beforehand

- **How busy.** Each busy module is shown about every 8 episodes (8 of 64 per 30 sweeps), every 240 sweeps; held 3 sweeps,
  then latched until tiring and its offset release it (C296: tens of sweeps). If on about 25 sweeps in 240, the busy quarter's
  activity is near 0.1, three times the target.
- **Fixed set point (drift 0).** The busy quarter's offsets rise to restrain it (towards +3 to +5). When the world goes quiet
  its activity falls to near 0 and offsets fall at about 0.05 × 0.03 = 0.0015 a sweep: from +4 to the point where a silent
  module can fire by itself (an off module's gate margin is −7.5, so an offset below about −7.5) takes roughly 7,000 sweeps.
  So even with fixed set points, the busy quarter should stay quieter than the rest for most of the quiet phase: a lingering
  restraint, not a rebound.
- **Drifting set point.** During the busy phase the busy quarter's target climbs towards its activity (at 0.001, most of the
  way to 0.1 within the 6,000 sweeps; at 0.0001, about 45% of the way, to about 0.06). Its offsets need to rise less. In the
  quiet phase, with its target high, offsets fall faster (0.05 × 0.1 = 0.005 a sweep at drift 0.001): the busy quarter
  should reach self-firing sooner than with a fixed set point and, wanting more activity than the rest, fire more: a
  **rebound**, lasting about as long as the target takes to drift back (around 1,000 sweeps at 0.001, much longer at 0.0001).
- **What holds normal.** With drift, any level where activity equals target is at rest for the regulator: nothing pulls the
  rest of the sheet back to 0.03. Its level may wander. One possible runaway: a silent cell's target drifts to 0, and with
  target 0 the regulator stops pushing it to fire (average 0 equals target 0), so silence could be self-sealing. I don't
  know whether spontaneous firing (temperature, offsets near the bound) prevents that. The other way (towards everything on)
  is held back by tiring and inhibition.

## What counts as "something emerging" (set beforehand, in general terms)

A rebound in the busy quarter after the world goes quiet that isn't there with fixed set points; the busy quarter's history
readable in its set points long after the world went quiet; and whatever the overall level does with nothing anchoring it
(holds, wanders, falls silent, climbs). Equally, nothing: set points that drift and change little.

## What might happen

My guess: fixed set points give a long lingering restraint in the busy quarter; drift turns that into a rebound, larger and
earlier with faster drift; the busy quarter's targets stay apart from the rest for thousands of sweeps at the slow drifts
(a memory in expectations). The overall level drifts downwards slowly with faster drift, and the open question is whether
it falls into silence.
