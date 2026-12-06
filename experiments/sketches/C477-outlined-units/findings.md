# C477 · Outlined units: findings

Date: 2026-12-05. The hypothesis and Part 2 are in `hypothesis.md`; Part 1's check run is in `part1/`.

**Setup:**
- C476 Part 2's tissue: 600 cells, every cell can beat, which tiles it into units.
- A cell that is regularly among the last its wave reaches becomes a border cell (type 1). The arm sets what border cells do: mark only, stick weakly, let go, or pull together.
- Gain spread 1% and 2%, two seeds each.

**Outputs:**
- `sheet-end.png`: all 16 runs.
- Video: `video-outlined-units.mp4` (spread 1%, seed 1).
- Numbers: `out-all.txt`, `out-pieces.txt`, `pilot-share.txt`.

## Part 1: points, not outlines
The first border signal was a cell driven to fire from opposite sides (C469's test). It found only 10 to 16 cells. They all sat on unit seams, but as points: a cell next to firing is fired by whichever wave arrives first, so it is rarely driven from both sides.

## Part 2: border = among the last its wave reaches
When a cell fires, at least 85% of the cells it touches have already fired (this step or earlier).

**A visible honeycomb.**
- 105 to 195 cells become border cells, 85% to 95% of them on or next to a unit seam (one run 53%; see below).
- In the sheet they draw **white outlines round the units**, plus the rim of the tissue.
- It's the first modular pattern in this thread that shows in the tissue itself: the units are outlined by a different kind of cell, laid down by the rhythm alone.

**But the outlines are incomplete.**
- Border cells cover only about a third of the seam cells (105 to 195 of 290 to 410).
- The outlines have gaps, so the unit cells stay joined into one piece in every run (405 to 495 unit cells, one piece).

**What the arms do to the form:**

| arm | result |
|---|---|
| **mark** | outlines in white; the form is unchanged |
| **stick weakly** | the same as mark: no visible grooves |
| **let go** | border cells come loose and scatter, leaving ragged gaps where the outlines were. The units don't separate, because the gaps in the outline still join them. In one run (spread 2%, seed 2) the tissue rearranged enough to merge units: 7 domains, and only 53% of border cells on seams. |
| **pull together** | more border cells (114 to 195) and thicker outlines. The form is little changed: no visible quilting. |

## Against the expectations
| expectation | result |
|---|---|
| **mark: a honeycomb drawn in types** | **met, partly**: outlines with gaps |
| **let go: falls apart into unit-sized pieces** | **not met**: one piece; the outlines leak |
| **loosen: grooves** | not seen |
| **tighten: a quilted surface** | not seen |
| **doubt: the border is a band or points, not a line** | points in Part 1; broken lines in Part 2 |
| **doubt: forces change the tiling** | in one run (let go), yes |

## What this says
1. **Rhythm can lay down an outline round every unit.** "Among the last my wave reaches" is a local signal that finds unit borders without any cell knowing about units. The result is a tissue patterned into outlined compartments.
2. **The outlines are broken lines.** The places where two waves meet at exactly the same step give a clean border signal; elsewhere along a seam one wave leads and the cells there look like part of a unit. So a third of the seam is marked.
3. **Turning broken outlines into physical separation doesn't work.** Units stay connected through the gaps. Visible modules in form would need complete outlines, or a way for the outline to close its own gaps, for example border cells recruiting their neighbours along the seam.
4. **Against the test agreed with the owner:** a visible honeycomb appeared quickly, as a pattern of cell types, but it doesn't yet change the body's form. Halfway.
