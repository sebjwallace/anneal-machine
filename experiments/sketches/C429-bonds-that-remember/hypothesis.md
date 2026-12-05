# C429 · Bonds that remember: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. The owner's direction: make the tissue behave like a material (plastic, real tissue) rather than a fluid. **Where it sits: frontier primitive, with an engine extension** (agreed with the owner: a new category, not a gene value in the existing sections; kept to a few values, not a spring-network simulator).

## Question

Our tissue is a liquid because every force is anonymous: a cell is pulled by whoever is near, so cells slide past each other and swap neighbours freely. Real tissue holds particular partners. If cells get **bonds to specific partners** (formed on touch, held at the distance they formed at, broken when strained too far, re-formed with whoever they now touch), do three settings of the same mechanism give a **liquid**, an **elastic solid** and a **plastic** material?

## Engine extension (C429)

An optional gene section `bonds`: `stiffness`, `breakStrain`, `formRate`, `formWithin`, `maxPerCell`. An unbonded pair closer than `formWithin` forms a bond with chance `formRate` per step (if both have fewer than `maxPerCell`); a bond pulls or pushes along its line by stiffness × (distance − rest), rest being the distance at formation; it breaks when its strain (|distance − rest| / rest) exceeds `breakStrain`. Genes without the section are unaffected (checked: identical positions before and after the change on a test gene).

## Design

- **Genes** (`genes/*.json`): one kind, type-blind cohesion (general attraction and local push, as in C416 to C428), 800 cells in a disc (radius 0.6) inside a disc world (radius 2.0).
  - **liquid**: no bonds (control).
  - **elastic**: bonds that never break (breakStrain 100); stiffness 30; formRate 0.05; formWithin 0.045; at most 6 per cell.
  - **plastic**: the same, breaking at strain 0.25.
  - **soft**: the same, breaking at strain 0.08.
- **Test: pull and release.** 600 steps to settle (bonds form); then **pull** for 800 steps: the left quarter of the cells (by position at the start of the pull) pushed left and the right quarter pushed right, the same force on each; then **release** for 2,000 steps (no outside force).
- The pull force is **calibrated once, on the liquid arm only**, so that the liquid stretches clearly without tearing; then fixed for every arm and seed (disclosed).
- Seeds 1 and 2.

## Readings
- **Shape**: aspect (spread in x over spread in y) at the end of settling (A0), end of pull (A1) and end of release (A2). **Stretch** = A1 − A0. **Kept** = (A2 − A0) / (A1 − A0): 0 = back to the start shape, 1 = keeps the pulled shape.
- **Neighbours kept**: share of touching pairs (closer than 0.049) at the end of settling still touching at the end.
- Bonds formed and broken; pieces; pictures and a video.

## Predictions
- **liquid**: rounds back up (kept at most 0.3); neighbours kept at most 0.6.
- **elastic**: stretches at most half as much as the liquid; springs back (kept at most 0.3); neighbours kept at least 0.9.
- **plastic**: keeps the pulled shape (kept at least 0.6); neighbours kept between elastic and liquid.
- **soft**: behaves like the liquid (kept at most 0.3).

## Part 2 (added after Part 1's runs, before Part 2 was run)

**What Part 1 showed.** All four arms stretched about the same (0.22 to 0.25) and **none rounded back up**: kept 1.09 and 1.01 (liquid), 0.83 and 0.80 (elastic), 0.93 and 0.94 (plastic), 1.07 and 0.99 (soft). The liquid prediction failed: at rest our tissue is not a liquid but a soft, jammed solid that keeps any shape it is left in (the calibration runs had already shown the liquid keeping its stretch, before the main runs). What the bonds changed was **neighbours**: kept 0.83 and 0.86 without bonds, 0.89 (soft), 0.95 (plastic) and 0.96 (elastic); and never-breaking bonds sprang back about 20%. So the day's soupiness comes from **driving** (crawling to pulses, growth), which keeps rearranging cells; bonds should matter where cells are driven to swap neighbours.

**The one fix: test the bonds in a driven tissue.** C427's growing colony whose cells crawl towards each wave's source (which crushes itself into dense knots), with no setting, under the four bond genes (same values as Part 1). `sim2.js`, built on C427's sim.

**Readings**: movement per 500 steps; neighbours kept over each 500-step window (touching pairs still touching); the end form by eye; pieces.

**Predictions:**
- **liquid**: crushes into dense knots (as C427's fluid arm).
- **elastic and plastic**: no dense knots; neighbours kept over 500 steps at least 0.1 higher than the liquid's; the colony keeps a looser, more even form (by eye).
- **soft**: between the liquid and plastic.
