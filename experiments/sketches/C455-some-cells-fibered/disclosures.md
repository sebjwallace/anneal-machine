# C455 · Disclosures

## Crutches
- Carried in: C447 and C448's set-up: fibers laid out at once in a packed disc (`layout`), formRate 0, never breaking; reaching fibers to 0.25.
- Added: which cells are fibered is assigned at the start by the sim (at random, or the leftmost share), as kinds. In a full organism this would come from development; here it is a starting condition, like the regions of C446.
- Removed: none.

## Engine changes
- Optional `layout.eligibleOnly`: a cell chooses its fiber partners among the cells `density` allows, so a fibered cell among free cells still gets its count of fibers. Without it, fibers per fibered cell would fall with the share (a confound).
- The local-fiber loop now stops at the end of the partner list. Needed because a free cell's list is empty with `eligibleOnly`; earlier genes always had more candidates than local fibers, so their output is unchanged (C426 and C429 checks identical; A1 and B1 here reproduce C447's fiber counts, 1,134 in seed 1).
- With `eligibleOnly`, a fibered cell's "local" fibers go to its nearest fibered cells, which at 25% may be two or three cells away. So "local" means "nearest allowed", not "touching". The set point is still a share of the distance at formation.

## Possibly faulty or misleading
- **Piece counting in A**: the free gas cells sit more than 0.06 apart, so they are not counted in any piece; and the fibered bodies are loose. "Trapped" free cells are those in the same piece as fibered cells, which depends on that 0.06 gap. The core-and-rind numbers in B are robust (dense knots).
- The core-and-rind ratio and the trapped counts come from `analyse-rind.py` (output in `out-rind.txt`), run on the final frames after the sims, not from `sim.js`.
- The free gas in A is still creeping at step 3,000, so its final spread is not settled.
- The video zooms the A column out twice as far as B.

## Fit with the main line (genome → expression engine → phenotype)
Which cells carry fibers is a property of kind, set in the gene's `density`, read by the expression engine like any kind-by-kind property. The only part outside the gene is where the fibered kind starts (assigned by the sim), which in a full organism would come from earlier development or a cell's state.
