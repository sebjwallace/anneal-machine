# C304 · A clean band test: findings

Run: `node lab/test-gated.js` (9 tests) first; then `ARM=target-r8|target-r16|target-r32|target-r16-noprune|e-low-r8|e-mid-r8|e-high-r8|e-mid-r16
node run.js` (about 2.5 minutes each). Deterministic. Design in hypothesis.md, written before the run code. Date: 2026-12-02. Follow-up to
B-53 and B-54. **Where it sits: exploratory (a measurement). Nothing was changed after the run. Every wiring was regrown exactly (link
counts equal to C302's and C303 Part 2's). The chart `damage-all.png` was drawn afterwards from the saved results (`plot.py`).**

## In short

**With the noise taken out of the test, the two kinds of grown wiring carried a nudge in two different ways. The fixed-target wirings
(C302) gave a broad spread of outcomes: some nudges died at once, others reached a few cells, dozens, or a few hundred. The unpruned mesh
gave the broadest, falling smoothly from small to large across 8 doubling bins with no gaps, the only grown wiring to meet the band's mark
set beforehand; the pruned ones at reach 8 and 16 spanned 7 bins with one gap. The energy wirings (C303) almost never let a nudge die (none
of 64 at middle and high supply) and sent it to a typical size, a hundred to a few hundred cells, each time: all or nothing at low supply,
nearly always something at the others. So the fixed target's wiring sits nearer the band; the energy budget's sits on the side where
activity carries, but to a characteristic size, not every size. The long links did most of the carrying: removed, nudges mostly died
(except at high supply, where modules and inhibition alone carried 30 to 90 cells). Nothing spread beyond about 12% of the sheet anywhere.**

| wiring | damage: mean, median, largest | died (of 64) | doubling bins occupied, gaps | band's mark | long links removed: mean, died |
|---|---|---|---|---|---|
| fixed target, reach 8 | 38, 37, 158 | 9 | 7, 1 | no (one gap) | 8, 44 |
| fixed target, reach 16 | 23, 13, 424 | 13 | 7, 1 | no (one gap) | 0, 60 |
| fixed target, reach 32 | 42, 18, 493 | 0 | 5, 2 | no | 4, 48 |
| fixed target, reach 16, no pruning | 25, **2**, 215 | 12 | **8, 0** | **yes** | 1, 44 |
| energy, low supply, reach 8 | 105, 122, 198 | 13 | 4, 3 | no | 0, 63 |
| energy, middle supply, reach 8 | 196, 216, 411 | **0** | 6, 1 | no | 16, 19 |
| energy, high supply, reach 8 | 226, 227, 405 | **0** | 3, 0 | no | **58**, 0 |
| energy, middle supply, reach 16 | 244, 292, 506 | **0** | 4, 1 | no | 3, 43 |

(Damage: cells outside the nudged module that differed at any of 30 deterministic sweeps; 64 trials from 4 moments of each run.) Two
reference lines from the same mark: with long links removed, the fixed-target reach-8 sheet and the energy middle-supply sheet also met
"6 bins, no gaps", at small sizes (largest 50 and 57 cells).

- **Fixed target: broad.** The shape is the band's in kind (outcomes at many scales), though at reach 8 and 16 a gap or a lone large spread
  broke the mark.
- **No pruning: the broadest, and small.** The median nudge changed 2 cells, the largest 215, with counts falling smoothly in between. The dense
  unpruned mesh of thin, mixed gates (purity 0.39) behaves most like the band.
- **Energy: a characteristic size.** At middle and high supply every nudge spread, mostly to 128 to 511 cells; at low supply, either nothing (13)
  or 64 to 255 cells. Narrow, as C303 found with noise, so the narrowness was not the noise.
- **What carries it.** Removing the long links cut damage to near nothing in most wirings (60 of 64 died at reach 16): the grown wiring does the
  carrying. At high supply, modules and inhibition alone carried 30 to 90 cells: the sheet was busiest there (activity 0.11), so a disturbance
  had more ready neighbours to tip (a reading, not measured).
- **The noise had inflated C303's numbers for the fixed target** (C303, with shared noise: mean 202, all in 3 bins; here: 38 across 7).

## Reading it

**Why the budget gives a characteristic size.** Under the energy rule, a cell's readiness follows its stored energy, and in a running sheet many
cells hold enough to be near firing. A nudge then tips a neighbourhood of ready cells until it reaches cells that are spent, then stops. Its reach
is set by how large the patches of ready cells are, which is much the same everywhere: a typical size. Under the fixed target, readiness varies
more from cell to cell (offsets spread by each cell's history), so some nudges meet unready cells at once and some find long paths: many sizes.

**Why the mesh is broadest.** Unpruned wiring is dense but weak: every gate is a mix, rarely opened by any one module. A nudge has many possible
paths, each unlikely; a few succeed by chance of alignment, most don't. That is close to the classic picture of the band: each event causing about
one more on average. Pruning made wiring cleaner and stronger, and so a little less balanced on this measure. A reminder that cleanliness of form
and balance of dynamics are not the same thing.

**What this says about the recipe (the owner's question).** Amplification (bundles that relay), limitation (the budget, inhibition, tiredness),
and their balance: the energy budget limits how much can happen but also keeps cells ready, so here it gives "always something, to a set size"
rather than "every size". The band seems to need cells that differ in readiness as well as a balance between carrying and stopping. (An
interpretation, untested.)

## What it means (observations for the table)

- **Measured without noise, fixed-target grown wiring carries nudges at many sizes, near the band**; the unpruned mesh meets the band's mark.
- **Energy-budget wiring carries nudges to a characteristic size, almost never letting them die.**
- **The grown long links do the carrying**; modules and inhibition alone carry little, except where cells sit near firing.
- **Clean, strong wiring is not the most balanced**: pruning sharpened the form and narrowed the spread slightly.

## Noted, not pursued

Readiness spread (how unevenly offsets sit) as the measured link between regulator and band; an energy rule with uneven readiness (noise in supply,
or slower refill); longer tests (30 sweeps may cut long spreads short); damage on a world-shaped wiring; more seeds and more trials.
