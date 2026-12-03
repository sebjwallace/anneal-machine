# C292 · Gentle modulation: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Backlog B-42, the first item of the modulation
thread. **Where it sits: exploratory.**

## The question

C291: regions broadcasting their discomfort (distance from their set points) to each other locked the sheet into
collective states at gains of 0.5 and up; only at 0.25 did regions stay near their set points, and only one coupling (the
unsigned ring) lowered collective discomfort below the unmodulated level. **Below that, where modulation should nudge
rather than drive: do regions lean on each other and fall together into lower collective discomfort (the owner's
picture), and how does that give way to lock-in as the gain rises?**

## Design (C291's, unchanged except as listed)

C291's substrate, regions (four quarters, targets 0.02, 0.04, 0.06, 0.08), discomfort signal (signed or unsigned, in
percentage points), couplings (inhibitory, excitatory, mixed ring), temperature 0.3, self-balancing. Changes, chosen
beforehand:

- **Gain mapped evenly from 0 to 0.3 in steps of 0.05** (0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3).
- **Two seeds** (C291 had one; which region wins may depend on it).
- **Shorter run:** settle 3,000 sweeps, flood region 0 for 200, then 1,800 more (to 5,000); C291's silence phase is
  dropped (it recovered within 10 sweeps everywhere).
- **A label per run, set here** (over sweeps 2,000 to 3,000; "dark" means under 0.3% of a region's cells on): **dark** (all
  four dark); **flooded** (all four over 50%); **winner** (one region over three times its target, the others dark);
  **chase** (regions opposite each other round the ring (0 and 2, 1 and 3) correlated below −0.7 in both pairs, and spread of discomfort over 10 points in every
  region); **near set points** (every region within half to twice its target); **other** (anything else, described).
- **Energy read two ways:** C291's (sum of |discomfort|, counting a dark region's whole target), and **among active
  regions only**, so silencing a quiet region can't make the system look calmer.

## The arithmetic, done beforehand

Settled discomfort wanders by about ±1 to ±7 points (C291's spread at gain 0), so at gain 0.1 a sender shifts thresholds by
about ±0.1 to ±0.7, at 0.3 by about ±0.3 to ±2, per sender; the regulator's own offsets sit at 3 to 5. So below about 0.1
modulation should be a small nudge, and lock-in should start somewhere between 0.2 and 0.5, earliest for excitation (which
locked at 0.25 in C291).

## What counts as "something emerging" (set beforehand, in general terms)

A range of gain where collective energy (both readings) falls below the unmodulated level with all regions active; a sharp
or gradual change from that to lock-in; differences between couplings and signals in where the change comes; regions
leaning towards each other's levels (their shares moving closer together, or apart); anything else organised.

## What was given by hand

C291's crutches (see its disclosures), including the region-level signal computed by the code and its having no ceiling;
the gains, seeds, labels and run length.

## What might happen

My guess: at gains up to about 0.1 nothing much changes (energy within noise of the unmodulated level); between 0.1 and 0.2
some couplings (the unsigned ring, perhaps inhibition) lower energy a little with regions active, while excitation locks in
first (flooding near 0.2); by 0.3 inhibition with direction starts to pick winners. Whether the energy dip is real or
within the spread between the two seeds is the open part.
