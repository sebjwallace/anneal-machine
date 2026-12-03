# C300 · Disclosures

## Crutches carried in

As C298 and C299: the fixed hierarchy and wired 4 × 4 modules; self-balancing's average rate (0.01), bound (±10), initial target
(0.03); tiring 0.05 / 0.9. No input, no learning.

## Crutches removed

None beyond C298's (each cell's own target).

## Crutches added

- **The neighbourhood average** (5 × 5 modules) is computed by the code from every cell's running average. A cell can't see 400
  cells' averages; this stands for something that spreads through the sheet (diffusing signal, shared chemistry). Like the
  modulation signals before (C291 to C295), it's the code's doing.
- **The planted dead quarter** is set by hand: at the end of the settle, its cells are switched off, their targets set to 0 and
  their running averages to 0. A condition, not a mechanism.

## A weakness in the planting (found from the results)

The planted cells' **offsets were left as the settle left them** (negative, near the firing point), so some planted modules fired
in the first windows whatever the sharing (rings 1, 3 and 8 above 0.01 at 50 to 2,150 sweeps in every run). The C299 sealed state
has the offsets stopped short of firing; mine started closer to it. So the "first window above 0.01" readings are not revival
times, and I report ring activity over time instead. The difference between the arms (dead stays dead at w = 0; revival at 0.5 and
1) shows after this early firing has died out.

## Not the same as C299

The seed and the settle (8,000 sweeps, fixed set points) differ from C299, as designed, so the conditions named "partial" and
"total" are C299's settings, not its runs. Under "total" with own history, a quarter of the sheet lived (C299: all sealed, having
started before waking). So C299's total death partly reflected drift starting before the sheet woke.

## Weak spots in the code

- One seed. A stable border at about ring 4 is one run's.
- Ring activity is reported every 3,000 sweeps as a 3,000-sweep mean; rings with few cells (ring 8 is one module) are noisy.
- The neighbourhood is clipped at the sheet's edges, so corner and edge modules average over fewer modules; the planted quarter
  sits in a corner, so its deep rings have the smallest neighbourhoods.
- Quarter correlation includes the planted quarter, so it is low partly because that quarter is dead.
