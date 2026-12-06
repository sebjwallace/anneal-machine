# C472 · Budding: findings

Date: 2026-12-05. Backlogs B-128 and B-129. The hypothesis, Part 2 and the pilot are in `hypothesis.md`; Part 1 is in `part1/`.

**Setup:**
- C468's growth at the heartbeat plus C469's cut: a cell driven to fire from opposite sides 3 times is removed.
- Start from 60 cells, with room for up to 500 living cells. 60,000 steps, three seeds.
- Arms: **bud** (growth plus cut), **grow-only**, and **grow-random-cut** (the same number of removals, at random cells).

**Outputs:**
- Video: `video-budding.mp4`. Top row is Part 1 (strong waves), bottom row Part 2 (weak waves).
- Stills: `still-step8000.png`, `still-end.png`, `sheet-8000.png`, `sheet-end.png`, `part1/sheet-end.png`.
- Numbers: `out-all.txt`, `out-shape.txt`.

## Part 1 (kick 0.3, strong waves): no budding
- The bud arm grew long fingers, just like grow-only, and stayed in one piece in all seeds. The one exception: seed 2 lost a tip piece of 48 cells at the very end.
- Cuts were rare: 4 to 55, most of them late.
- **The reason:** the tip's wave reaches the whole finger before any other cell can fire on its own. The tip stays the only heartbeat, and nothing meets anything.

## Part 2 (kick 0.15, weaker, slower waves)
- **The pilot** (`pilot/`): weaker kicks give many more heartbeats (1,601 against 233 firings on their own) and many more collisions (450 against 48).
- **Many heartbeats change growth itself.** Instead of one finger, the body grows from several heartbeats round its rim at once. It becomes a **lobed body with three or four lobes** (a trefoil, a rounded triangle) and fills to 500 cells by step 10,000. That happens with and without the cut. Elongation is 1.1 to 1.5, against 2 to 9 with strong waves.
- **Waves meet everywhere, not on lines.** Cells marked as driven from opposite sides are scattered through the body (the red rings in the video).
- **So the cut removes scattered single cells,** 17 to 121 of them, leaving small holes. The body stays one piece in every seed and every arm, including random cuts.

**Budding didn't happen** in either part.

## Against the expectations
| expectation | result |
|---|---|
| **bud: pieces of a typical size coming off** | **not met**, in Part 1 or Part 2 |
| **grow-only: one piece** | met |
| **grow-random-cut: pieces of all sizes** | **not met**: one piece. Removing 17 to 121 single cells from a thick body doesn't break it. |
| **doubt 1: many heartbeats cut it into crumbs** | not met: scattered holes, no crumbs |
| **doubt 2: the knob never beats before the tip's wave arrives, so nothing meets** | **met in Part 1** |

## What this says
1. **Budding needs a line, not points.** In C469 the meeting line was clean because one heartbeat sat in a round body. In a growing body, there is either one heartbeat (strong waves), so nothing meets, or many (weak waves), so meeting points are scattered. Neither gives a clean line to cut along.
2. **Conduction sets the form.** Strong waves let one tip dominate, giving a finger. Weak waves let several heartbeats coexist, giving a lobed body with as many lobes as heartbeats that can hold their own. That's a dial between finger and lobes, found by accident.
3. **Taking single cells away doesn't divide a thick body.** A body only comes apart if it's thin where the cuts are, or if the cuts form a line.
4. **C470's break-up came from elsewhere.** There, the body was taken apart by removals all over a thin finger, not by a clean cut.
