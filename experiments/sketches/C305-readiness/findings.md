# C305 · Readiness: findings

Run: `node lab/test-gated.js` (9 tests) first; then `ARM=… node run.js` for the eight C304 wirings and `e-mid-r8-s0.5`, `e-mid-r8-s1` (about
2.5 minutes each). Deterministic. Design in hypothesis.md, written before the run code. Date: 2026-12-02. Follow-up to C304. **Where it sits:
in between. Nothing was changed after the run. Every C304 wiring and its damage reproduced exactly. One relation below (ready cells against
nudges that died) was noticed after the run, from the readings; it is marked as post hoc.**

## In short

**My reading from C304 was wrong. Cells under the energy budget were not more evenly ready than under the fixed target; they were less even
(offsets spread 2.25 to 2.96 against 1.56 to 1.88), and giving each cell its own supply made them less even still (3.56) while narrowing the
spread of nudges further, not broadening it (breadth 1.97, then 0.87, then 0.67; no nudge died in any). So variety in readiness is not what
put the fixed-target wirings near the band. What did line up, noticed after the run, is how many cells sit close to firing: under the fixed
target, 0.7% to 2.5% of resting cells were within one unit of firing, and nudges often died (9 to 13 of 64) or stayed small; under the energy
budget, 5.9% to 9.8% were, and nudges never died. The broadest spread of all (the unpruned mesh) had the fewest ready cells (0.7%). That looks
like a threshold of how densely ready cells are packed, not how varied they are. Uneven supply also thinned the wiring (3,626 links, then
2,505, then 1,469).**

| wiring | resting cells within 1 of firing | drive: mean, spread | offsets' spread | nudges that died (of 64) | breadth (SD of log₂(1 + damage)) | links |
|---|---|---|---|---|---|---|
| fixed target, reach 16, no pruning | **0.7%** | −5.00, 2.65 | 1.56 | 12 | 2.29 | 47,374 |
| fixed target, reach 16 | 1.7% | −4.95, 3.05 | 1.85 | 13 | 2.01 | 17,863 |
| fixed target, reach 8 | 1.8% | −5.32, 3.34 | 1.88 | 9 | 2.10 | 16,089 |
| fixed target, reach 32 | 2.5% | −5.05, 4.02 | 1.74 | **0** | 1.33 | 18,260 |
| energy, low supply, reach 8 | 2.6% | −4.87, 3.18 | 2.96 | 13 | 2.90 | 1,796 |
| energy, high supply, reach 8 | 5.9% | −6.70, 5.12 | 2.25 | **0** | 0.80 | 8,415 |
| energy, middle, supply varied 1.0 | 7.2% | −6.84, 4.43 | **3.56** | **0** | **0.67** | 1,469 |
| energy, middle supply, reach 8 | 7.8% | −5.50, 4.06 | 2.64 | **0** | 1.97 | 3,626 |
| energy, middle, supply varied 0.5 | 8.2% | −6.31, 4.39 | 2.87 | **0** | 0.87 | 2,505 |
| energy, middle supply, reach 16 | 9.8% | −4.82, 3.28 | 2.59 | **0** | 1.63 | 3,596 |

(Readiness: every resting cell's drive at the four moments of C304's test. Damage: C304's deterministic test; medians with supply varied: 176
and 114 cells, largest 277 and 188.)

- **Part A, the test of the reading: failed.** The spread of readiness (drive or offsets) did not rank the wirings by breadth of damage. The energy
  wirings, whose nudges travel to a typical size, had the more varied readiness.
- **Part B: uneven supply narrowed, not broadened.** With each cell's supply drawn from a spread of 0.5 or 1.0, nudges still never died and their
  sizes bunched more tightly (bins occupied 4, no gaps, against 6 with a gap at equal supply). The wiring thinned: cells with little supply can't
  afford links.
- **Post hoc: ready cells.** Sorted by the share of resting cells within 1 of firing, the wirings fall into two groups: up to 2.5% (fixed target),
  where nudges die often or vary widely, and 5.9% and above (energy), where nudges never die and reach a typical size. The two exceptions sit near
  the boundary: reach 32 (2.5%, never died, though its sizes still varied) and low supply (2.6%, died 13 times, otherwise a typical size). The
  breadth number is inflated by all-or-nothing outcomes (low supply's 2.90), so the count of deaths is the cleaner signal.

## Reading it

**Why the reading failed.** The fixed target's offsets do carry each cell's history, but under energy the offsets carry each cell's stored energy,
which varies even more from moment to moment (firing spends it fast, refilling is slow). Varied readiness was there in both; it didn't decide the
outcome.

**What seems to decide it: how many ready cells there are to pass a nudge on.** A nudge travels by tipping cells that are close to firing. If they
are scarce, most paths end at once and only a few, by chance of alignment, run far: many sizes, many deaths. If they are plentiful, a nudge almost
always finds a path and runs until it reaches spent cells: one typical size, no deaths. That's a threshold of density, like water finding a way
through porous rock only once the holes are dense enough. The band would sit at the threshold. (A reading that fits the table; untested as a cause.)

**Why the budget leaves many cells ready.** Under the fixed target, a quiet cell's offset is pushed until it fires, but the regulator's slow average
keeps most resting cells well short of firing. Under the budget, a resting cell refills towards full and full means near firing: rest itself makes
cells ready. So the budget keeps the sheet on the "always carries" side of the threshold.

## What it means (observations for the table)

- **Varied readiness is not the missing ingredient for the band** (tested and failed: the energy wirings were more varied, and varying supply
  narrowed the spread of nudges).
- **The density of ready cells lines up with the outcome** (post hoc): few ready cells, nudges die or vary widely (near the band); many, nudges
  always travel to a typical size.
- **Uneven supply thins grown wiring**: poorly supplied cells can't afford links.

## Noted, not pursued

Test the density of ready cells as a cause: an energy rule whose full state sits further from firing (or a refill that stops short of full), mapped
so the share of ready cells crosses the boundary; the same in the fixed target (its target or speed); damage at the boundary with more trials; the
wiring's role at fixed readiness.
