# C478 · Closing the outline: hypothesis

Date: 2026-12-05. Backlog B-127. The owner said go for it, after C477.

## The question
C477 outlined the rhythm units of a tissue with border cells (cells regularly among the last their wave reaches). The outlines were broken, about a third of each seam, so the units stayed joined, and letting the border cells go didn't separate them.

The next cheap step agreed: **let the outline close its own gaps.** If complete walls form, letting them go should part the tissue into **pieces about the size of a unit**: modules in the body itself. If that fails too, this direction has reached diminishing returns.

## The mechanism
**C477 Part 2 as it is:**
- every cell can beat (flat leak), gain spread, kick 0.12;
- a cell regularly among the last its wave reaches becomes a border cell (slow average above 0.3; back below 0.15).

**Added: recruitment along a line.**
- Every 50 steps, a unit cell that touches **two border cells on roughly opposite sides** (the angle between them, seen from the cell, over 120°) becomes a border cell too. It sits in a gap between two border cells.
- Recruited cells stay border cells; they don't revert.
- Because a gap has to have border cells on both sides, this should extend lines rather than fill patches.

**Arms:**
- **mark + recruit:** border cells keep their forces. Do the outlines close?
- **let go + recruit:** as mark until step 8,000, so the outline can close first. Then every border cell (and any new one) attracts nothing, as in C469.

Spread 1% and 2%, two seeds, 20,000 steps.

**Measures:**
- border cells: how many, and the share on or next to a unit seam;
- **pieces of unit cells** (touching, 5 or more cells) and their sizes, against the units' sizes.

## Expectations
- **mark + recruit:** border cells cover most of each seam (two-thirds or more), with complete or nearly complete outlines, and still mostly on seams (above 80%).
- **let go + recruit:** after step 8,000 the tissue parts along the walls into **many pieces, roughly the size of the units** (20 to 50 cells at spread 1%, a little bigger at 2%).

## Doubts
- **Spreading:** recruitment may spread off the seams. Any unit cell between two border cells qualifies, including across a patch's corner, so it may thicken lines or creep into patches.
- **The tiling shifting:** border cells letting go may let the tissue move, and the tiling may shift (as in C477's let-go run with 7 domains).
- **Partial pieces:** pieces may come off only at the rim, where the outline meets the tissue's own edge, leaving a joined core.
