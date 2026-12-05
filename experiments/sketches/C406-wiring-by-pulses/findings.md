# C406 · Wiring by pulses: findings

C405's per-source waves on settled tissue 2 (fixed). Each cell's arrival delay for each source was measured from the waves; targets are named by the delays their cells hear; a growth tip steps to the touching neighbour whose delays best match the target's, stopping if none is closer. 7 module starts × 30 targets (the other 6 modules, 24 ring compartments). Readings in `out-all.txt`. Picture: `sheet.png` (7 sources, 3 sources, random walk; wires coloured by start module; × where a failed tip stopped). Videos (not committed): `video-7.mp4`, `video-3.mp4`.

## Readings

| Arm | Reached | Module targets | Ring targets | Stopped (dead end) | Path over shortest (median, successes) |
|---|---|---|---|---|---|
| 7 sources | **97%** (203 of 210) | 86% | 99% | 7 | **1.00** |
| 3 sources (modules 24, 25, 27) | 63% | 43% | 69% | 77 | 1.05 |
| random walk | 22% | 12% | 25% | (200-step limit: 163) | 11.9 |

The measured delays equal the number of touching steps from the source in every cell (within 1 step): a wave advances one cell per step, so a source's delay is its graph distance.

## Predictions
- **7 sources: at least 80% reached, path at most 1.3 times the shortest: yes** (97%; 1.00: tips take shortest paths).
- **3 sources below 60%: no**, just above (63%); much lower than 7, with many dead ends (77).
- **Random walk below 20%: no**, just above (22%), with paths 12 times longer.

## By eye
- 7 sources: wires run straight from each module to every target, bundling along shared routes through the core; the few failures are tips aimed at a neighbouring module that stop short at a spot where no neighbour matches better.
- 3 sources: many tips stop part way (×), mostly far from the three beating modules, where the three delays cannot tell places apart.
