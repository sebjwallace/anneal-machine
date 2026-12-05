# C430 · Bending: findings

Date: 2026-12-04. Hypothesis in `hypothesis.md` (Part 1, and Part 2 added before its runs). C429's four bond genes, 260 cells as a strip; the end sixths pushed up and inwards to fold it, then released. A look, not tuned to work. Runs take about 5 seconds each (260 cells).

## Part 1: too weak a push
Every gene only dished slightly (ends to 0.80 to 0.83 of their start distance); nothing tore, nothing sprang back. The load was too weak to fold the strip; no comparison possible (`out-part1.txt`, `video-bending-s1.mp4`).

## Part 2 (the one fix: a thinner, longer strip and a firmer, longer push)

| gene | seed | ends apart: bent → released (start 1) | pieces | neighbours kept | bonds formed / broken |
|---|---|---|---|---|---|
| no bonds | 1, 2 | 0.24 → 0.21; 0.24 → 0.24 | 2, 3 | 0.91, 0.89 | none |
| bonds never break | 1, 2 | 0.33 → 0.35; 0.33 → 0.36 | **1, 1** | 0.93, 0.95 | 698 / 0; 688 / 0 |
| bonds break under strain | 1, 2 | 0.26 → 0.25; 0.26 → 0.26 | 3, 3 | 0.91, 0.91 | 942 / 273; 1,010 / 354 |
| bonds break easily | 1, 2 | 0.25 → 0.25; 0.25 → 0.25 | 3, 3 | 0.91, 0.91 | 1,921 / 1,268; 2,109 / 1,457 |

(The "ends apart" reading only measures the pushed ends, so it is low for the torn strips too: their ends were pulled off and moved together on their own.)

## What it looks like (`video-bending-p2-s1.mp4`, `still-bending.png`, `still-released.png`)
- **No bonds: it tears, it doesn't bend.** The pushed ends rip off the strip as two blobs and float away (in seed 1 the two blobs then merge with each other); the strip itself stays flat.
- **Bonds never break: it bends into a clean U** and holds together through the whole bend. On release it **stays bent** (it relaxes only slightly, ends 0.33 → 0.35): no spring back.
- **Bonds break under strain, and break easily: they tear like the unbonded strip.** The ends rip off at the neck where the bend concentrates strain; the bonds there break, and the rest of the strip stays flat. The torn-off ends stay bonded internally as tidy clumps.

## What this says
1. **Bending is the hard case**: it concentrates strain at the neck of the bend, so any bond that can break fails there first. Only bonds that never break let a thin tissue fold; with breaking bonds, a fold becomes a tear.
2. **Even unbreakable bonds don't spring back** after a long bend: the strip keeps its new shape. In this engine, with strong damping and bonds forming while bent, a fold that holds is plasticity from new bonds, not elasticity.
3. **Real tissues fold without tearing because the bending comes from inside** (cells changing shape on one side, the folding of a sheet driven by its own cells), not from a pull at the ends. This test pulled from outside, which is the harshest case. An inside-driven fold (one side of a strip shrinking its rest lengths) is the natural next look.
