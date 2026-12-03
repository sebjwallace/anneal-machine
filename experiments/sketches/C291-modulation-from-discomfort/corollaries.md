# C291 · Corollaries and conjectures

Written 2026-12-02, after the run. Corollaries follow from what C291 measured, under its rules. Conjectures are
inferences: **none has been tested**.

## What C291 established (the ground)

Four regions with different set points, each cell regulating itself; each region's discomfort (its distance from its set
point) broadcast to the others, raising or lowering their thresholds by a gain. At all but the weakest gain, the signals
overwhelmed local regulation and locked the sheet into a collective state set by the coupling's signs: winner-take-all
(inhibition with direction), collective silence (inhibition without), flood or a two-state switch (excitation), a chase
between regions (a mixed ring). Collective discomfort was rarely lower than without modulation.

## Corollaries

1. **Region-wide signals about discomfort make regions act together, decisively.** Where C290's regions ignored each
   other, modulated regions make collective decisions: one wins, all go quiet, all flood, or they take turns.
2. **The sign structure of the coupling is the decision rule.** Mutual inhibition gives competition; excitation gives
   contagion and switching; a ring of mixed signs gives a rhythm. The rule each region follows is the same throughout.
3. **Signals that grow with discomfort and act on whole regions can outrun local regulation.** Self-correction that is
   slow and bounded can't contain coupling that is fast and unbounded.

## Conjectures (untested)

4. **Modulation is selection.** Winner-take-all between regions is a way to choose: of several regions that could be
   active, one is, and the rest wait. On a learned substrate, regions holding different assemblies could compete through
   their discomfort, so the substrate settles on one interpretation at a time, at the level of regions rather than cells.
5. **A switch is a memory.** The bistable form (dark until disturbed, then flooded for good) holds a single bit of the
   substrate's history at the level of the whole sheet: whether a disturbance happened. Signals of this kind could hold
   context or mode (awake or at rest, learning or recalling) for as long as nothing resets them.
6. **The chase is a clock.** The mixed ring's swings are a rhythm no region has alone. A substrate with such a ring could
   pace other processes (when to learn, when to recall) from its own modulation.
7. **Balance needs modulation to nudge, not drive.** The owner's picture (subsystems falling together into a lower-energy
   state) may hold where signals are weak relative to self-regulation or saturate: then each region still finds its own
   comfort and only leans on others. The one setting that lowered collective discomfort (the unsigned ring at the weakest
   gain) points there.

## Predictions for experiments (untested)

- **Finer, weaker gains (0 to 0.25):** collective discomfort will fall below the unmodulated level somewhere in that range
  for some couplings, then rise as the gain grows past a point where loops run away (conjecture 7).
- **Saturating signals** (discomfort capped): winner-take-all and switching will remain but become gentler and reversible;
  floods will stop being permanent.
- **Modulation on a learned substrate:** regions will compete, and recall will pick one thing at a time (conjecture 4).
- **A delayed or smoothed signal:** the chase will slow and may become regular (conjecture 6).

## Limits

One substrate, four regions as quarters, one seed, unbounded signals, region-wide modulation computed by the code, no
learning, gains mostly beyond the gentle regime.
