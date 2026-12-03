# C369 · The balance of levels: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-91 line (continuous development). **Where it sits: objective.**

## Question

C368: in one continuous run, texture strength against the body decides which level shows. At w 1 the body plan held and textures were faint; at w 3 textures were clear but the core (spots, the strongest sorter, sorting 0.64 to 0.68 even at w 1) broke into islands and regions 0 and 1 swapped. Is there a balance that keeps both? Two levers: a **middle strength** (w 2), and **which texture sits in the core** (a weaker sorter there should leave the core whole).

## Design

C368's run unchanged (same body, clock, division, switch, λ rule, readings, seeds), with:
- **w 2**, textures as C368 (core spots).
- **w 3, swapped**: rings in the core region (1), spots in the cap region (2).
- **w 2, swapped**.
Two seeds each: 6 runs. C368's control, w 1 and w 3 are the comparison.

## Predictions

- w 2 (core spots): layout rank order (1, 0, 3, 2 by mean radius) kept in both seeds; sorting above 0.2 in at least 3 of 4 regions.
- Swapped, w 3: layout kept in both seeds (the core no longer breaks up); the cap (spots) sorts strongly (above 0.5) without breaking the body's outline.
- Integrity at least 0.8 in all 6.
- By eye: at least one arm shows a clear concentric body plan **and** visible textures in every region.
