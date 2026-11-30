# C223 · Separation: design and expectations

Written before any code was run. Date: 2026-11-30. An exploration, as agreed with the owner. Separation was chosen
because it came from observation, not from theory: in C219, plain binding merged "cot" into "cat", while letting
strain decide kept them apart.

## The question

When two similar experiences are formed, do their assemblies come out **less alike than the experiences were**
(separation), as alike (no separation), or as one (merging)? Is separation an element in its own right, or a compound of
forming and strain?

## Why this setup

In C219 each assembly had one cell of its own, so two assemblies either shared it (merged) or didn't (separate): yes or
no. To see separation in degrees, each assembly here gets **4 cells of its own**, chosen by competition from a pool, and
the measure is how many of the 4 two assemblies share.

## Setup (by hand: accepted crutches)

- **The input:** six places, 12 symbols each (C222's clean regime, so density isn't a confound). An experience is six
  symbols held.
- **The pool:** 100 cells. Each has fixed **random wiring** from about a fifth of the symbol cells (an accepted crutch:
  some starting connectivity is needed for anything to be driven at all). A pool cell's drive from an experience is the
  number of its wired symbols that are on, plus the number of its **learned** bonds to symbols that are on.
- **Competition for the code:** the 4 pool cells with the highest drive win (ties broken at random) and become the
  experience's assembly: they bind to the six symbols. This is competition among pool cells, written as "top 4" rather
  than run as dynamics: declared.
- **Pairs:** two experiences sharing s of their six places, s from 0 to 5, shown one after the other once each, in a fresh
  pool. 500 pairs per s.

## Arms

1. **Wiring only:** no learning between the two; each code chosen by random wiring alone. The baseline: how alike two
   codes come out by chance, given how alike the experiences are.
2. **Plain:** the first experience's learned bonds count when the second is shown (C219's plain rule, in degrees).
3. **Strain felt by the cell:** as plain, but a pool cell's drive also loses one for every learned symbol of its that is
   **refused** (a different symbol is on at that place). Exclusion between symbols reaches the assembly's own cells, so a
   cell feels its own strain. **This is a new design choice, declared.** It asks whether the substrate can do what
   C219's code did.
4. **Strain gate by the code** (C219's rule, for reference): a cell with any refused learned symbol can't win.

## Measured

The share of the 4 code cells the two assemblies share, against the share of places the experiences share (s/6).
Separation: output overlap below the wiring-only baseline. Merging: output overlap near 100%.

## Expectations (to be checked, not to steer)

- Wiring only: overlap rises with s, below s/6 (random wiring and "top 4" tend to decorrelate, as in known accounts of
  pattern separation).
- Plain: once the first assembly's cells win on shared symbols (from s about 2), it takes over: overlap jumps to 100%,
  merging.
- Strain felt: a first-assembly cell's drive is roughly s minus (6 − s), so it competes only when s is large. Expect
  separation up to s = 4, then merging at 5. **A threshold of similarity, set by the dynamics, not by the code.**
- Strain gate: 0% at every s, by construction. Only a reference.
