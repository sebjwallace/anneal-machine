# C303 · Energy as the anchor: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Backlog B-54, the second of the emergent form thread (the
owner's go-ahead). **Where it sits: exploratory.**

## The question

Every sweet spot so far was partly anchored by a number we chose: self-balancing's target of 3% activity. Left to find their own
level, set points drifted, died or ran hot (C298 to C300), and in C302 grown wiring never settled without a world. **Replace the target
with an energy budget**: firing and keeping links cost energy, energy refills slowly, and how excitable a cell is depends on how much
energy it holds. Does a level of activity emerge from supply rather than from us? Does the wiring settle? And, with a fair test this
time, does the grown wiring's dynamics sit between order and chaos?

## The substrate

C302's: the sheet with given modules (block gates); two long gates per cell of up to 6 single links, opening at 3 (padding cells);
growth towards on cells within reach, pruning of unanswered links; local inhibition, temperature 0.2, tiring 0.05 / 0.9. No input.
50,000 sweeps.

## Energy (the one new thing, in place of self-balancing)

Each cell holds energy E between 0 and 1 (starting at 1). Each sweep: E rises by **supply** × (1 − E) (refilling, faster when empty);
falls by **0.02** if the cell is on (firing); falls by **0.00005 per link** the cell holds (upkeep); growing a link costs **0.05** at once
and needs E above 0.05. Excitability follows energy: the cell's offset is **10 × (0.5 − E)**: full (E = 1) gives −5, near firing for a
silent module (C298); half full gives 0; empty gives +5. There is no target level of activity anywhere.

## Arms (the same seed)

- **target, reach 8**: C302's reach-8 run unchanged (self-balancing, target 0.03), as the reference; it should reproduce C302's numbers
  exactly, and gets the new test.
- **energy, reach 8**, supply **0.0005, 0.0015, 0.0045** (low, middle, high).
- **energy, reach 16**, supply 0.0015.

## Readings

As C302 (links, purity, working bundles, source modules per module, tracts and reciprocity, the picture), plus: activity, mean energy
and mean offset every 5,000 sweeps; and **the fair test**, replacing C302's.

**The fair test (damage spreading).** At the end, learning and energy frozen, offsets as they stand. 64 times: take the running sheet's
state, run it 30 sweeps twice from the same state with the same random numbers, once with one module (chosen at random among those
off) switched on at the start, once without. The **damage** is the number of cells that differ between the two runs at any sweep,
outside the poked module. If differences die out, the substrate is ordered; if they spread across the sheet every time, chaotic; **in
the band** (set before, in general terms, following C282's mark): damage sizes across 6 or more doubling bins with no gaps.

## The arithmetic, done beforehand

- **The level of activity from supply.** At a steady state, refilling balances spending: supply × (1 − E) ≈ 0.02 × activity + upkeep.
  If cells settle near E = 0.5 to 0.7 (offsets 0 to −2, where firing is possible but not easy), then 1 − E ≈ 0.3 to 0.5 and activity ≈
  supply × 0.4 / 0.02 = 20 × supply: about **0.01, 0.03, 0.09** at the three supplies. So supply should set the level, roughly in
  proportion, with the middle supply near the old target.
- **Upkeep caps wiring.** 12 links cost 0.0006 a sweep, 40% of the middle supply's refill at E = 0.6. Heavily wired cells spend more,
  hold less energy, fire less, grow less. So wiring should settle where upkeep and firing share the supply: **I expect the energy arms'
  wiring to stop growing** (unlike C302's no-input arms), with fewer links at low supply.
- **Silence can't seal.** A silent cell refills to full energy, which makes it excitable (offset −5): unlike drifting set points (C299),
  nothing here lets a quiet cell become permanently content. Exhaustion is the danger instead: if too much fires at once, energy falls
  everywhere and the sheet goes quiet until it refills, so slow boom-and-bust cycles are likely, with a period near 1 / supply (2,000 sweeps
  at the high supply, 20,000 at the low).
- **Damage.** With firing fed by energy and tiring, I can't do this arithmetic; C282's band came with bundles present about a third of the
  time. I'll report what comes.

## What counts as "something emerging" (set beforehand, in general terms)

An activity level set by supply with no target; wiring that settles under the budget; organised wiring (as C302's short reach) with
energy; and damage spreading in the band for some arm. Equally: no settling, the sheet exhausting itself, or ordered or chaotic damage
everywhere.

## What might happen

My guess: activity roughly proportional to supply; wiring settles, sparser at low supply; slow boom-and-bust cycles at low supply; the
reference arm's damage either dies out or floods, and one of the energy arms (the middle supply) spreads damage of every size.
