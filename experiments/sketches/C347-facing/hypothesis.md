# C347 · Facing: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-73 (orientation), B-78. **Where it sits: exploratory.**

## Question

The owner: orientation as a third part of a relationship, beside strength and range: a relationship takes full effect only at a certain angle. Two readings; this is the first, **facing**: the angle between a
particle's heading and the direction to the other particle (a particle is sensitive on some sides, like an eye or a hand). C348 tests the second (alignment of headings). C324 tried orientation as narrow
binding sites and never settled (the step added energy where particles packed); here the angle factor is broad and smooth, personal space stays round, and forces and turning come from one energy.

## Design

C346's rosette world (plain particles, no bonds, all pairs, N 400, 4 kinds, personal space −5 inside 0.035, own kind +1 from 0.035 to 0.1, other kinds +0.05 from 0.1 to 0.2, C342's starts), plus a heading θ
for every particle (random start).

- Each relationship's force profile (C346's triangles) is written as an energy U(d) (zero beyond the band, constant inside its start). A relationship with preferred angle φ has pair energy
  E = U(d) × ½ [g(α_i) + g(α_j)], g(α) = cos²(α − φ), where α_i is the bearing of j seen from i's heading. cos² has two broad lobes (φ and φ + 180°), so φ 0° is "ends" (front and back) and φ 90° is "sides".
- Forces are the full gradient of E (the radial part plus the sideways part from the angle); turning is overdamped, θ_i changes by −25 × dt × ∂E/∂θ_i per step (about 0.05 radians at most). Personal
  space has no angle.

Arms (own-kind angle / cross-kind angle): **control** (none / none: C346 exactly), **own ends** (0° / none), **own ends, cross ends** (0° / 0°), **own ends, cross sides** (0° / 90°). Seeds 1 to 4; 16 runs, cap 3,000.

## Arithmetic

- Own kind with ends: each particle pulls own kind strongly ahead and behind, weakly at its sides: strands (two own-kind neighbours each) rather than round clumps (about six).
- Cross ends: other kinds attach where own kind also attaches, at strand ends: long chains that change kind. Cross sides: other kinds sit along the strand's sides: ribbons, layered sideways.
- φ 0° against 90° makes no difference for one relationship alone (turning every particle by 90° swaps them); it matters only between relationships, which is why the arms pair them.

## Readings

1. **Own contacts**: own-kind neighbours within 0.045 per particle (control about 6 in clumps; strands about 2).
2. **Where other kinds touch**: for every cross-kind pair within 0.06, |cos α| seen from each side: near 1 means at the ends, near 0 at the sides; reported as the mean (random 0.64).
3. **Heading order in own-kind contact**: mean cos 2(θ_i − θ_j) for own-kind pairs within 0.045 (1 parallel, 0 random).
4. Bodies (single-link 0.05 of at least 10), empty share, settling; **energy** every 100 steps (a well-made step should lower it once moving settles: rises after step 300 would repeat C324's fault).
5. Pictures with headings.

## Predictions

- Control reproduces C346 (w 0.05, R 0.2).
- Own ends: own contacts at most 3 in at least 3 of 4 seeds (control above 4.5); heading order at least 0.5.
- Cross ends: mean |cos α| for cross contacts at least 0.75; cross sides: at most 0.5; in at least 3 of 4 seeds each.
- Every arm settles in at least 3 of 4 runs, and energy falls from step 300 to the end in every run.

## Part 2 (written after Part 1, before Part 2 was run)

Part 1's turning had the wrong sign: ∂E/∂θ_i = −U0 · ½ · g′(α_i) (the comment said so), but the code used +U0 · ½ · g′(α_i), so headings turned up the energy, away from the favoured angle. Translation was correct,
so energy still fell overall and the control (no angles) reproduced C346 exactly; every angle reading was at chance (order about 0, cross |cos| 0.62 to 0.65). Part 1's outputs are kept in `part1/`. Part 2 fixes
the sign and nothing else; the predictions above stand unchanged.
