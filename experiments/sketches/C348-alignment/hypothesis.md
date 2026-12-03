# C348 · Alignment: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlogs B-73, B-78. **Where it sits: exploratory.**

## Question

The second reading of the owner's orientation idea: a relationship takes effect by the **angle between the two particles' headings**, wherever they sit (the owner's example: at 0° no effect between two kinds,
at 90° full effect). C347 tested facing (bearing from one's heading).

## Design

C347's code and world (C346's rosettes, energy-derived, turning sign fixed), with the angle factor changed: pair energy E = U(d) × g(θ_i − θ_j), g(Δ) = cos²(Δ − φ). φ 0° rewards parallel headings, φ 90°
perpendicular ones. g depends only on headings, so there is no sideways force; only the radial force (× g) and turning (∂E/∂θ_i = U × g′, ∂E/∂θ_j = −U × g′).

Arms (own-kind φ / cross-kind φ): **control** (none / none), **cross perpendicular** (none / 90°: the owner's example), **own parallel, cross perpendicular** (0° / 90°), **own parallel, cross parallel**
(0° / 0°). Seeds 1 to 4; 16 runs, cap 3,000.

## Arithmetic

- Alignment gives no direction to a pull: a particle is pulled equally from every side once headings match, so I expect shapes close to the rosettes, with orientation patterns inside: kinds as heading
  domains. Shape changes only through how strongly a pair holds, which depends on whether its headings agree.
- Cross perpendicular: within a rosette, each kind's petal turns 90° to its neighbours; with four kinds in a ring that cannot all be pairwise perpendicular (only two directions), so petals adjacent around the
  ring alternate, and some pairs are frustrated: weaker holding between those, perhaps looser or fewer petals.
- Own parallel: each clump becomes a single domain, headings uniform.

## Readings

1. Own-kind heading order: mean cos 2(θ_i − θ_j) over own-kind pairs within 0.045 (1 parallel, 0 random).
2. Cross-kind heading relation: mean cos 2(θ_i − θ_j) over cross-kind pairs within 0.06 (+1 parallel, −1 perpendicular, 0 random).
3. Bodies (single-link 0.05 of at least 10), empty share, settling, energy every 100 steps; pictures with headings.

## Predictions

- Shapes stay rosette-like: bodies within ±1 of the control's count, seed by seed, in at least 3 of 4 seeds per arm.
- Cross perpendicular arms: cross relation at most −0.3 in at least 3 of 4 seeds; own parallel, cross parallel: at least 0.5.
- Own parallel arms: own order at least 0.6.
- Energy falls from step 300 to the end in every run; settles in at least 3 of 4 per arm.
