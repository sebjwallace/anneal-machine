# C401 · Waves on the tissue: findings

The two settled tissues (1,600 cells each), touching neighbours only (closer than 1.5 × mean spacing; 5.3 to 5.4 contacts per cell on average). Part 1: random starts fire one cell (`part1/`). Part 2 (the fix): a random start fires a cell and its neighbours (`out-all.txt`). Maps: `maps.png` (tissue 2 θ 1, tissue 2 θ 2, tissue 1 θ 2; left: regions and links, right: firing rate). Videos (not committed): `video-s2-t1-r1.mp4` (θ 1, steps 0–450), `video-s2-t2-r1.mp4` (θ 2, steps 560–1,080).

## The tissue's geometry
- The neighbour rule leaves the tissue in one main piece of 1,359 (tissue 1) and 1,324 (tissue 2) cells; the rest (about 15%) are sparse cells, mostly in the outer region, alone or in small groups. They never fire.
- Contacts differ sharply by part: the module region's ring texture (region 1, the core of module walls and centres) has 9.3 contacts per cell; centres 5.6 to 6.0, walls 4.0, the outer and other regions 3.0 to 3.9.

## Readings (Part 2; Part 1's θ 1 results are the same within noise)

| Tissue · θ | Median reach (share of all cells) | Firing rate relative to the main piece's mean | Activity after random starts stop |
|---|---|---|---|
| 1 · 1 | 0.83, 0.85 (0.98 to 1.0 of the main piece) | every region and role 1.00 ± 0.01 | 0, 31 steps |
| 2 · 1 | 0.66, 0.83 | every region and role 0.99 to 1.00 | 12, 5 steps |
| 1 · 2 | 0.009, 0.009 | ring texture 2.55 to 2.69; centres 0.51 to 0.60; walls 0.16 to 0.27; outer regions 0.08 to 0.33 | 0 |
| 2 · 2 | 0.012, 0.021 | ring texture 2.83 to 2.84; centres 0.20 to 0.22; walls 0.07 to 0.10; outer regions 0.07 to 0.31 | 0 |

## Predictions
- θ 1, each start sweeps nearly the whole tissue (≥ 90%): **no as written** (0.66 to 0.85 of all cells), **yes within the main piece** (0.98 to 1.0): the shortfall is the sparse cells outside it.
- θ 1, rates even (within 20%): **no for all cells** (the outer region at 0.62 to 0.70, its sparse cells never firing); **yes within the main piece** (all at 1.00).
- θ 1, activity dies within 200 steps of starts stopping: **yes** (0 to 31 steps).
- θ 2, reach below θ 1: **yes**, far below (about 1% to 2%).
- θ 2, uneven rates following contact counts: **yes**: the dense ring texture fires at 2.6 to 2.8 times the mean; everything sparser at a fraction.
- θ 2, self-sustained activity in at least one run: **no** (none).
- Part 1's θ 2 runs never started a wave (design error; fixed in Part 2).

## By eye
- θ 1: every start becomes a wave that floods the whole main piece; the tissue's parts do not steer or block it.
- θ 2: most starts fizzle where they begin. Starts in or near the module region's dense ring texture spread through it, following the rings round the module walls; the waves stay inside that region.
