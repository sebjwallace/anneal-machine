# C446 · Grain by region: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-05. Follow-up to C444 (chosen by me, agreed by the owner): a swelling disc whose far fibers ran horizontally grew into an upright oval. What if the grain differs from region to region? **Where it sits: exploratory, on the main line.** One run each, seconds per run.

## Engine
`fibers.layout.axisBy[kind]`: the far fibers' axis by the cell's kind, so regions (made kinds) can have different grain. Genes without it are unchanged (checked).

## Design
C436's swelling cells (push each other apart, held by fibers; both kinds identical in their forces, they differ only in grain); 6 fibers per cell, 3 reaching up to 7 cells within 20° of the region's axis (C444); 400 cells in a packed disc or a bar (about 6 rows, 66 long); 3,000 steps.
- **disc, all horizontal** (C444's oval, the comparison); **disc, halves**: left half horizontal grain, right half vertical.
- **bar, uniform across** (all vertical grain); **bar, middle along**: the middle third horizontal, the outer thirds vertical; **bar, alternating**: sixths alternating vertical and horizontal.

## Readings
Width over height of each region and of the whole; by eye.

## Expectations (loose)
- **disc, halves**: each half grows across its own grain: the left half taller, the right half wider: a lopsided shape, perhaps an L or a T where they meet.
- **bar, middle along**: the outer thirds (vertical grain) lengthen the bar; the middle third (horizontal grain) can't lengthen and instead swells up and down: a bulge in the middle.
- **bar, alternating**: a row of bulges: a beaded or segmented bar.
