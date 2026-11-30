# C222 · Sparsity: findings

Run: `node run.js` (a few seconds). Deterministic. Design and expectations in hypothesis.md, written before any code was
run. Date: 2026-11-30. An exploration, as agreed with the owner.

**Disclosed changes after the first run** (kept as `out-first-run.txt`). At the densest setting the first measures
misled: completion read 100% and the misfit showed no strain at all, because so many assemblies called each symbol that
two symbols came on at the same place despite the exclusion. The item then counted as "whole" trivially, and a refused
symbol counted as on. Two measures were added: a **clean** recall (the item whole and nothing else on) and the number of
**blurred** places (two or more symbols on at a place). Trials were raised from 50 on one random set of items to 50 on
each of four sets (200). One check was made after that, below: what is on when a sparse completion fails.

**Accepted crutches:** strengths, thresholds, noise, the item length and the pool are set by hand; items are random
strings, not experience.

## Setup in one paragraph

Six places; at each, A cells, one per symbol, excluding each other; a cell comes on with support above 1.5. M stored
items, random strings of six symbols, each an assembly with its own cell (on with 3 of its 6 members; calls each member).
**A sets the sparsity** (one cell in A is on at each place), **M sets the load**. Under each of 12 settings, four of the
elements found so far were run: completion (half an item held), spurious recall (three symbols from no item held),
strain on a misfit (all six of an item held, one changed) and forming (C219's strain-gated rule, each item shown once).

## Results (200 trials per measure and setting)

| A | M | completion: clean / whole but blurred / another item / nothing | false recall | misfit: recognised · strain at the changed place | blurred places (completion) | forming: assemblies per item |
|---|---|---|---|---|---|---|
| 3 | 5 | 71% / 0 / 3% / 27% | 0% | 100% · 49% | 0.0 | 1.00 |
| 3 | 20 | 20% / 29% / 32% / 19% | 39% | 100% · 17% | 2.8 | 0.82 |
| 3 | 80 | **0% / 100% / 0 / 0** | **100%** | 100% · **no strain anywhere** | **6.0 (every place)** | **0.21** |
| 6 | 5 | 90% / 0 / 0 / 11% | 0% | 100% · 85% | 0.0 | 1.00 |
| 6 | 20 | 81% / 0 / 2% / 18% | 0% | 100% · 49% | 0.0 | 1.00 |
| 6 | 80 | 49% / 7% / 9% / 36% | 5% | 100% · 23% | 0.3 | 0.98 |
| 12 | 5 | 97% / 0 / 0 / 3% | 0% | 100% · 98% | 0.0 | 1.00 |
| 12 | 20 | 93% / 0 / 0 / 7% | 0% | 100% · 90% | 0.0 | 1.00 |
| 12 | 80 | 80% / 0 / 1% / 20% | 0% | 100% · 61% | 0.0 | 1.00 |
| 24 | 5 | 100% / 0 / 0 / 1% | 0% | 100% · 100% | 0.0 | 1.00 |
| 24 | 20 | 95% / 0 / 0 / 5% | 0% | 100% · 98% | 0.0 | 1.00 |
| 24 | 80 | 95% / 0 / 0 / 6% | 0% | 100% · 91% | 0.0 | 1.00 |

## What it showed

**Sparsity sets regimes, not just quality.** There are three:
- **Sparse (A 12 and 24): clean.** Completion is clean at every load, there is no false recall, strain sits at the
  changed place (91 to 100% of it, falling to 61% only at 12 by 80), and every item forms its own assembly.
- **Middle (A 6): crowded.** Nothing blurs, but completion fails more often as load rises (49% clean at 80), strain
  spreads away from the misfit (23% at the changed place), and a few merges begin.
- **Dense (A 3): flooded.** With a light load it still works. At 20 items it is mixed. At 80 it **floods**: every place
  has several symbols on, any three random symbols "recall" something (100%), and forming merges almost everything (0.21
  assemblies per item shown).

**At the dense end the change is sudden.** Between 20 and 80 items at A = 3, blurred places jump from 2.8 to all 6 and
false recall from 39% to 100%. At the sparse end, things degrade gradually with load.

**In the flood, heat disappears.** At A = 3 with 80 items, a misfit produces no strain at all, because nothing is
refused: every symbol is already on. The substrate can't feel a misfit. This is the same masking found in C188 and C215
(fragments explaining everything), now as a property of density: **a dense enough substrate can't feel heat.**

**The elements break in an order.** As overlap rises, strain's precision goes first: at A = 6 with 20 items, completion
is still 81% clean but only 49% of a misfit's strain is at the changed place. Clean completion goes next, then false
recall and merging in forming, which only appear in the dense regime. Each element has its own breaking point.

**Why sparse completion sometimes fails: crowding by the neighbours it wakes** (the check after the run). In 50 failed
completions at A = 12 with 80 items, the target was recognised every time (its own cell on), and usually 5 of its 6
symbols came back. But as the target completes, other stored items that share a few of its symbols come on, and they
take one or two of the blank places. Completion is crowded out by neighbours woken by completion itself. That is
C218's drift towards neighbours, appearing as load rises.

## For the taxonomy

Sparsity is a condition, not an element, as the owner expected. Varying it surfaced a family:
- regimes: clean, crowded, flooded;
- a sudden change into the flood at the dense end;
- heat vanishing in the flood;
- an order in which the elements fail (strain's precision first);
- crowding by woken neighbours.

Crowding, on the breadth list, turns out to be the load side of the same condition.

## Against the expectations

- Sparse: everything clean at every load: **mostly right.** At the highest load, completion fails 5 to 20% of the time
  by crowding, and strain's precision falls at A = 12.
- Dense and loaded: false recall, wrong items, strain spreads, forming merges: **right**, and more extreme. Strain
  doesn't spread, it vanishes.
- Gradual or sudden: **both.** Sudden into the flood at the dense end, gradual at the sparse end.
- Different elements break at different densities: **right.** Strain's precision first.

## Re-run with a corrected random generator (2026-11-30, after C227)

The random generator used here fell into a cycle of about 11 million draws (in JavaScript, seed × 1103515245 exceeds what a number holds exactly), so runs and settings partly reused the same sequences. It was replaced (mulberry32) and this experiment re-run; the original outputs are kept as `*-before-rng-fix.txt`, and the current `out*.txt` files are from the corrected run. The tables above are from the original run. Numbers shifted by a few points; every conclusion above stands.
