# C298 · Disclosures

## Crutches carried in

The fixed hierarchy and fully wired 4 × 4 modules (block gates); the world encoder (modules held for 3 sweeps); self-balancing's
settings (rate 0.01, speed 0.05, bound ±10, initial target 0.03); tiring at 0.05 / 0.9 (C296). No learning, so none of the
learning crutches (partner search, wipe, bundles) are involved.

## Crutches removed

**The single fixed target for every cell** (since C275 and C286), in the three drift arms: each cell's target is its own and
moves with its own history.

## Crutches added

None. The drift rule uses only the cell's own running average.

## Changed after the first run

Nothing. No checks added.

## Weak spots in the code

- **One seed.** The rest's rhythm is irregular, and the busy quarter's activity ÷ the rest's swings widely with it; the table
  uses absolute activity where possible. The timing of bursts in one run is not a measured average.
- **The run is short for the fixed arm**: its burst was still going at the end (18,000), so its peak may be cut off.
- **Readings are windowed** (500 sweeps): "silent until about" is read to the nearest window.
- Activity is averaged over the window but target and offset are read at the window's last sweep.
- The target's bounds (0 to 1) were never reached; the offsets' bound (±10) neither.
- Drift starts when the busy phase starts, so the busy quarter's and the rest's set points begin to separate at once; the
  rest's target also moved during the busy phase (it was silent then), so "the gap" compares two moving things.
