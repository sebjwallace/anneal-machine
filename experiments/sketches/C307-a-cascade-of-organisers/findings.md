# C307 · A cascade of organisers: findings

Run: `node run.js` (about 11 seconds). Deterministic. Design in hypothesis.md, written before the run code. Date: 2026-12-02. Backlog B-58.
**Where it sits: exploratory. Nothing was changed after the run, and no checks were added. Level 0 and the free repeats reproduced C306
exactly (96.6%; spots 30, 31, 31, 28, 29; correlation −0.04).**

## In short

**When region boundaries became sources of a second, short-range chemical, the structure became the same all the way down. Zones within
regions (cores, rims along boundaries, corners where boundaries cross) agreed between seeds on 90.6% of cells, cores best (95.2%), corners
least (79.0%). And repeats anchored to those organisers landed in the same places: field correlation between seeds 0.83 (free: −0.04), and
75.7% of spots had a spot within 3 cells of the same place in another seed (free: 17.1%). A global edge gradient of the same strength didn't
do it (correlation 0.03, same place 21.7%). The picture changed with it: a spot in the middle of each region, and spots sitting on the
boundaries, stretched along them (horizontal on horizontal boundaries, vertical on vertical ones): a lattice of tiles whose arrangement is the
same in all five seeds.**

| | free repeats (C306) | anchored by the edge gradient, boost 0.2 | **anchored by organisers, boost 0.2** |
|---|---|---|---|
| spots per seed | 30, 31, 31, 28, 29 | 30, 30, 30, 29, 28 | 24, 22, 24, 24, 23 |
| spots in the same place in another seed | 17.1% (0 to 34%) | 21.7% (3 to 52%) | **75.7% (60 to 89%)** |
| field correlation between seeds | −0.04 | 0.03 | **0.83** (0.77 to 0.88) |
| in cores / in rims and corners | −0.04 / −0.04 | 0.03 / 0.02 | **0.87 / 0.73** |

Levels 0 and 1: 9 regions agree on 96.6% of cells; 36 identities (each region's core, two kinds of rim, corner) on 90.6% (87.5 to 92.6%); by
zone, core 95.2%, vertical rim 87.6%, horizontal rim 87.3%, corner 79.0%. About half the sheet is core (1,984 to 2,057 cells per seed).

Pictures: `zones-seeds.png` (the 36 identities, five seeds: cores pale, rims mid, corners strong), `free-seeds.png`, `edge-seeds.png`,
`organisers-seeds.png` (the activator, five seeds each), `cascade.png` (one seed: zones, repeats, repeats over zones).

- **Each level kept most of the reproducibility of the one before.** Regions 96.6%, zones 90.6%, repeats 0.83 in correlation. Losses were at the
  finest places: corners, where two wobbling boundaries meet.
- **Organisers pinned the repeats; the global gradient didn't.** The same strength of boost spread across the sheet from one edge left the spots
  free; laid along every boundary, it fixed them.
- **Fewer, placed spots.** With organisers, 22 to 24 spots instead of about 30: one per region core and rows along boundaries (spots per region
  mostly 2 to 3, against 3 to 4 free).
- **Oriented spots** (from the pictures, not measured): spots on boundaries are stretched along them.
- **The sheet's own edges are not organisers**: only boundaries between regions make C and D, so edge regions have rims on their inner sides only
  (visible in the pictures).

## Reading it

**Why organisers pin and a gradient doesn't.** A Turing pattern settles where its first spots form, and those form where the activator is
favoured. A gradient from one edge favours a whole band of the sheet a little, so beyond the first row the noise decides the rest. Organisers
favour narrow lines along every boundary, close together relative to the spacing (regions about 21 cells, spots about 12 apart), so the spots
that form first are on those lines, and the cores between them have room for about one: no freedom left for the noise. The pattern is fixed
by the geometry the level before laid down.

**The cascade.** Level 0 is set by fixed sources, level 1 by level 0's boundaries, level 2 by level 1's organisers. Noise enters at every level
but each level re-anchors to the last, so errors don't compound much: 96.6%, then 90.6%, then 0.83. This is the global-to-local composition the
owner described, done in sequence, and it gives the first structure in this project that looks laid out: tiles, each with a centre and edges,
the same each time.

## What it means (observations for the table)

- **A cascade of organisers makes nested structure reproducible**: regions, zones within them, and repeats within those, each anchored to the
  boundaries of the level before.
- **Local organisers pin self-organised repeats where a global gradient of the same strength doesn't**: correlation between seeds 0.83 against
  0.03.
- **Reproducibility falls slowly down the cascade**: the losses sit where boundaries cross (corners).

## Noted, not pursued

A third level (repeats as organisers for finer structure); different repeat sizes per region (C306's composition) with organisers; stripes; the
sheet's edges as organisers; growth of the sheet during patterning; measures of orientation; wiring by these addresses (B-56), now with a
reproducible layout to wire.
