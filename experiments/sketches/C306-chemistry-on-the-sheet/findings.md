# C306 · Chemistry on the sheet: findings

Run: `node calibrate.js` (before the main runs: γ against repeat spacing, `calibrate.txt`), then `node run.js` (about 15 seconds).
Deterministic. Design in hypothesis.md, written before the run code. Date: 2026-12-02. Backlog B-55, first of the development thread.
**Where it sits: exploratory. Nothing was changed after the run; γ = 1 was chosen from the calibration beforehand, as the hypothesis said.**

## In short

**Chemistry gave two kinds of order, and only one of them was the same every time. The large-scale layout was: two gradients from the
edges, read through thresholds, carved the sheet into a 3 × 3 grid of regions that agreed between seeds on 96.6% of cells, with
boundaries that wobbled by a cell or two but stayed smooth. The repeats were a different kind of order: from noise, an activator and a
fast inhibitor made about 30 evenly spaced spots every time (30, 31, 31, 28, 29; spacing about 12 cells), but in different places each
time (field correlation between seeds −0.04). The same count, never the same layout. A gradient biasing the activator pinned the spots
only weakly, near its source (correlation 0.26 in the third nearest the source, about zero elsewhere). Composed (repeats anchored by one
gradient, their size set by the other), the sheet showed regions with their own repeat size, smaller and denser down the sheet (patches
per third 14.8, 17.2, 19.2; mean patch size 30, 24, 21 cells), the statistics reproducible, the positions not. So the rules here encode
the plan (where regions are, how big their repeats are) but not the detail (where each repeat sits).**

| condition | patches per seed | spacing (cells) | field correlation between seeds (mean; by thirds from the source) | notes |
|---|---|---|---|---|
| 1 · gradients and thresholds | – | – | **identity agreement 96.6%** (95.6 to 97.6%) | areas 400 to 510 cells per region (ideal 455) |
| 2 · repeats from noise | 30, 31, 31, 28, 29 | 11.7 | **−0.04**; −0.01, −0.07, −0.04 | round spots (elongation 1.36) |
| 3 · repeats anchored by A | 31, 32, 32, 30, 30 | 11.5 | 0.06; **0.26**, −0.02, −0.04 | |
| 4 · composition | 53, 53, 49, 51, 50 | 8.9 | 0.10; 0.23, 0.00, 0.10 | top → bottom: 14.8, 17.2, 19.2 patches; sizes 30, 24, 21 cells |

Pictures (from the data): `regions-seeds.png` (the 9 identities, five seeds), `free-seeds.png`, `anchored-seeds.png`, `composed-seeds.png`
(the activator, five seeds each), `composition.png` (one seed: regions, repeats, and repeats drawn over the regions).

- **Regions: reproducible and smooth.** Diffusion averaged each cell's ±20% noise over the gradient's length, so the threshold crossings moved a
  cell or two between seeds, with small notches at the boundaries (visible in the pictures), and no scattered misplaced cells. My "ragged"
  measure (extra band changes per row) read 0 throughout: it misses notches that shift a boundary without adding a crossing (see disclosures).
- **Repeats: a fixed rule, a free layout.** Count and spacing were set by the chemistry (spread of 1.2 spots in 30); positions by the noise.
- **Anchoring was weak.** Raising the activator by up to 0.1 near the left edge correlated the seeds a little there, and the pictures show
  a partial column of spots along that edge in some seeds; elsewhere, nothing.
- **Composition worked as a plan, not as a layout.** Repeat size followed gradient B (smaller, denser spots lower down), regions followed
  their thresholds, and both statistics held across seeds; the spots themselves sat differently each time.

## Reading it

**Two sources of order.** Gradients from fixed sources are deterministic at the large scale: noise only nudges where a threshold is crossed. The
Turing mechanism makes order out of noise: it amplifies the noise's own pattern into spots at the spacing the chemistry prefers, so what is
fixed is the spacing, and what is random is the phase. Development uses both, and the question this raises is how biology makes the repeats
land in the same places each time (digits, segments, layers do).

**How biology pins repeats (from what's known, not tested here).** Three ways: a domain only one or two repeats wide, so there's only room for
one arrangement; repeats laid down one at a time by a front moving across the tissue (somites form this way, a clock and a wavefront); and a
cascade, in which each layer of pattern is read off the boundaries of the one before (insect segmentation: broad regions, then their halves, then
stripes at their edges). The third is the global-to-local composition the owner described, done in sequence rather than all at once.

## What it means (observations for the table)

- **Gradients and thresholds give a reproducible layout**: the same regions in the same places from noisy cells (96.6% agreement).
- **Self-organised repeats give a reproducible rule, not a reproducible layout**: the same number and spacing, different positions.
- **A gentle gradient barely pins repeats**: correlation only near its source.
- **Composing gradients and repeats gives regions with their own repeat size**: the plan is encoded, the detail is not.

## Noted, not pursued

Pinning repeats: a front that lays them down in sequence; a cascade where boundaries become new sources (organisers); regions small enough to hold one
or two repeats. Stripes rather than spots (other chemistry settings). Wiring guided by these identities (B-56). More seeds.
