# C454 · Force grain against fiber grain: hypothesis

Date: 2026-12-05. (C453, a spiral attempt, was removed at the owner's request: no real progress. The number is retired.)

## The question
So far only fibers have had a direction (C444 to C451). The field forces between cells have always been the same in every direction: a cell pushes or pulls its neighbours equally all round, depending only on their kinds. The owner asked: what if the forces have a direction too, and what happens when the force direction and the fiber direction differ?

## The mechanism (an engine addition, opt-in)
An optional gene section `forceGrain = { axis, along, across }`. The field force between two cells (the gene's pair terms and blend terms; not personal space, which stays the same all round so cells can't overlap) is multiplied by

  along × cos²(a) + across × sin²(a),  where a = the angle between the pair's direction and `axis`.

So two cells lined up with the axis feel the force at strength `along`; two cells across it feel it at `across`; between them it varies smoothly. The force is still mutual (equal and opposite, along the line between the pair), so a lone body can't crawl. Here along = 1.6 and across = 0.4, so the average over all directions is 1.0, the same total as before. Fiber grain stays as C448 had it: reaching fibers (3 of 6 per cell, out to 0.25) laid out within 20 degrees of an axis.

This fits the main line as one more gene section read by the expression engine, like the fiber grain: a property of the gene, not a hand-made shape. It does break one thing the engine had: these forces no longer come from a single energy (the strength depends on direction without a matching sideways force). Disclosed.

## The set-up
C448's two imbalances, one class of 400 cells in a packed disc, 3,000 steps, one run each:
- **A**: fibers that pull (set point 0.7 of formation distance) against cells that push (a = -1).
- **B**: fibers that push (set point 1.4) against cells that attract (a = +0.5).

For each, four arms:
1. force grain horizontal, fibers random (force grain alone);
2. force grain horizontal, fiber grain horizontal (aligned);
3. force grain at 45 degrees, fiber grain horizontal;
4. force grain vertical, fiber grain horizontal (crossed).

C448's results are the references: A random fibers: a round foamy body (width/height 1.05); A horizontal fibers: a tall body (0.45). B random: about 8 knots in a 2D web; B horizontal: three knots in a row (6.43).

## Expectations (written before running)
- **A1** (push stronger sideways, fibers random): the body spreads sideways: width/height above 1.3.
- **A2** (push sideways, fibers hold the width): the two fight on the same axis; somewhere between C448's 0.45 and A1: roughly round (0.7 to 1.3).
- **A4** (push stronger up-down, fibers hold the width): both push the same way: taller than C448's horizontal arm, width/height below 0.45.
- **A3** (45 degrees): a body leaning on a slant (its long axis neither horizontal nor vertical), the most likely place for something new (a shear or twist).
- **B1** (attraction stronger sideways, fibers random): knots stretch sideways into horizontal bars or stripes.
- **B2** (aligned): attraction pulls along the row while fibers push along it; the row's knots merge or the row shortens (fewer knots than C448's three).
- **B4** (crossed: attraction strongest up-down, fibers spacing sideways): vertical stripes, columns spaced along the horizontal.
- **B3** (45 degrees): slanted stripes or knots in a slanted row.

I report the long-axis angle of each body or piece (from the spread of its cells), width/height, pieces and fiber count, and a video.

## Added before running (no Part 2)
C448's two horizontal-fiber arms are rerun here as references (A0, B0) with this sim's measurements, and every arm runs on three seeds. The panel views are centred on the body's mean position.
