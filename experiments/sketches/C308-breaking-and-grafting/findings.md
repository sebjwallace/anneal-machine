# C308 · Breaking and grafting: findings

Run: `node run.js` (Parts A, B1, B2; about 1 minute) and `node run-part-b3.js` (Part B3; about 1 minute). Deterministic. Design in
hypothesis.md (written before Parts A to B2) and hypothesis-part-b3.md (written after them, before B3). Date: 2026-12-02. Backlog B-59.
**Where it sits: exploratory. Part B3 was added after B1's result, disclosed. The normal sheet reproduced C307 (identities 90.6%; repeats
0.83).**

## In short

**The cascade repairs itself and copies itself. Cut a 20 × 20 square out and let it regrow: with organisers, the repeats came back as they
were (correlation with before 0.97; identities 100%), including an empty core where there had been one; without organisers they came back
different (0.25). Give the sheet a second source of A at its far edge and, on a sheet wide enough, it built a mirror image of itself: regions
0-1-2-1-0 instead of 0-1-2, repeats symmetric about the middle (mirror correlation 0.89 against 0.15 with one source), the same in every seed
(0.85): the classic limb-bud graft, here. On the narrow sheet the same graft did something else: the two gradients overlapped so much that the
whole left-right axis vanished, leaving three horizontal stripes of regions with rows of repeats along their boundaries. A short line of cells
grafted as an organiser into one region's core barely mattered: it carved a small rim around itself and moved a spot or two (correlation with
the ungrafted sheet 0.90 inside that region, 0.97 outside).**

**Part A · cut and regrow** (square x, y 22 to 41: the centre region's core and parts of its rims):

| | identities in the square back as before | repeats in the square, correlation with before (per seed) | mean | whole sheet |
|---|---|---|---|---|
| organisers | 100% (all seeds) | 0.99, 0.99, 0.91, 0.97, 0.96 | **0.97** | 0.91 |
| free repeats | 100% | −0.25, 0.60, 0.58, 0.28, 0.03 | 0.25 | 0.80 |

**Part B · grafts:**

| sheet | A bands along the middle row (seed 1) | identities agree between seeds | repeats, correlation between seeds | mirror symmetry |
|---|---|---|---|---|
| normal, 64 wide | 0 from 0, 1 from 21, 2 from 43 | 90.6% | 0.83 | 0.81 |
| B1 · second source, 64 wide | **0 everywhere** | 94.7% | 0.20 | 0.33 |
| B3 · one source, 128 wide | 0, 1 from 21, 2 from 42 to the right edge | | 0.49 | 0.15 |
| **B3 · second source, 128 wide** | **0, 1 from 22, 2 from 43, 1 from 85, 0 from 107** | | **0.85** | **0.89** |
| B2 · organiser grafted (64 wide) | as normal | 90.7% | 0.83 | 0.79 |

B2 against the same seed without the graft: correlation 0.90 inside the grafted region, 0.97 outside; spots on the graft line 0, 0, 1, 0, 0; spots
not in a normal position 1, 4, 0, 1, 0; spot counts unchanged (one seed 24 → 23).

Pictures: `cut-organisers.png` and `cut-free.png` (before and after, the cut marked in red), `mirror.png` (narrow sheet, two sources: identities and
two seeds' repeats), `mirror-wide.png` (wide sheet: one source above, two sources below), `graft.png` (normal; two seeds with the graft, marked in red).

- **Regrowth is faithful with organisers.** The cut region's chemicals came back from the sources around it (identities exact, since each cell keeps
  its own rates), and the repeats, restarted from fresh noise, settled where the organisers put them. In seed 1 the centre core had no spot before
  the cut and none after. Free repeats regrew into a different arrangement, joined to the old pattern at the cut's edge.
- **A second source mirrors the sheet, given room.** On the wide sheet the pattern between the two sources is the original read from both ends: a
  copy, reflected. It's as reproducible as the normal sheet. With one source, the wide sheet's band-2 region (85 cells wide) has no vertical
  organisers in it, and its repeats are free (correlation 0.49).
- **Too little room erases an axis.** On the narrow sheet, A never fell below the first threshold anywhere: no vertical boundaries, so no vertical
  organisers; the sheet became three horizontal bands, each with rows of repeats along its edges (a segmented look), less reproducible (0.20).
- **A small grafted organiser is absorbed.** It changed the zones around itself (a new rim) but the repeats mostly stayed, because the region's core
  spot already sat near it.

## Reading it

**Why regrowth is faithful.** Everything that decides where repeats go lives outside the repeats: sources, thresholds, boundaries, organisers. A cut
removes the repeats but not the reasons for them, so they come back to the same places. Free repeats carry their reasons only in their own past
(where the noise happened to start them); cut that out and the past is gone.

**Why the mirror works.** Cells read positions as amounts of chemical, not as distances from a particular edge. Two equal sources make the amounts
symmetric, so the cells read symmetric positions and build a symmetric pattern. The cascade then copies everything below, boundaries, organisers and
repeats, reflected. That's why in limbs a second signalling centre gives mirror-image digits: the tissue doesn't know which source is the "real" one.

**Why size matters.** Positional reading works only where the gradient falls through its thresholds. Two sources a few decay lengths apart fill the
space between with too much signal, and the readings that would have made the middle regions never happen: an axis erased, not duplicated. (In the
narrow case my arithmetic put the middle on the threshold; it came out just above.)

## What it means (observations for the table)

- **Cascade-built structure regrows faithfully**: cut out, it returns to its old layout (0.97), where free repeats don't (0.25).
- **A second source makes a mirror-image copy of the architecture** when there is room for the gradients to fall through their thresholds between the
  sources (mirror symmetry 0.89, reproducible 0.85).
- **Without that room, a second source erases an axis**: the sheet loses its left-right structure and keeps only the other axis's bands.
- **A small grafted organiser has local, mild effects** where it sits beside existing structure.

## Noted, not pursued

Scaling (sheets of different sizes: does the layout scale or add tiles?), organisers grafted across boundaries or in empty space, cutting through a
boundary, two sources of different strengths (partial mirroring, as in partial digit duplications), cutting with cells' own rates also lost
(regeneration from new cells).
