# C331 · Membranes: longer sticks: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-76, after C330. **Where it sits: exploratory.**

## Question

C330: two-particle sticks with one self-attracting end formed micelles. Real cell membranes are made of molecules with a head and a longer tail; in water they form bilayers (two layers, tails
meeting in the middle, heads outward on both sides) and close into vesicles: compartments with an inside. Do longer sticks here make bilayers or vesicles instead of micelles?

## The model

C330's rigid assemblies and force, unchanged, with **straight sticks of L particles** spaced 0.04 apart: L 2 (head, tail; C330's micelle-maker, the control), L 3 (head, middle, tail), L 4 (head,
middle, middle, tail). Three kinds: head 0, middle 1, tail 2. About 600 particles (300, 200, 150 sticks). Wrapped box; settling as C330 (cap 3,000 steps).

**Tables**:
- **Designed** (an amphiphile, like a lipid): tail–tail +1, tail–middle +0.5, middle–middle +0.5, head–head −0.2, head–middle 0, head–tail −0.6. Seeds 1 to 4 (positions only).
- **Random**: 4 random mutual tables (seeds 1 to 4), same stick patterns: to see how special the design is.

24 runs.

## Arithmetic (why length should matter)

- A micelle packs sticks radially with their attracting ends at the centre. A ring of radius ρ has room for about 2πρ / 0.03 ends at the centre; a stick of length ℓ needs the ring to be at least
  ℓ deep. Short sticks (ℓ 0.04) pack fine into small micelles (C330). For longer sticks, the far ends spread out over a circumference about (ρ + ℓ)/ρ times larger, leaving the outer heads
  loose; a flat double layer packs both ends equally. In real lipids this is the packing argument: cone-shaped molecules make micelles, cylinder-shaped ones bilayers. Here all particles are the
  same size, so a longer stick is more cylinder-like: L 3 and 4 should favour bilayers.
- A bilayer strip has exposed tails at its two ends; curling round into a closed ring (a vesicle) hides them, at the cost of bending. If the strip is long enough, closing wins.
- Cost as C330: about a minute in all.

## Readings

1. Steps to settle.
2. **Tail contacts**: share of sticks whose tail is within 0.05 of another stick's tail.
3. **Heads out**: mean number of other sticks' particles within 0.08 of a head against of a tail (lower for heads: heads face outward).
4. **Neighbour alignment**: for touching sticks, the mean of |cos| of the angle between them: high (towards 1) for parallel or antiparallel packing (bilayers), lower for radial packing (micelles).
5. Pictures; the main judgement is by eye: micelles (radial rings), bilayer strips, vesicles (closed double rings with an inside).

## Predictions

- L 2 designed: micelles (as C330).
- L 3 and L 4 designed: bilayer strips or vesicles in at least 2 of 4 seeds each; neighbour alignment higher than L 2's.
- Random tables: bilayers or vesicles rarely (at most 1 of 4 per length).
- All settle within the cap in at least 20 of 24 runs.
