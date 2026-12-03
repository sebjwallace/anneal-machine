# C291 · Modulation from discomfort: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Backlog B-13 (modulation), after a
conversation with the owner. Frontier F-01.

**Where it sits: exploratory.** The owner's picture is a starting point, not a claim to test: "we're not trying to prove
anything... we are here to watch, observe, learn, and be inspired."

## The owner's picture (2 December 2026)

A system is a set of interconnected subsystems, each with a set point (a comfort level, a band). Away from it, a subsystem
is uncomfortable and acts to correct itself; at it, it is passive, like a thermostat at temperature sending nothing.
**Modulation** is how subsystems signal one another while out of balance: a subsystem's corrective activity propagates
to others and disturbs or modulates their dynamics; each in turn has its own set point. The owner's first guess: such
signals are often gating or inhibitory, possibly excitatory; "a high energy state is disturbance", where things are away
from their set points.

## How it is put into the substrate

The substrate already has the selfish half: each cell steers its own threshold towards a target level of activity
(C275's self-balancing), and C290 found that regions regulated this way ignore one another. This adds the other half:
**a region's discomfort is broadcast to the other regions and shifts their cells' thresholds.**

- **Regions:** the four 32 × 32 quarters of the sheet (the wiring's level-4 blocks), with **different set points**: targets
  **0.02, 0.04, 0.06, 0.08**.
- **A region's discomfort:** the mean of its cells' running averages minus its target, **S** (signed: too busy is
  positive, too quiet negative), in percentage points (0.01 = 1). At its set point a region's S is near 0: it sends
  nearly nothing.
- **The signal:** either **signed** (S itself: "too busy" and "too quiet" push opposite ways) or **unsigned** (|S|: "I'm
  uncomfortable", one way only).
- **The effect:** every cell of a receiving region has its threshold shifted by gain × the sum of the signals from the
  other regions, in a direction set by the coupling: **inhibitory** (a positive signal raises the receivers' thresholds,
  making them harder to light), **excitatory** (lowers them), or **mixed** (each region excites the next round a ring,
  0 → 1 → 2 → 3 → 0, and inhibits the one after). The shift is added on top of each cell's own regulation; it doesn't
  change the cell's own set point.
- **Gain** (threshold units per percentage point), mapped: **0** (no modulation: C290's autonomous regions), **0.25, 0.5,
  1, 2**.

## The substrate and the run

C290's: modules and bundles with all bundles present (C281 Part 3's arm N), t 0.5, most open gate, rivalry within 4 at
β 1, self-balancing (rate 0.01, speed 0.05, bound ±10), temperature 0.3, no input. Each run: **3,000 sweeps** to settle;
then a **flood**: every cell of region 0 held on for 200 sweeps (3,000 to 3,200), then let go; then **2,000 sweeps**; then a
**silence**: every cell of region 0 held off for 200 sweeps (5,200 to 5,400), then let go; then 1,600 sweeps (to 7,000).
The same seed for every run. 3 couplings × 2 signals × 4 gains + the gain-0 run = 25 runs.

## The arithmetic, done beforehand

- From C290, a settled region's share on wanders by about ±0.01 around its target, so S is about ±1 and a signal at gain
  1 shifts other regions' thresholds by about ±1 per sending region: comparable to the regulator's own corrections (offsets
  of 3 to 5). At gain 2 and three senders, shifts of several units are possible: enough to silence or ignite a region.
- During the flood, region 0's share on goes to 1, its running average rises at 0.01 per sweep towards 1, so S climbs to
  tens of percentage points within 200 sweeps: a very loud signal. Inhibitory coupling would push the other three regions
  hard towards silence; excitatory, towards flooding; unsigned and signed differ only in sign here. After release, region
  0's cells carry very high offsets (they rose during the flood) and go dark, so S turns negative: with a signed signal
  the push on the others reverses; with an unsigned one it doesn't.
- Two regions pushing each other away from their own set points could fight without end (two thermostats, one room).
  Whether the collective discomfort ("energy", the sum of |S| over regions) settles lower with modulation than without, or
  higher, or oscillates, isn't predicted.

## Readings

Every 10 sweeps, per region: share on and S. **Energy** = the sum of |S| over the four regions. Per run: mean energy over
sweeps 2,000 to 3,000 (settled) and over the last 1,000; swings (how many times each region's S changes sign in the
settled window, and its spread); correlation between regions; for the flood and the silence: the largest |S| reached by
each of the other regions during and after, and the time after release until energy returns to within 1.5 times its
settled level (capped at the next phase).

## What counts as "something emerging" (set beforehand, in general terms)

Collective energy lower (or higher) with modulation than without; regions settling somewhere other than their own set
points as a group; lasting oscillation or tension between regions; a disturbance in one region spreading as discomfort
through the others, being absorbed, or echoing back; differences between signed and unsigned, or between couplings;
anything else organised.

## What was given by hand (crutches)

The substrate's (see C290's disclosures). New: **the region-level discomfort signal is computed by the code** (the mean of
a region's cells' averages), a crutch of the "doing the thinking" kind, though broad, population-level signals are what
modulators are thought to be; the regions (quarters), set points, couplings, gains, the disturbance protocol.

## What might happen

My guess: inhibitory coupling calms the system (a busy region quietens the others, lowering energy) but may make regions
fight for activity; excitatory coupling makes discomfort contagious and may set off sheet-wide swings at higher gains; the
mixed ring may oscillate (a chase round the ring). After the flood, a signed signal may set off a rebound (others pushed
one way, then the other), an unsigned one a long silence. I hold all of this loosely.
