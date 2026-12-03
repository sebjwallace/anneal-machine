# C306 · Disclosures

## A new substrate

This is a separate lab substrate (`lab/chem.js`): concentrations on a 64 × 64 grid with diffusion (discrete Laplacian, zero flux at the edges)
and per-cell reactions, explicit Euler. No gates, no activity, no learning. Nothing is carried over from the gated lab except the random number
generator.

## Crutches (given by hand)

- **Morphogen sources** fixed at the left and top edges, held at 1: where the global axes come from is given, as in an embryo's maternal signals.
- **Thresholds** set at the noise-free gradient's values one and two thirds across: cells read concentrations through fixed cut-offs.
- **The Turing chemistry and its parameters** (Schnakenberg, a 0.1, b 0.9, inhibitor 40 times faster), standard textbook values.
- **The couplings in conditions 3 and 4** (A raising the activator by up to 0.1; B setting γ from 1 to 2) are design choices.

## Changed after the run

Nothing. γ = 1 was chosen in a calibration run before the main runs (`calibrate.js`, `calibrate.txt`: γ 0.5, 1, 2 gave spacing about 16.5, 11.9,
8.3 cells), as the hypothesis stated.

## Weak spots in the code and design

- **The "ragged boundaries" measure** counts extra band changes per row and column; it reads 0 for a boundary that is notched but crossed only once
  per row. The pictures show small notches; the measure misses them. Agreement between seeds (96.6%) is the better reading.
- **Patches** are cells above the field's mean, joined by four-neighbour contact; touching spots merge (elongation up to 5 in two composed seeds).
- **Correlation by thirds** splits the sheet by x only; the composition's B gradient runs down the sheet, so its thirds are reported separately (by
  patches per third down).
- Five seeds; one size of sheet; explicit Euler at dt 0.005 (stable for the inhibitor's diffusion 40: dt × 40 × 4 = 0.8 < 1).
