# C301 · Disclosures

## Crutches carried in

From C294 and C296: the partner search (the code picks the source cell; T-03); bundles of 6 needing 3; growth and pruning windows
and chances; the world encoder; deletion by pruning; self-balancing's average rate and bounds; tiring in place of the wipe; the
fixed hierarchy and wired modules. In the shared arm, from C300: **the neighbourhood average computed by the code**.

## Crutches removed

**The single fixed target**, in the own and shared arms (each cell's own drifting target).

## Crutches added

None beyond the neighbourhood average (shared arm). The split into kept and neglected pairs is the world's design.

## Changed after the run

Nothing. No checks added.

## Weak spots in the code and design

- **The split is confounded with how well pairs were learned.** The random split (seed 6300001) put pairs that this substrate
  learned better into the neglected group: after learning, neglected recall was 3 times kept recall in the fixed arm, before any
  neglect. I chose the split blind and didn't check its balance beforehand. The findings read changes through the neglect, not
  end levels; even so, a group that starts weak may have less to lose and more to fall into (kept 6.3% → 0.0%).
- **One seed and one split.** Kept recall in the fixed arm rests on 3 of 32 things at the start.
- **The recall test runs mid-run** (after learning) on a copy of the sheet's state, restored afterwards (on cells and tiredness).
  Pending pruning timers and the running averages are untouched by the test. I believe the restore is exact for what the next
  sweep uses; it was not checked against a run without the mid-run test (the fixed arm's learning phase matched C296, but that is
  before the test).
- **The kept things' own activity was not read** (only the neglected things'); "kept things ran above their targets" is inferred
  from their offsets rising.
- Recall uses offsets as they stand and no regulator, so it reads thresholds directly; a test with the regulator running (C295)
  might differ.
