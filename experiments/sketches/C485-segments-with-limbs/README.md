# C485 · Segments with limbs

Backlog B-133. C483's growing body, with an axis each cell inherits (founders along x) and waves that fade differently along and across it. Arms: fade across only, fade across and slowly along, fade equally (C483), never fade; two seeds each; paces even. Where it sits: exploratory.

In short: segments, but no limbs. Fading only across the axis gives a strand along the genome's axis, divided into three territories in a row, in both seeds. Without fading the strand points in a chance direction. But growth went to the strand's tips, because the growth rule picks the single cell a wave reaches last, which is always the farthest along the strand. Part 2 (folded in at the owner's suggestion) spread growth to a random local wave end instead. Every arm then grew broad, lobed bodies: the strand and segments went, and still no limbs (one run stalled). Limbs need growth concentrated at a few persistent places, not at the farthest point or anywhere the wave stops.

- `hypothesis.md` (Part 2 added before it ran), `findings.md`, `corollaries.md`, `disclosures.md`, `genes/`, `part1/`
- `sim.js <polar|polar16|even8|nofade> <seed>` (env PART=1 for Part 1): `out/`, `out-all.txt`; `analyse.py`: `out-territories.txt`; `sheet.py`: `sheet.png`; `video.py`: `video-segments-with-limbs.mp4` (not committed)
