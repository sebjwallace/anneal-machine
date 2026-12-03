# C315 Part 2 · The inhibitor leaks out at the edge

Written after Part 1 ran, before Part 2 ran. Date: 2026-12-02.

## Why

Part 1: the loop arms stopped growing well short of 3,000 cells (733 to 1,219 cells at γ 1, 285 to 421 at γ 2, at the 400,000-step limit). A spot at the
edge grew tissue outward and then settled into the middle of the tissue it had made; once every spot was surrounded, no edge cell was in a spot and growth
stopped: lobed clusters, one spot per lobe, a size set by the loop itself. In real growing tips the signal stays at the edge, partly because the inhibitor is
lost to the surroundings there. With nothing flowing into empty space (zero flux for both chemicals), Part 1 had no such pull. A null from the structure
chosen: a disclosed new part.

## The one change

The **inhibitor leaks into empty space**: for each empty neighbour, the inhibitor's diffusion term counts the empty side as zero (v there is 0), so the tissue's
edge drains inhibitor. The activator stays zero flux. Everything else as Part 1's loop arms (G 0.05, every 20 steps, from a disc of radius 6), γ 1 and γ 2, to
3,000 cells or 400,000 steps.

## The arithmetic

Near an edge the inhibitor is lower, so the activator is less held back there: spots should sit at the edge rather than inside, and stay at the tips as tissue grows
under them. Then growth continues where spots are, at tips: **fingers that elongate from their tips**; when a tip widens to about a spot spacing (12 cells at γ 1),
the inhibitor at its centre can no longer hold one spot and it splits: **branching**. γ 2: thinner, more branched. Risk: the edge everywhere becomes a band of
activator (the whole rim lights), giving a growing ring rather than fingers.
