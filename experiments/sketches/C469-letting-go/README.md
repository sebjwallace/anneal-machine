# C469 · Letting go

Backlog B-129. Can activity carve a body? A cell lets go (attracts nothing and leaves the charge network) in one of these arms:
- **collision:** where waves meet head-on;
- **heartbeat:** when it keeps firing on its own;
- **random:** at random, as a control;
- **none:** never.

Bodies: a strip and a disc.

**Result:**
- **A round body with one heartbeat has a seam,** a straight line from the centre to the rim, opposite the heartbeat, where its wave meets itself.
- **Letting go there** opens a short slit, or cuts a strip in two (one seed in three). Then it stops: the cut removes the meeting.
- **Letting go at the heartbeat** eats the body away from the side it beats on, like C468 in reverse.

The first collision test caught every wavefront (Part 1); Part 2 tests only at firing.

**Files:**
- Notes: `hypothesis.md`, `findings.md`, `corollaries.md`, `disclosures.md`.
- `sim.js`: run with `node sim.js <collision|heartbeat|random|none> <strip|disc> <seed>`. The random arm needs `RANDOM_TOTAL`.
- `genes/`, `part1/`, `logs/`, and the numbers in `out-all.txt`, `out-seam.txt`, `out-erosion.txt`.
- `video.py <seed>` makes the videos and stills.
