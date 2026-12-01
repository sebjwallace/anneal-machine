# C239 · Forming at scale: design and expectations

Written before any code was run. Date: 2026-12-01. Agreed with the owner: before exploring further, re-check the
foundational elements (completion, competition, strain, forming, and the balance of completion and separation) on the
larger substrate of C238, so nothing carries forward from the small setups by mistake. Forming comes first because it
is also C238's open question.

## Where this comes from

- **C219** (one cell per letter, an assembly cell per word): plain forming merged overlapping words; letting strain
  decide (don't bind when strained, recruit a fresh cell) gave one assembly per word.
- **C223** (a pool of cells, codes of 4 chosen by competition): when a cell felt its own strain (its drive lowered by
  each of its learned partners that is refused), similar experiences were separated beyond chance up to a similarity
  boundary, and merged above it: completion and separation as one balance.
- **C238** (columns of K cells, each sum s cells per column, chosen **at random by the code**): pair bonds hold wholes
  in large enough columns; wrong answers come from chance sharing of cells between wholes ("strays").

The question C238 left: **when the substrate chooses each whole's cells itself, does it do better or worse than
chance?**

## Setup

C238's substrate, copied into this folder (`lab/`, unchanged): places, columns of K cells, pair bonds, C216's dynamics in
units of s (θ 1.5 s, T 0.1 s), exclusion counted by cell (C238's better arm: 3 per rival cell on). s = 4 throughout.

**Showing an experience** holds each of its symbols' whole columns on (the page, as in C238). Then **forming**: in each
held column, the s cells with the highest **drive** win (ties at random) and every pair of the winners is bonded. Drive is
read from the substrate as it stands, in one of four ways (the arms):

1. **Random**: no drive; C238's choice, the baseline.
2. **Plain**: drive = support (bonded partners that are on). Completion applied to forming: cells already tied to what
   is on are reused.
3. **Strain felt by the cell** (C223's arm 3): drive = support − refused, where a cell's refused partners are those that
   are off at a place the page holds with a different symbol. A cell feels how much of what it already belongs to is
   contradicted.
4. **Fewest bonds**: the cells with the fewest existing bonds win. The code reading how used a cell is: a reference for
   "always pick fresh cells", not a candidate for the substrate.

Accepted crutches: "the s most driven cells win" is competition written as a rule, not run as dynamics (as in C223);
forming once per experience; experiences shown once each, in a random order.

## Part A: sums (does the substrate's own choice reduce strays?)

Every sum shown once, in a random order, with forming; then C238's test with forming off: "a + b = ?" held for 60
sweeps; right, wrong, blurred or nothing; and the stray count (result cells in wrong digits already called by the page).

- the 55 ordinary sums, K = 16, 32, 64, 128 (3 substrates × 4 runs per sum);
- clock sums, B = 20 (400 sums): K = 32, 64, 128, 256; B = 40 (1,600 sums): K = 64, 128, 256 (2 substrates, 100 sums
  sampled × 3 runs).

Also read: how evenly cells are used (the share of cells used by no sum, and by more than one).

## Part B: similar experiences (C223's balance, on the new substrate)

Six places, 12 symbols each, each symbol a column of 64 cells. Pairs of random experiences sharing p of their six places
(p = 0 to 5), shown one after the other in a fresh substrate, 300 pairs per p per arm. Read: in the shared columns, the
share of the second experience's cells that are the first's (**overlap**; chance is s/K, about 6%), and the share of
pairs where they are all the first's (**merged**).

## Expectations (to be checked, not to steer)

- **Part A, an honest prediction from the structure of arithmetic:** in a sum, fixing two of the three places fixes the
  third, so no stored sum shares two places with a new one. When a new sum is shown, no cell has support from the page
  through a different sum. So **plain should behave like random**. And a cell's refused partners are exactly the other
  sums it already belongs to, so **strain felt should behave like fewest bonds**: it should pick fresh cells.
- With fresh cells, strays need two sums sharing a cell, which can't happen until a column runs out of fresh cells (s ×
  the number of sums using the column > K). For the ordinary sums the busiest column ("9" at the result) needs 40 cells,
  so from K = 64 strain felt should answer **every** sum right, where random gave 95% in C238. Under load the columns run
  out and must reuse; I don't know whether choosing the least-contradicted cells then beats chance, or only matches it.
- **Part B:** plain forming reuses the first experience's cells whenever two or more places are shared (each shared
  column's first-experience cells are supported by the other shared columns): overlap near 100% from p = 2, undoing the
  column advantage. Strain felt: a first-experience cell's drive is about (p − 1) s − (6 − p) s, positive only from p = 4.
  So separation (overlap at or below chance) up to p = 3, then merging from p = 4: C223's boundary, if it holds on the
  new substrate.
