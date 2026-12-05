# C413 · Spirals: findings

A catalogue gene (`genes/spiral-medium.json`: type-blind cohesion, two kinds, and a signal section) expressed by `gene-catalogue/engine.js`, with the signal section run through the engine's per-step hook. 1,500 cells in a disc; one shared pulse channel; random starts until step 2,000 of 4,000. Part 1 (one run) in `part1/`; Part 2 (the fix: starts five times as often) in `out-all.txt`. Video (not committed): `video-mixed-s1.mp4` (Part 2, first 2,160 steps).

## Readings (Part 2)

| Arm | Activity after starts stop (of 2,000 steps; s1, s2) | Density unevenness, start → end |
|---|---|---|
| uniform (both rest 8) | 11, 7 | 0.32 → 0.40; 0.32 → 0.36 |
| mixed (rest 8 and 16) | 39, 0 | 0.32 → 0.40; 0.32 → 0.36 |
| mixed + moving | 0, 13 | 0.32 → 0.37; 0.32 → 0.40 |

Part 1 (mixed, s1, starts at 2 × 10⁻⁵): waves crossed the tissue (up to about 80 cells firing at once); activity ended when starts stopped.

## Predictions
- **uniform: activity dies within 200 steps: yes** (7, 11).
- **mixed: self-sustaining spirals in at least one seed: no** (0 and 39 steps). No spiral formed.
- **mixed + moving: self-sustaining and streaming (unevenness ≥ 1.5 × start): no** (0 and 13 steps; 1.15 to 1.25 ×). The unevenness rise is the same in the arms that do not move (it comes from the physics settling), so the crawl added nothing measurable.

## By eye
- Waves start, spread as rings and cancel where they meet; where a wave meets slow-recovering cells, it flows round them through the fast ones and closes up again. No free wave ends survive to curl.

## Why no spirals
With one firing neighbour enough, a wave front heals round any small obstacle: salt-and-pepper patches of slow cells are too small to break it. Spirals need a front broken over a stretch wider than the wave's own width, by a large patch or a large structure. (C405's circulating wave formed among the genome's modules: large structured obstacles.)
