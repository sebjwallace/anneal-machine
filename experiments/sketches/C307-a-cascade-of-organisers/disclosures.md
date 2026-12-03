# C307 · Disclosures

## Crutches carried in

C306's: the chemistry substrate; morphogen sources fixed at the left and top edges; thresholds at fixed values; the Schnakenberg chemistry and its
parameters; ±20% noise in decay rates and ±5% in reaction rates per cell.

## Crutches added

- **Which cells become organisers**: a cell whose region band differs from a neighbour's makes C (left or right neighbour) or D (upper or lower).
  The rule "boundary cells make a new chemical" is given; which cells qualify follows from level 0.
- **Level 1's settings** (decay length 4, threshold e⁻¹ ≈ 0.37) and **level 2's coupling** (activator raised by 0.2 × (C + D), capped at 0.2):
  design choices, set beforehand.
- The same boost strength (0.2) was used for the edge-gradient control, by design, for a fair comparison.

## Changed after the run

Nothing. No checks added.

## Weak spots in the code and design

- **Correlation by zone** uses seed 1's zones to divide all seeds' cells; zones differ a little between seeds.
- **Spots per region** are counted by seed 1's regions for every seed.
- **"Same place"** uses a radius of 3 cells, set beforehand; with spots about 12 apart, chance coincidence is possible (about 20% expected from the
  free condition's 17%).
- **Orientation** of spots on boundaries is read from the pictures, not measured.
- Five seeds; one sheet size; one strength of coupling.
