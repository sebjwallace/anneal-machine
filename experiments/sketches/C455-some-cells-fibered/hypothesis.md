# C455 · Only some cells fibered: hypothesis

Date: 2026-12-05.

## The question
In the recent fiber experiments (C443 to C454) every cell had fibers. C435 turned down the share of touching pairs given a fiber, which thins connections, not cells: most cells still had one or two. The owner asked what happens when only some cells have fibers and the rest have none at all, with the cells otherwise identical.

## The mechanism
Two kinds that differ only in fibers: kind 0 is fibered, kind 1 is free. The field forces are the same for every pair (own and cross terms identical, as C447 and C448), so nothing but the fibers tells them apart. Fibers are allowed only between fibered cells (`density` [[1, 0], [0, 0]]).

One engine addition, opt-in: `layout.eligibleOnly`. Without it, a fibered cell surrounded by free cells tries its nearest neighbours, is refused, and ends with fewer fibers, so lowering the share would also lower fibers per fibered cell (a confound). With it, each cell lays out its fibers among the cells it is allowed to fiber to: its nearest allowed cells for the local ones, and allowed cells within reach for the far ones. So a fibered cell keeps about 6 fibers whatever the share. Genes without it are unchanged.

This fits the main line: which cells carry fibers is set by kind, which a gene sets, as with any other kind-by-kind property.

## The set-up
C448's two imbalances with random reaching fibers (C447): 400 cells in a packed disc, 3,000 steps, three seeds; fibers 6 per cell, 3 local and 3 reaching to 0.25.
- **A**: fibers that pull (set point 0.7) against cells that push.
- **B**: fibers that push (set point 1.4) against cells that attract.

For each, five arms: 100% fibered (reference, as C447); 50% scattered at random; 25% scattered; 50% bunched (the left half of the disc fibered); 50% scattered with the reaching fibers horizontal (grain, as C448).

## Expectations (written before running)
- **A, scattered 50% and 25%**: the pulling fibered cells draw together into a skeleton, and the pushing free cells are squeezed out of it. At 50% a skeleton with free cells in pockets and around the edge; at 25% the fibered cells gather into separate knots inside a loose spread of free cells (the skeleton no longer spans the body).
- **A, bunched**: the fibered half contracts into a dense lump; the free half spreads out from it like a fan or a skirt.
- **A, grain**: fibered cells in horizontal struts, free cells filling between them.
- **B, scattered**: the free cells only attract, so they gather into blobs; the pushing fibered network holds those blobs apart. At 50% a web with free blobs in its holes (like C436's islands in a web); at 25% the fibered cells are too few to hold the blobs apart, and the body gathers into one or two lumps with fibered cells caught inside.
- **B, bunched**: the free half gathers into one dense blob; the fibered half spreads and spaces itself into knots, as B did at 100%.
- **B, grain**: free blobs in a row, as C448's beads on a string.

## Measures
Whole shape and pieces as C454; whether the fibered cells form one connected network (largest fiber-connected group, as a share of fibered cells); where free cells sit (their mean distance from the centre over the fibered cells', above 1 = pushed outward); how much the two kinds have separated (share of a cell's close neighbours that are its own kind, against the share expected if mixed); and the share of edge cells that are free. Video of seed 1.

## Added before the full run
The first launch crashed: with `eligibleOnly`, a free cell has no allowed partners, and the local-fiber loop read past the end of its empty list. The engine now stops the local loop at the list's end (this cannot change any earlier gene, which always has more cells than local fibers; checks unchanged). No Part 2.
