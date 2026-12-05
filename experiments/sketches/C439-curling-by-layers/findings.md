# C439 · Curling by layers: findings

Date: 2026-12-04. Hypothesis in `hypothesis.md`. Strips of layers along their length, fibered together: orange (top) contracting, blue (bottom) expanding, grey (middle, one arm) neutral. One run each (deterministic). Seconds per run.

## Readings: total turn along the strip (180° = a U, 360° = a closed ring)

| arm | turn at the end | still turning at the end? |
|---|---|---|
| 2 layers, push ×1 (6 × 44) | 53° | yes, about 2° per 250 steps |
| 2 layers, ×4 | 73° | yes |
| 2 layers, ×8 | **116°** | yes, about 3° per 250 steps |
| 3 layers (neutral middle), ×4 | 75° | yes |
| 2 layers, longer (6 × 66), ×4 | 56° | yes |
| 2 layers, thinner and longer (4 × 66), ×4 | 54° | yes |
| 2 layers, thin and long (4 × 66), ×8, **12,000 steps** | **131°** | yes, about 1.4° per 250 steps |

All bends are towards the contracting (orange) face, as expected.

## What it looks like (`video-curling-by-layers.mp4`, `video-curling-by-layers-long.mp4`, `still-end.png`, `still-long-end.png`)
- **The strip doesn't curl evenly: its ends curl.** In every arm the middle of the strip stays nearly straight and the two ends roll up into **hooks**, curled towards the orange face. Stronger push, tighter hooks: at ×8 each end turns nearly 90° on its own (most of the 116° total). The blue layer swells into a looser lattice and wraps round the outside of each hook.
- **The long run buckles in the middle.** With the strongest push on a thin, long strip for 12,000 steps, the ends curl into hooks and the middle **buckles up into a peak**: the swollen blue layer is longer than the orange one and, with both ends held curled, the excess length pops up as a fold. A mustache shape: two curls and a central fold.
- The neutral middle layer changed little (75° against 73° without it).

## Against the expectations
- Bends towards the contracting face: **met**.
- More push, more bend: **met** (53°, 73°, 116°). Longer and thinner turn further: **not met** (54° to 56° against 73°): the extra length stays straight; only the ends curl.
- A full curl (360°): **not reached**, even at ×8 on a thin strip for 12,000 steps (131°), though still slowly turning. ×1 bent less than 90°: met (53°).

## What this says
1. **Layers that expand on one face and contract on the other do bend the tissue from inside**, the first strong curling from inside in this work (C431's rest-length change failed). The direction is set by which face swells.
2. **Curling starts at the free ends and creeps inwards slowly**: the ends are free to roll; the middle is held straight by the strip on both sides, so the stress there can only escape by buckling (the central fold in the long run). A tissue that is meant to curl evenly would need the curl to start everywhere at once (or be released from its ends): this is a mechanical reason why folds in tissues tend to start at edges or at chosen places.
3. **Push strength sets how tightly the ends curl**; a full spiral would need either much more time, more push, or the curling started along the strip (for example by making only a stretch of the strip swell).
