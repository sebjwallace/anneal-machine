# C306 · Chemistry on the sheet: design and what might happen

Written before any code for the run was written or run (the lab's chemistry helpers aside). Date: 2026-12-02. Backlog B-55, first of
the development thread (the owner's go-ahead). **Where it sits: exploratory.**

## The question

With no wiring at all, what identities fall out on a sheet of cells from diffusing chemicals, and is the layout the same under different
random seeds for the same rules? Same each time is what would mark structure the rules encode (a "species-typical" layout), rather than
an accident of one run.

## The substrate (new, separate from the gated lab)

A 64 × 64 sheet of cells, each holding concentrations of a few chemicals. Each step: diffusion (each chemical spreads to the four
neighbours at its own rate; nothing leaks off the edges) and local reactions. **Noise**: every cell's rates differ a little (each cell's
own factor, drawn once per seed): the biological unevenness that seeds and tests reproducibility.

## The chemistry, four conditions

1. **Gradients and thresholds (the French flag).** Two morphogens, A made along the left edge and B along the top edge, both diffusing and
   decaying (decay length about 16 cells: diffusion 1, decay 1/256). Each cell's decay rate carries ±20% noise (its own factor). Each cell
   reads A and B and takes one of 9 **identities** by thresholds (three bands of A by three of B, the thresholds set at the noise-free
   values one third and two thirds of the way across): a 3 × 3 grid of regions.
2. **Repeats from noise (Turing).** An activator and an inhibitor (Schnakenberg's reaction: u′ = γ(a − u + u²v), v′ = γ(b − u²v), a 0.1,
   b 0.9; the inhibitor spreading 40 times as fast), started at the uniform steady state plus small noise. γ (the repeat size) is set in a
   **calibration run before the main runs** (disclosed) so repeats are about 8 to 12 cells apart.
3. **Repeats anchored by a gradient.** As 2, but morphogen A (from 1) raises the activator's production (a → a + 0.1 × A): the global gradient
   biases where the repeats form.
4. **Composition.** As 3, and the repeat size varies with morphogen B (γ scaled from 1 to 2 down the sheet): repeats that change in
   size across the sheet, laid on regions that change along it.

Each condition with **5 seeds** (different noise; the same rules). Reactions run 20,000 steps (dt chosen for stability), gradients to their
steady state.

## Readings

- **Regions (1):** each region's area; **ragged boundaries**: along each row and column, the number of identity changes beyond the 2 an
  ideal 3-band layout has; **reproducibility**: the share of cells with the same identity in two seeds, averaged over all pairs.
- **Repeats (2 to 4):** the activator field thresholded at its mean: number of spots (connected patches), their mean spacing; whether
  spots or stripes (patch shape: elongation); **reproducibility**: the correlation of the activator field between seeds (pairs), and the
  agreement in spot count. Spots by region (condition 4).
- **Pictures** (from the data): identity map, activator field, and the composition, one seed each, plus all five seeds of conditions 2 and
  3 side by side to show what changes and what stays.

## The arithmetic, done beforehand

- **Gradients.** A steady exponential with decay length 16 falls to 0.37 at x = 16, 0.14 at 32, 0.05 at 48. Thresholds at the noise-free
  values for x = 21 and 43 (one and two thirds) give three bands about 21 cells wide. With ±20% noise in decay per cell, diffusion averages
  the noise over roughly the decay length, so the gradient itself stays smooth; the boundaries should wobble by a cell or two, more at the
  far boundary, where the gradient is flatter (the same relative noise moves the threshold crossing further). **I expect regions in the same
  places in every seed (reproducibility above 90%), with the far boundaries more ragged.**
- **Turing alone.** The repeat size is set by the reaction (fixed by γ); positions are set by the noise. So **the spacing and count should be
  the same across seeds, the positions not**: field correlation between seeds near zero.
- **Anchored.** The gradient makes spots form first near the source and the pattern propagate outwards; this often orders repeats into rows
  parallel to the source edge (stripes or aligned spots). **I expect correlation between seeds to rise, mostly near the source**, and maybe
  stripes rather than spots near it.
- **Composition.** γ from 1 to 2 shrinks repeat size by about √2 down the sheet: **more, smaller repeats in lower regions**, so each region gets
  its own repeat size: global-to-local structure.

## What counts as "something emerging" (set beforehand, in general terms)

Layouts the same across seeds (encoded structure) against layouts that differ (accident); repeats whose count and spacing are fixed while
positions are not; a gradient that pins positions; and composed structure (regions with their own repeats). Equally, ragged or irreproducible
patterns would say these rules don't give a dependable architecture.

## What might happen

My guess: regions reproducible and fairly sharp; free repeats with fixed spacing and random positions; anchoring raises reproducibility
partly; composition gives visibly different repeat sizes by region, the first picture in this project that should look designed.
