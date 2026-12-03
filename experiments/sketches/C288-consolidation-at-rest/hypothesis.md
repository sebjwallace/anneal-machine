# C288 · Consolidation at rest: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. The owner's choice after C287. Frontier F-02,
gap G-01.

**Where it sits: in between.** C287 suggested two things worth looking into: rest as a time when learning could act on
replay (consolidation), and recall being stronger when the regulator has lowered its brake. This looks at both, with
controls, and isn't tuned towards either outcome; replay during learning could as easily blur what was learned.

## The questions

1. **Consolidation:** if growth and pruning stay switched on while a learned substrate rests and replays, do partner
   routes hold or strengthen and stray routes get pruned (cleaner learning), or does replay link things that happen to
   wake at the same time (blurred learning)?
2. **Recall along the brake's cycle:** C286's recall was weak because the regulator held relay down. At rest the
   regulator lowers and raises its brake on a slow cycle. Is recall stronger at moments when the brake is low?

## The substrates

C286's final substrates, as rebuilt in C287 (`state-pairs-on.json`, `state-none-on.json`, copied from C287's folder;
`learn.js` is copied too and rebuilds them exactly, checked against C286's numbers): learned with self-balancing (217
partner routes, 54 others), and its no-pairs control.

## Rest, with and without learning (chosen beforehand)

Rest as C287: cleared, no input, cells regulating (target 0.03, speed 0.05), 3,000 sweeps, at **temperature 0.2 and
0.4**. Two arms:

- **Learning off:** as C287.
- **Learning on:** C286's growth and pruning, unchanged, applied to **windows of 30 sweeps** in place of episodes (rest
  has no episodes): a module counts as lit in a window if 12 of its 16 cells were on at once at some sweep in it; after
  each window, a bundle whose source lit and whose receiver didn't withers with chance 0.1, and each empty slot of a lit
  module sprouts with chance 0.1 (s, as in C286's fast-growth run) from a module lit in the same window. The window length
  is a choice made here (C286's episodes ran 6 to 60 sweeps).

## Readings

- **Routes** at the end of rest: partner, same thing, other (as C284 to C286).
- **Replay during rest:** as C287 (partner active within 20 sweeps of an activation, against other things).
- **Recall probes every 500 sweeps during rest** (6 probes): the substrate's state is copied, and on the copy each of the
  64 things is held for 3 sweeps on a cleared sheet and run 30 sweeps, with the offsets as they stand at that moment and
  not updated during the probe (as C286's recall); partner recall against other things. The probe changes nothing in the
  resting substrate. The mean offset at each probe is recorded beside it, so recall can be read against the brake.
- **Recall at the start** (before rest: C286's 27.7% / 0.3% for the learned substrate) for reference.

## The arithmetic, done beforehand

- During rest, about 2 to 7 things are active at a time (C287), mostly with their partners. In a 30-sweep window,
  partners will usually be co-lit: their routes are answered. Stray routes from a lit thing to one that isn't lit fail
  and can be pruned (54 to begin with).
- **Growth's risk:** two pairs awake in the same window are co-lit, so growth can propose routes between unrelated pairs.
  With about 2 to 7 things active at once, most windows hold one to three pairs; with s = 0.1 per eligible slot, some
  such routes will sprout every few windows. Whether pruning removes them depends on whether those pairs keep waking
  together; since waking order looked random in C287, it should, but slowly.
- **Brake and recall:** C287's mean offsets moved between about 2.7 and 4.0 at rest. A partner bundle relays with margin
  +3 minus the offset: about +0.3 at an offset of 2.7, −1 at 4.0, so partner recall should be clearly stronger at low-offset
  moments if offsets are spread unevenly enough between cells.

## What counts as "something emerging" (set beforehand, in general terms)

With learning on: partner routes holding or growing and stray routes falling (consolidation), or stray routes growing
between pairs that woke together (blurring), in the learned substrate; anything learned by the control at rest. For
recall: recall varying with the mean offset across probes; recall after rest differing from before. Anything else
organised.

## What was given by hand

C286 and C287's crutches; the 30-sweep window; s = 0.1 during rest; two temperatures; six probes.

## What might happen

My guess: with learning on, stray routes are pruned and partner routes hold, so recall after rest is a little cleaner,
but growth adds some routes between pairs that wake together, so the net effect is small at this length of rest. Recall
probes will be stronger when the mean offset is low, perhaps 40% or more against C286's 27.7%. The control with learning
on may start linking things that wake together, learning its own random "pairs" from rest alone, which would be a
surprise worth seeing.
