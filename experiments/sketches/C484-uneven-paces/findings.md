# C484 · Uneven paces: findings

Date: 2026-12-06. Backlog B-132. Data: `out-all.txt`, `out-territories.txt`, `sheet-s1.png` and `sheet-s2.png` (territory above, pace below), `video-uneven-paces.mp4` (seed 1).

| arm | territories at the end, s1 / s2 | body | pace of the body's cells (mean per territory) | share of the body from the fastest third of founders |
|---|---|---|---|---|
| even (C483 again) | 7 / 7 | several arms | 0.95 to 1.02 | 0.02, 0.02 (arbitrary when paces are equal) |
| uneven, no fade | **1 / 1** | a long strand | 0.92, 1.04 | 0.04, 0.24 |
| uneven, H 8 | **7 / 8** | several arms | **1.09 to 1.20** (all fast) | **0.95, 0.94** |
| uneven, H 4 | 1 / 1 | stopped at 81 to 97 cells | 1.06, 1.07 | 0.45, 0.40 |

- **The even arm repeats C483 with new seeds:** 7 territories in both, a body with arms. C483's result holds.
- **Without fading, the fastest pacemaker takes the whole body.** One territory owns all 600 cells in both seeds, and the body grows as a long strand, as C483's no-fade arm did while it had one pacemaker. In C483 that strand then split into territories in a row, because all paces were equal. Here no second territory ever holds: whatever starts is overdriven by the faster wave. As predicted.
- **With waves fading after 8 relays, the units survive in number (7 and 8 territories), but the slow ones don't survive as lineages.** Every territory at the end is fast (mean pace 1.09 to 1.20 against founders spread 0.8 to 1.2), and 94 to 95% of the body descends from the fastest third of the 40 founders. The slow founders' cells stay in a small mixed patch where the body began (visible in the pace row).
  - The reason is growth. A fast pacemaker beats more often, so its territory grows more. The cells at its wave ends are mostly its own lineage, so its daughters are fast. New territories then appear in that fast new tissue.
  - **So fading waves protect the number of units, not the slow units.** The competition between rhythms turns into a competition between lineages, carried out by growth.
- **Without fading, the pace of the body doesn't follow the winner.** The one fast pacemaker drives growth at the far end of the strand, where its wave ends. The cells there are unrelated, so the strand is grown from whatever lineage sits at the far end (slow in seed 1, mean 0.92).
- **Waves fading after 4 relays stop growth.** The waves don't reach the surface from most pacemakers, so 970 of about 1,000 own beats found no cell with room. The bodies stopped at 81 to 97 cells with one territory. The wave's reach must exceed the distance to the surface.

## In short
With uneven paces, fading waves are what keep the body divided into units: without them, one fast pacemaker takes everything (1 territory against 7 or 8). But fading doesn't save slow units. Fast units grow faster, their daughters inherit their pace, and new units arise in fast tissue, so the body ends up made almost entirely of the fastest founders' lineages. Rhythm competition becomes lineage selection through growth, which is a result we didn't ask for.
