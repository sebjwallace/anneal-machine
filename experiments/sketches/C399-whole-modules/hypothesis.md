# C399 · Whole modules: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-107. **Where it sits: exploratory.**

## Question

C398: a push at every core–border contact breaks the strand into separate pieces, but every core and every border is its own piece; borders do not wrap their cores. Give each segment an identity (odd or even) and push only **between segments**; inside a segment, let core and border stick. Does each piece become one whole module, a core wrapped by its own border?

## Design

C398's run (roles on, coupling 0.05, 6,000 steps after growth), with:
- **Segment identity**, frozen with the rest, two ways (arms):
  - **count**: the number of complete ticks a cell's clock has made (inherited from the tail), odd or even. Changes exactly at the clock's wrap, between one segment's border half and the next segment's core half.
  - **clock2**: a second clock at twice the period (own ±10% rates, own coupling 0.05, inherited from the tail); first half of its cycle even, second odd. Should flip near the same place, but can drift.
- **Adhesion** between frozen cells: different identity: **push −0.3** (C398's). Same identity: core–core 0.4, border–border 0.2, **core–border 0.3** (between the two: by differential adhesion, the stickier core should go inside and the border round it).
- Periods 300 and 600; seeds 1, 2.

## Readings
- **Pieces** (≥ 5 cells); **whole modules**: pieces holding exactly one core patch (≥ 3 cells) and at least 3 border cells; share of cores in whole modules.
- **Wrapping**: in a whole module, distance between the core's centre and the border's centre over the piece's radius (0: border all round the core; about 1: side by side).
- Pictures and a video.

## Predictions
- **count**: at least 80% of cores in whole modules at both periods; pieces about equal to segments.
- **Wrapping**: median offset < 0.5 at period 600 (border at least partly round the core); weaker at period 300 (thin halves).
- **clock2**: fewer whole modules than count (some slivers where its flip misses the wrap), but at least 50%.

## Part 2 (written after Part 1, before running Part 2)

Part 1: cores are wrapped by their borders (offset 0.09 to 0.18), and at period 300 nearly every core is in a whole module (93 to 100%). At period 600, with count, only 50 to 67%: in about half the segments, the border has left its core and sits alone. Each border lies between its own core (pull 0.3) and the next segment's core (push −0.3), equal and opposite, so which way it goes is chance. One fix: a **weaker push, −0.1** (C398: −0.1 already separates every segment), so the pull inside a segment outweighs the push between segments.
- Same arms and seeds. Predictions: count: at least 80% of cores in whole modules at both periods; clock2 at least 50%.
