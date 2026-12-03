# C291 · Disclosures

Written 2026-12-02. See the practice in [the backlog's README](../../../docs/backlog/README.md) and [the crutch
register](../../crutch-register.md).

## Crutches carried in

C290's substrate (fixed hierarchy, fully wired modules, bundles of 6 needing 3, all present, t 0.5, rivalry within 4 at
β 1, most open gate) and C275's self-balancing (rate 0.01, speed 0.05, bound ±10).

## Crutches added

- **A region-level discomfort signal computed by the code** (the mean of a region's cells' running averages, minus its
  target), broadcast to the other regions. "Doing the thinking": no cell computes it. Broad, population-level signals are
  what modulators are thought to be, but how such a signal would be computed by the substrate isn't modelled.
- **The regions (quarters), their set points, the couplings, the gains, and the disturbance protocol** (holding a whole
  region on, then off).

## Crutches removed

None.

## Weak spots and faults

- **The signal is unbounded and added on top of the bounded regulator,** so at gains of 0.5 and up it can push thresholds
  far past anything the regulator can answer (shifts of tens to hundreds). Many of the lock-in states follow from this;
  a saturating signal could behave very differently. This is the main design choice the results depend on.
- **The arithmetic assumed settled discomfort of about ±1;** once a loop runs away, discomfort reaches tens, so the map's
  gains were mostly far stronger than intended. The gentle regime lies below the map.
- **"Recovery" is relative to each run's own settled energy,** so in locked states (flooded, dark, winner-take-all) it
  reads as 10 sweeps or "none" and means nothing. Recovery is only meaningful for runs that were settled and active.
- **Energy counts a dark region's whole target as discomfort,** so settings that silence quiet-target regions can look
  calmer than they are.
- **One seed; the same seed for every run.** Which region wins a winner-take-all may depend on it.
- **A wording error, corrected after C291 was written up:** the chase was first described as "opposite quarters" moving
  in opposition. The pairs measured (regions 0 and 2, 1 and 3) are opposite each other round the coupling ring, not
  opposite on the sheet (they are vertical neighbours). The numbers were right; the description was corrected.
