# C314 · A composite body: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-02. Backlog B-67 (the owner's detour). **Where it sits: exploratory.**

## The question

Stacked on one sheet, do the mechanisms found in C306 to C313 give recognisable structure at several levels at once, and which levels come out
the same every seed?

## The sheet and its levels (128 × 128, 5 seeds)

Everything scaled from the 64 × 64 work where it sets the plan's size; local mechanisms keep their sizes.

1. **Plan.** Gradients A (left edge) and B (top edge), decay length 32 (twice C306's, for twice the sheet), ±20% noise per cell; thresholds at the
   noise-free values a third and two thirds across: 9 regions about 43 cells wide. B's bands: **head** (top), **trunk** (middle), **tail** (bottom).
2. **Region organisers.** C and D from region boundary cells, decay length 4, ±20% (C307).
3. **Segments.** Clocks in the trunk only, started together, ±5%, coupled K 0.02, period 200 (C310 Part C); a front from the left edge at 0.06 cells a
   step after 3,000 steps: stripes about 6 cells wide, about 21 across. (A hand-made front here, for simplicity; C311 showed growth can make it.)
4. **Segment organisers.** Trunk cells at a stripe boundary (their half differs from a left or right trunk neighbour's) make E, decay length 3.
5. **Spots.** Schnakenberg (C306), activator raised by 0.2 × (C + D + E), capped at 0.2; **γ by band**: head 3, trunk 2, tail 1 (spacing about 7, 8 and 12
   cells, from C306's calibration), 20,000 steps.
6. **Orientation.** C313's rule, cue down the slope of C + D + E, G 0.2, 5,000 steps.

## Readings

Each level's reproducibility across seeds: regions (identity agreement), segments (trunk stripe agreement), spots (field correlation, overall and by band;
spots in the same place within 3 cells), orientation (likeness). Counts: segments, spots per band, defects. Pictures: one seed's levels side by side (plan
and segments; spots over them; orientation; all together), and the composite for all five seeds.

## The arithmetic, done beforehand

- Regions: as C306, about 96% agreement (twice the decay length on twice the sheet: the same proportions).
- Segments: as C310 Part C, about 93% agreement in the trunk, straight.
- Spots: in regions as C307 (about 0.8 correlation where organisers are close enough to fix them); in the trunk, segments 6 wide against spots 8 apart: about
  one spot per segment, pinned by segment organisers on both sides, so **high reproducibility in the trunk (perhaps 0.8)**; in head and tail, regions are 43
  wide against organiser bands about 4 to 8 wide: cores far from organisers have room for several spots that noise places, so **lower reproducibility there
  (0.3 to 0.6)** than C307's 64-sheet (where cores were 13 wide).
- Orientation: combed along segments in the trunk (cues flip at every segment boundary: a herringbone), plaid elsewhere; likeness around 0.7.

## What counts as "something emerging" (set beforehand, in general terms)

Structure visibly organised at several levels at once, with the levels' reproducibility reported; anything unexpected from levels interacting.

## What might happen

A body with a plain-looking head and tail of different spot textures and a segmented trunk with one spot per segment and a herringbone of directions: the
trunk most reproducible, the head and tail's interiors least.
