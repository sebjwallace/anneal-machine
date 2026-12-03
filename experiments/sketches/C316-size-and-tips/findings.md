# C316 · Size and tips: findings

Run: `node calibrate.js` (before the main runs, Part B's γ: `calibrate.txt`), then `PART=A node run.js` (about 3.5 minutes) and `PART=B node run.js`
(about 4 seconds). Deterministic. Design in hypothesis.md, written before the run code. Date: 2026-12-02. Backlog B-68 (1). **Where it sits: exploratory.
Nothing was changed after the run. Part A's bodies are not C315's exact bodies (a difference in how often the growth stream is drawn, disclosed), but the
same rules.**

## In short

**Neither hope came true cleanly. Cut a self-limiting body and it regrew only partly: three of five bodies came back to within 20% of their old size at each
spot size, the others stayed smaller, so size behaved less like a target and more like whatever the remaining spots could support. And the chemistry with a
true inhibitor leaking at the edge did what I'd named as the risk: the whole rim lit up, so the tissue grew everywhere at its edge into a round blob with a
mossy fringe, no fingers. Without the leak, the same chemistry grew irregular, lobed, amoeba-like bodies to full size, peaks spread through them, rather than
stopping as Schnakenberg's did.**

**Part A · cut and regrow** (C315's closed loop, Schnakenberg):

| spot size | area before / after the cut / at the end (per seed) | back within 20% | spots before → end |
|---|---|---|---|
| γ 1 | 1,332/1,051/1,061 · 772/536/761 · 711/496/602 · 672/492/505 · 848/611/688 | 3 of 5 | 9→7, 5→5, 5→4, 4→3, 6→5 |
| γ 2 | 338/253/308 · 805/583/622 · 366/249/280 · 289/224/309 · 481/388/399 | 3 of 5 | 5→5, 13→10, 5→4, 4→5, 7→6 |

**Part B · Gierer–Meinhardt on growing tissue** (γ 1, peaks about 11 apart):

| arm | steps to 3,000 cells | compactness | arms | tips | peaks |
|---|---|---|---|---|---|
| inhibitor leaking at the edge | 5,380 to 5,980 | 165 to 183 | 1 to 14 | 2 to 9 | **1 to 4** (the rim) |
| no leak | 8,460 to 12,360 | 205 to 318 | 3 to 9 | 5 to 9 | 14 to 24 |

Pictures: `cut-regrow-g1.png`, `cut-regrow-g2.png` (two seeds each: before, just after the cut, at the end), `gm-leak.png`, `gm-noleak.png` (five seeds each).

- **Regrowth is partial.** Bodies whose cut left spots near the new edge grew back (772 → 536 → 761); bodies whose remaining spots sat inside the tissue hardly grew
  (672 → 492 → 505). Spots were lost with the cut and seldom replaced. Size returned where the loop could restart, not as a set point.
- **A lit rim, not tips.** With the inhibitor draining at the edge, the activator rose along the whole edge (visible as a dark rim), so every edge cell was "in a
  peak" and growth went everywhere: a round blob, its fringe ragged and branching at the scale of single cells (the counted "arms" there are fringe, not fingers).
- **Gierer–Meinhardt without the leak doesn't stop.** Unlike Schnakenberg (C315), its peaks reached the edge often enough to keep growth going: irregular, lobed bodies
  with peaks spread inside, reaching 3,000 cells in 8,500 to 12,400 steps.

## Reading it

**Why the leak lit the whole rim.** Draining the inhibitor at every edge cell lowers it all along the edge equally, so the edge as a whole becomes favoured, not
particular points of it. Tips need a peak to win at one point of the edge and suppress its neighbours along the edge, which means the inhibitor's reach along the edge must
beat the edge's general advantage. Here it didn't: the edge advantage was too strong for its scale. A weaker leak, or growth that requires a peak (a local maximum), not just
above-average activator, would be the next things to try.

**Why size isn't a set point here.** The loop stops when spots are surrounded, and regrows only from spots at an edge. After a cut, spots near the cut regrow tissue; spots
deep inside don't, and new spots form only in new tissue. So the body regrows in proportion to how many spots the cut exposed. Nothing in the loop measures the body's size;
it only stops growing locally. A true size set point would need something that senses the whole (a signal that scales with size), which this loop doesn't have.

## What it means (observations for the table)

- **A self-limiting loop body regrows only partly after a cut** (3 of 5 within 20%): it stops locally, it doesn't sense its size.
- **An inhibitor drained along the whole edge lights the whole rim**: growth everywhere, no tips; tip growth needs a local winner on the edge.
- **With a true inhibitor and no edge exchange, the loop doesn't self-limit**: irregular lobed growth to any size.

## Noted, not pursued

Growth only from local maxima of the activator (a winner at a point); a weaker leak (mapped); a signal that scales with body size (sensing the whole); mechanics.
