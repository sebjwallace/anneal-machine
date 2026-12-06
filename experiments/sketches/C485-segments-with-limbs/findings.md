# C485 · Segments with limbs: findings

Date: 2026-12-06. Backlog B-133. Part 1 data in `part1/` (`out-all.txt`, `out-territories.txt`, `sheet.png`, `video-segments-with-limbs-part1.mp4`); Part 2 data at the top level.

## Part 1: growth at the last-reached cell

| arm | territories, s1 / s2 | territory centres along / across the founders' axis (sd ratio) | body extent along x, across y | form, by eye |
|---|---|---|---|---|
| polar (fade across only) | 3 / 3 | 2.1 / 1.7 | 1.84 × 0.82, 1.63 × 0.92 | a strand along the axis, three segments in a row; no limbs (one small side bump in seed 2) |
| polar16 (fade across, slowly along) | 4 / 5 | 2.7 / 2.7 | 1.27 × 0.63, 1.22 × 0.67 | a thicker body along the axis, segments partly two abreast; knobs, no limbs |
| even8 (C483 full) | 6 / 7 | 0.95 / 1.2 | 0.95 × 0.90, 0.93 × 0.85 | several arms in all directions |
| nofade | 1 to 7 (flickering) / 3 | 0.18 / 0.89 | 0.61 × 2.35, 1.68 × 1.61 | a long strand in a direction of its own (vertical in seed 1, diagonal in seed 2), segments in a row |

- **Segments, yes: fading across the axis gives a strand of segments along the axis.** In both seeds the polar body is a strand roughly along the founders' axis, about twice as long as wide, divided into three territories in a row. The strand leans about 20 to 25° off x as the inherited axis drifts. Without fading (nofade), the strand's direction is set by chance (vertical in seed 1). With fading across the axis, the genome sets it.
- **Limbs, no.** Growth went almost entirely to the strand's tips. This was the first risk named: growth goes to the cell a wave reaches **last**, and with no fading along the axis, the last cell is always far along the strand, never at a flank. Sideways wave ends exist (waves fade there), but a single "last cell" per beat never picks them.
- **Fading slowly along (polar16)** gives a shorter, thicker body, still along the axis, with 4 or 5 territories partly two abreast, and some knobs at the edge. No limbs.
- **The segments are long:** with three territories over a strand about 1.7 long, each segment is about 0.55, nearly twice the hold-off reach (0.3). Each pacemaker's wave covers its segment along the strand until it meets a neighbour's.
- **Controls repeat C483:** even fading gives arms (6 and 7 territories), and no fading gives a strand. The strand flickered between 1 and 7 territories in seed 1's last frames, so its units are not settled.

## In short
An inherited direction with fading across it makes a segmented strand along the genome's axis, which no other arm does reliably. But no limbs: the growth rule's single "last-reached cell" per beat sends all growth to the tips. Limbs need growth at every place a wave ends, including the flanks, not just at the furthest one.

## Part 2: growth at a random local wave end
Data: `out-all.txt`, `out-territories.txt`, `sheet.png`, `video-segments-with-limbs.mp4` (seed 2).

| arm | territories, s1 / s2 | sd ratio along / across | extent along x, across y | form, by eye |
|---|---|---|---|---|
| polar | 7 / 4 | 1.8 / 1.1 | 1.13 × 0.68, 0.96 × 0.85 | a lobed body with arms in several directions (s1); a broad triangle with lobes (s2) |
| polar16 | 4 / 3 | 2.6 / 1.3 | 1.08 × 0.59, 1.08 × 0.86 | broad bodies, somewhat longer along x |
| even8 | **1 (stalled at 57 cells)** / 7 | – / 1.2 | 0.23 × 0.27, 0.88 × 0.92 | stalled / arms |
| nofade | 2 / 5 | 0.8 / 0.95 | 0.83 × 1.05, 0.99 × 0.87 | lobed bodies, **no longer strands** |

- **No limbs, and the strand is gone.** Spreading growth over every place a wave stops makes every arm grow a broad, lobed body. The polar arm is only somewhat longer along the axis (extent ratio 1.7 and 1.1, against 2.2 and 1.8 in Part 1). Even the no-fade arm, which grew a strand in Part 1 and in C483, now grows lobes. The strands and the segments in a row came from growth concentrated at the tips, not from the fading.
- **The risk named in Part 2 happened in a different form.** Flank growth didn't make a slab. It made lobes in every direction, because local wave ends lie all round the body's edge wherever territories meet the surface. Nothing in the rule concentrates growth at a few places on each flank.
- **One run stalled (even8, seed 1, at 57 cells).** A trace showed the wave's local ends were all just inside the surface, with 5 contacts each, one too many to count as having room. So 945 of 962 beats grew nothing. In Part 1 the rule fell back along the wave to the latest cell with room, so it never stalled this way.

## In short (both parts)
- An inherited axis with fading across it gives a segmented strand along the axis, but only while growth goes to the farthest point, the tips (Part 1).
- Growth spread over every local wave end makes broad, lobed bodies in every arm, strand and segments gone, and no limbs (Part 2).
- Limbs need growth concentrated at a few persistent places along each flank. Neither "the farthest point" nor "anywhere the wave stops" gives that.
