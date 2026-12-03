# C349 · Random genomes: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlogs B-86 (and B-87's polarity, as one of the random genes). **Where it sits: exploratory** (a survey).

## Question

The owner: so far each experiment hand-picked a few settings, so we have seen a narrow slice. Give every pair of kinds its own **random genes** and express many genomes, not selected, not tuned, to see how
varied the forms can be. The genome is the program; the world is its expression.

## Design

32 worlds, one random genome each (world w uses genome seed w and start seed w). Everything else as C346 to C348: plain particles, no bonds, all pairs, N 400, 4 kinds (100 each), personal space −5 inside 0.035
(no angle), C319's motion, headings random at start, forces and overdamped turning from one energy (C347's Part 2 conventions), cap 3,000 steps.

Genes for every unordered pair of kinds (own-kind pairs included; 10 pairs per genome), drawn independently:

- **strength**: sign + or − with equal chance; size log-uniform from 0.02 to 1;
- **range**: band start uniform from 0.035 to 0.12; width uniform from 0.03 to 0.15 (end at most 0.27); triangular force over the band (C346's shape, written as an energy);
- **orientation**: none, facing or alignment (one third each); if not none, two-lobed (cos²) or one-sided ((1 + cos)/2, B-87's polarity) with equal chance, and a preferred angle uniform over the circle.
  Facing: E = U × ½[g(α_i) + g(α_j)] (C347). Alignment: E = U × ½[g(Δ − φ) + g(−Δ − φ)], Δ = θ_i − θ_j (C348, made symmetric for any φ).

## Arithmetic

- Half of all relationships push. A world's look depends mainly on its own-kind pairs (do kinds clump?) and on whether any strong pull reaches far: by chance about a quarter of worlds have all four own-kind pairs
  pulling (½⁴ ≈ 6 % for all four, about 31 % for at least three).
- Strong long pulls should collapse worlds into one body; strong pushes everywhere give an even gas.

## Readings

Per world: settling; empty share (5 × 5); bodies (single-link 0.05, at least 10); own-kind share of close neighbours (within 0.045; 0.25 random); heading order over close pairs (mean cos 2Δ); pictures with headings,
one sheet of all 32. Classes declared now, assigned from the numbers: **gas** (bodies 0, empty under 0.1); **spread** (empty under 0.1, bodies at least 1); **bodies** (empty 0.1 to 0.6, bodies at least 2);
**one body** (empty above 0.6 or exactly 1 body with empty above 0.3); **ordered** is a tag added to any class when heading order is at least 0.5.

## Predictions

- Variety: at least 3 of the 4 classes appear, none holding more than 60 % of worlds.
- Structure (bodies or one body): between 25 % and 75 % of worlds.
- Ordered tag: at least 4 worlds.
- Energy falls from step 300 to the end in at least 30 of 32 worlds.
