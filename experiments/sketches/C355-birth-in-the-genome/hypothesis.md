# C355 · Birth in the genome: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlogs B-72, B-87. **Where it sits: objective** (the owner's growth idea, with birth written into the genome).

## Question

C354: settle-freeze-spawn grows layered worlds in seconds, but a fixed birth rule (four children, fixed distance, random directions) made nearly every genome grow founder-with-halo units. Put birth in the genome:
does the genome then shape what grows (rings, cells, branches), with frozen structure guiding later growth?

## Design

C354's growth (freeze at age 60 when the 30-step mean speed is at most 10 % of the particle's own peak; frozen particles still act; cap 420; at most 4,000 steps) with headings and C352's relationships (several
terms per pair; one-sided sensing angles averaged over the sides that sense; energy-derived forces; overdamped turning; personal space −5 inside 0.03). Frozen particles neither move nor turn.

Each kind has **birth genes**: number of children (0 to 6), **birth angle** β (where the first child appears, relative to the parent's heading), **spread** (angle between siblings, centred on β), **child turn**
γ (child heading = parent heading + its birth direction offset + γ), **child kind**. Children appear 0.035 from the parent. Every particle carries a depth; it spawns only below the genome's depth limit.

Genomes (hand-set):
- **halo** (control, birth not in the genome): C354's layered genome, children in random directions.
- **ring**: 20 seeds (kind 1) push each other (−0.3 over 0.03 to 0.3) and each spawns one wall (kind 0) ahead; a wall spawns one wall at β 30°, γ 30°, so each step turns 60°: a hexagon after six; depth limit 6.
  Walls: C351's own-kind side-sensing (+1, 0.035 to 0.1, one-sided at 90°).
- **cell**: 20 cores (kind 1) push each other (as ring) and each spawns 6 walls at once around itself (spread 60°), each facing along the ring (γ 90°). Walls as ring; wall–core +0.5 sensed by the wall at 90° (C352's
  inside). Walls do not spawn.
- **branch**: 6 founders; each particle spawns 2 children at ±30° from its heading (β 0°, spread 60°, γ 0°), depth limit 5 (63 per lineage). One kind: pull +0.3 over 0.03 to 0.07, push −0.1 over 0.07 to 0.2.

Random genomes 1 to 6: 3 kinds, 12 founders of kind 0, depth limit 4; per kind: children 0 to 4, β and γ uniform on the circle, spread 0° to 90°, child kind any; per pair: strength ± log-uniform 0.02 to 1, band
start 0.035 to 0.12, width 0.03 to 0.15, and for each side independently either no angle or a one-sided angle uniform on the circle.

10 runs, one start each.

## Arithmetic

- Ring: a chain of births turning 60° each step returns to its start after six: a hexagon of side 0.035. Side-sensing (C351) agrees with this geometry, so rings should hold.
- Cell: six walls born round a core at 0.035, facing round: C352's settled geometry, grown rather than gathered.
- Branch: each lineage a binary tree; the medium push spreads branches; lineage spread (mean distance of descendants from their founder) should be several times the halo's.

## Readings

Per lineage (a founder and its descendants): **spread** (mean distance of descendants from the founder); **roundness** of its walls (C351's reading about their own centre) for ring and cell; **filled**
(cell: the core within 0.8 × the walls' mean radius of their centre). Per run: particles, steps, overlap (some child froze before the last founder froze), pictures by kind with fronts, snapshot strips.

## Predictions

- Ring: at least 50 % of lineages with 6 walls reach roundness at least 0.8.
- Cell: at least 50 % of lineages filled with roundness at least 0.8.
- Branch: mean lineage spread at least 2 × the halo's.
- Random genomes: by eye, at least 4 of 6 grow something other than founder-with-halo units (judged on the sheet; a weak, declared-in-advance criterion).
- Each run under 1 minute.
