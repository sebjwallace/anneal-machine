# C478 · Closing the outline: findings

Date: 2026-12-05. The hypothesis is in `hypothesis.md`.

**Setup:**
- C477 Part 2: border cells are cells regularly among the last their wave reaches.
- Added recruitment: every 50 steps, a unit cell touching two border cells on roughly opposite sides (over 120° apart) becomes a border cell for good.
- **Arms:** mark + recruit, and let go + recruit (border cells attract nothing from step 8,000).
- Spread 1% and 2%, two seeds.

**Outputs:**
- `sheet.png`: steps 6,000 and 20,000.
- Video: `video-closing-the-outline.mp4`.
- Numbers: `out-all.txt`.

## What happened
**Recruitment floods the tissue.**
- By step 4,000 there are 210 to 276 border cells, more than C477's final counts. By the end there are 359 to 527 of 600.
- In the sheet the white spreads from the outlines across the inside of the disc. Only a ring of small units near the rim keeps its unit cells.

**Why:** in a packed tissue, any cell next to a thick line of border cells has border cells on two sides, so the "between two border cells" rule moves through patches as a front rather than running along lines. That's the first doubt.

**The units don't come out as pieces of unit size.**
- **mark + recruit:** the remaining unit cells are a few groups, 3 to 6 of 5 or more cells, of very different sizes (5 to 180), all near the rim.
- **let go + recruit:** most of the tissue is loose border cells. 3 to 5 small groups of unit cells (10 to 39 cells) are left, scattered among them. Some groups are about the size of a unit, but there are few of them, and they're remnants rather than a tissue that parted along its seams.

**Spread 2%, seed 1:** one heartbeat took the whole tissue (1 or 2 domains), so there were almost no seams, and only the rim was outlined. The seeds differ from C477's (a new random stream), so this run isn't comparable to C477's seed 1.

**"Near a seam"** reads 0.89 to 1, but it means little here: with units of about 25 cells, almost every cell is on or next to a seam.

## Against the expectations
| expectation | result |
|---|---|
| **outlines closed, still mostly on seams** | **not met**: the outlines flood the inside |
| **let go: the tissue parts into unit-sized pieces** | **not met**: a few remnant groups among loose cells |
| **doubt: recruitment spreads off the seams** | **met** |

## What this says
1. **A local "fill the gap" rule can't tell a gap in a line from the edge of a patch.** In a packed sheet, a thick line has cells on both sides of every neighbour, so the rule spreads sideways. Closing outlines would need the rule to know the line's direction (recruit only along the line), which is more than a cell easily knows.
2. **This is the end of the cheap steps in this direction, as agreed.** Rhythm alone tiles a tissue into stable units (C476) and outlines them (C477). Getting from outlines to separate modules in the body didn't work with local rules after two tries. Diminishing returns.
