# C305 · Readiness: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Follow-up to C304 (the owner's go-ahead). **Where it sits: in
between**: it tests an interpretation from C304 and then varies the one thing it names.

## The question

C304: fixed-target grown wiring carried a nudge at many sizes (near the band); energy-budget wiring carried it to one typical size and almost
never let it die. The reading offered: under the budget cells are **evenly ready** to fire, so a nudge sweeps through ready cells to a set
distance; under the fixed target they are **unevenly ready**, so a nudge sometimes stops at once and sometimes finds a long path. **Part A:**
does how unevenly ready the cells are rank the wirings the way the nudges did? **Part B:** if the energy rule is given uneven readiness (each
cell its own supply), does its damage broaden towards the band?

## Readiness (the reading)

At each of C304's four moments, for every cell that is off: its **drive** (most open gate's margin, minus tiredness, minus offset, minus local
inhibition; the quantity a cell fires on). Read: mean, spread (standard deviation), and the share of off cells within 1 of firing (drive above
−1). Also the spread of offsets across all cells.

## Arms

- **Part A**: C304's eight wirings, regrown exactly with C304's code and seeds (they should reproduce C304's damage exactly), now with the
  readiness readings.
- **Part B**: the energy rule at middle supply, reach 8 (C303 Part 2, C304), with **each cell's supply its own**: the middle supply times a factor
  drawn once per cell, spread lognormally with its mean kept at 1, at spread **0.5** and **1.0** (σ of the log; at 1.0 a tenth of cells get under
  a third of the mean, a tenth over 2.5 times). Spread 0 is C304's arm.

## Measures of damage (from C304)

Damage per trial, then: trials that died; doubling bins occupied and gaps; **breadth**: the spread of log₂(1 + damage) across the 64 trials (one
number for "how many sizes").

## The arithmetic, done beforehand

- Under the fixed target, offsets carry each cell's history (C288, C301: rest and use pulled them apart), so drives should spread widely. Under
  energy, a cell's offset is 15 × (0.5 − energy), and energy in a running sheet sits within a band (mean 0.49 to 0.58), so drives should spread less.
  **I expect the spread of drive to be larger for the fixed-target wirings and to rank with breadth of damage.**
- Part B: with supply varied tenfold between cells, energy at a steady state varies roughly with supply (refilling balances spending), so offsets
  should spread over several units: comparable to the fixed target's. If readiness is the ingredient, damage should broaden (more died, more sizes);
  if the budget's evenness isn't the reason, it won't.

## What counts as "something emerging" (set beforehand, in general terms)

Readiness spread that ranks with damage breadth across the eight wirings (or doesn't); and energy wiring whose damage broadens into the band with
uneven supply (or doesn't).

## What might happen

My guess: Part A ranks roughly as expected, with the mesh an exception (its breadth may come from weak paths, not readiness). Part B: spread 0.5
broadens damage somewhat; 1.0 reaches the band's mark, with a share of nudges dying again.
