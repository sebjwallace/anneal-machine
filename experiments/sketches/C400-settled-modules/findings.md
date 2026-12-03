# C400 · Settled modules: findings

The 2D clock growth (ring tail from radius 3 to 36, period 300, 4,000 steps after growth, shared tail clock), one seed per arm. Picture: `sheet.png` (left to right: C399 rules, settle, sheet). Readings: `part1/readings-*.json`, `out/readings-sheet.json`.

| Arm | Pieces | Core patches | Cores touching no other segment's core | Frozen cells' movement, last 1,000 steps |
|---|---|---|---|---|
| C399 rules | 76 | 69 | 100% | 1.27 |
| settle (border glue across segments, maturation, clearer ranking) | 77 | 81 | 100% | 0.024 |
| sheet (Part 2: push only core to core across segments, all else glues) | 46 | 79 | 100% | 0.105 |

## Predictions
- **Settled (moving less than a tenth as far as C399 rules): yes** (settle 0.024, sheet 0.105, against 1.27).
- **Cores separate from other segments' cores: yes** in every arm.
- **A sheet (1 to 3 pieces): no** (77 settle; 46 sheet). Part 2's wider glue joined some modules into pairs and short chains, but the field stays mostly separate beads with gaps.

## By eye
- settle: each core is now one round ball inside its own border (C399 rules: cores in clumps), and the field stops changing once cells mature. But the modules sit apart with gaps, as in C399 rules.
- sheet: some modules touch and pair up; still gaps. Some cores near the edge lost their borders (bare orange balls).
- What makes the gaps: the rings bead up (a thin sticky ring breaks into droplets), and each droplet draws its cells in; nothing fills the space that opens, and adhesion reaches only 1.6 cells, so gaps never close. Glue between modules cannot act across a gap that opened before it took hold.
