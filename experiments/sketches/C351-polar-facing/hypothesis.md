# C351 · Polar facing: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-87. **Where it sits: exploratory.**

## Question

My version of polarity: a particle senses on one side only. Full effect when the other particle is at the preferred bearing from one's heading, half at 90° from it, none opposite: g(α) = (1 + cos(α − φ)) / 2.
C347's facing was two-lobed (front and back alike) and changed shape (filaments, segments); C349's survey suggested that one-sided facing at side angles makes spirals. Here it is tested deliberately on own-kind
relationships.

## Design

C347's code (Part 2: turning sign fixed) and world (C346's rosettes: own kind +1 from 0.035 to 0.1, other kinds +0.05 from 0.1 to 0.2, no angle; personal space; N 400), with a one-sided option. Pair energy
E = U(d) × ½[g(α_i) + g(α_j)]. Arms (own-kind angle): **two-lobed ends** (C347's own-ends, for comparison), **polar front** (0°), **polar side** (90°), **polar behind** (180°). Seeds 1 to 4; 16 runs, cap 3,000.

## Arithmetic

- A pair's pull is the average of what each sees. Polar front: two particles facing each other both see the other ahead (1); head to tail gives ½; back to back 0. So particles should point **inward** at
  their clump's centre. Polar behind: the reverse, pointing **outward** (starbursts).
- Polar side: each particle senses its own kind on its left. A neighbour on its left, who in turn senses its own neighbour on its left, places the chain a little further round each time: rings and spirals,
  headings running **round** the centre, all clumps turning the same way (the rule has a handedness, the world does not otherwise).
- Two-lobed ends: filaments and bundles (C347), neither inward nor round.

## Readings

Clumps: own-kind single-link clusters at 0.05 of at least 5; centre by circular mean (wrapped). For each member at least 0.005 from its centre, ψ = bearing to the centre minus heading: **inwardness** = mean cos ψ
(+1 all point in, −1 all point out), **roundness** = mean sin ψ (signed: ±1 all point round the centre one way). Also bodies, empty share, settling, energy, pictures with fronts dotted.

## Predictions

- Polar front: inwardness at least 0.5 in at least 3 of 4 seeds. Polar behind: at most −0.5.
- Polar side: |roundness| at least 0.4 in at least 3 of 4 seeds, with the same sign in all four.
- Two-lobed ends: |inwardness| and |roundness| under 0.2.
- Energy falls in every run.
