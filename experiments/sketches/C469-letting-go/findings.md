# C469 · Letting go: findings

Date: 2026-12-05. Backlog B-129. The hypothesis, with Part 2's fix, is in `hypothesis.md`; Part 1's runs are in `part1/`.

**Setup:**
- One sticky class with C463's charge.
- A cell that lets go stops attracting anything and leaves the charge network, but keeps its personal space.
- Bodies: a strip 6 by 60, and a disc of 300.
- 20,000 steps, three seeds.

**Arms:**
- **collision:** a cell lets go after it has been driven to fire from opposite sides 3 times.
- **heartbeat:** a cell lets go after it has fired on its own 3 times.
- **random:** the same number of cells let go as in the collision arm, at random cells.
- **none:** nothing lets go.

**Outputs:**
- Videos: `video-letting-go-s1.mp4`, `video-letting-go-s2.mp4`.
- Stills: `still-end-s1.png`, `still-end-s2.png`.
- Numbers: `out-all.txt`, `out-seam.txt`, `out-erosion.txt`.

## Part 1: the collision test was wrong
The first test counted every kick a cell received, including kicks arriving while it was resting. Cells on either side of it in the same wavefront kick it from opposite directions at once, so almost every cell registered as a collision: 25,000 to 28,000 events with nothing letting go. In the collision arm nearly every cell let go and the body dissolved. Part 2 tests only at firing, using the kicks that actually drove the cell.

## What happened (Part 2)

### Where waves meet, with nothing letting go
**Disc:** collisions are rare, 625 to 1,131 per run, and lie on **a straight seam**. Half to four-fifths of them (49 to 82%) fall within a band 0.08 wide along one line through the centre; a uniform spread would put about 15% there. The seam runs from the centre to the rim, straight across from where the heartbeat sits. My reading, not tested: a wave doesn't spread as a perfect circle on the packed lattice, so its two halves going round each side of the centre arrive together on the line behind it.

**Strip:** collisions are spread along most of its length (363 to 565). The meeting place of the end heartbeats' waves drifts around.

### Collision arm: few cuts, and they stop
- **Disc:** 5 to 9 cells let go. They are on the seam, at the centre and at the rim: **a short slit along the seam**, starting from the centre. It deepens no further; letting go stops once the slit opens.
- **Strip:**
  - Seed 2 was **cut cleanly into two pieces** (175 and 173 cells) by step 4,000, and stayed in two.
  - Seeds 1 and 3 lost 23 and 40 scattered cells but stayed in one piece.
  - In every seed, letting go stopped by step 12,000 to 16,000.

### Heartbeat arm: erosion from one side
- **Disc:** 67 to 89 cells let go, about a quarter of the body. The loss is **concentrated on one side** (concentration 0.49 to 0.72; 1 would be a single direction). Each time the heartbeat leaves, the next thinnest cell nearby takes over, so the body is eaten away from the side where it beats. The loose cells pile up there as a crescent of debris.
- **Strip:** 78 to 102 cells let go, mostly from the ends. In seed 2 a notch formed in the middle instead.

### Random arm (same count as collision)
Scattered single gaps and no cuts, including in strip seed 2, which lost 29 random cells and stayed whole.

## Against the expectations
| expectation | result |
|---|---|
| **collision, strip: cuts into pieces of a typical size** | **partly met**. One clean cut in three seeds, then it stops; no repeated cutting, no typical size. |
| **collision, disc: few cuts; a notch could deepen into a cleft** | **met in a different form**. There is a slit, but it starts at the centre on the seam rather than at a notch, and it doesn't deepen. |
| **heartbeat: bumps worn away, eroding body** | **met, but lopsided**: erosion from one side, following the heartbeat, rather than all round. |
| **random: scattered pits** | met |
| **the doubt: collisions are hard to detect cleanly** | met in Part 1; fixed in Part 2 |

## What this says
1. **A body has a seam behind its heartbeat.** Even in a round body with one heartbeat, there is a line where the wave meets itself, straight across from the heartbeat. Cutting along it makes a slit: a body's geometry and its rhythm mark where it would split.
2. **Cutting along the meeting line removes the meeting.** Once cells there let go, the waves no longer meet across the gap, so the cutting stops. It is self-limiting. One cut per body is natural; repeated cutting would need each piece to grow a new meeting line, i.e. to grow (C468).
3. **Losing the heartbeat eats the body from the side it beats on.** The heartbeat is a thin cell; removing it makes its neighbour the thinnest, so the erosion follows the rhythm around a small arc. This is the opposite of C468: there the heartbeat built, here it consumes.
4. **Rhythm can split a body.** C421 found it couldn't. Here it did once (strip seed 2), and only because the cells where the waves meet let go.
