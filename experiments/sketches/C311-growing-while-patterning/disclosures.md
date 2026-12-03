# C311 · Disclosures

## Crutches carried in

The chemistry lab's sheet (four-neighbour diffusion, zero flux), C306's Schnakenberg chemistry and draws, C310's clocks (started together, coupled).

## Crutches removed

**The hand-made front** (C309, C310): here the front is where the tip's signal falls below a threshold, moving with growth.

## Crutches added

- **Growth by hand**: a column added at the right edge every set number of steps, a copy of the edge column (the tip's daughters inherit its state).
- **The tip's signal**: held at 1 in the right-most column, decay length 4; the threshold e⁻¹.
- **Starting together** (Part A), as C310 Part C.

## Changed after the run

Nothing. No checks added.

## Weak spots in the code and design

- **Per-cell noise for new cells** is the draw made beforehand for that place on the full sheet (Part A: frequency; Part B: γ), not a fresh draw at division;
  equivalent in distribution.
- **Spots during growth** are counted on the grown part only, every few columns, in seed 1 only.
- **Lattice regularity** of the grown spots is judged by eye, not measured.
- The slow arm's result goes against the hypothesis; I didn't look into why.
- Five seeds; the sheet only grows in one direction; height fixed at 64.
