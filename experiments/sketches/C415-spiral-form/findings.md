# C415 · Spirals in form: findings

A growing tip seen from above: organs made one at a time on the rim (radius 1) where inhibition from existing organs is lowest, then carried outward by growth (×1.005 per step). Inhibition felt as a field or carried by pulses. 400 organs; seeds 1 and 2. Part 1 in `part1/`; Part 2 in `out-all.txt`. Picture: `sheet.png` (field at reach 0.5, 0.25, 0.12; pulses at 0.25; organs at log distance, coloured by order modulo 13). Video (not committed): `video-field-L0.25-s1.mp4`.

## Part 1
- Field arm, growth 0.002, 0.005, 0.02: the same repeating four-angle cycle every time (median 167° to 169°). Growth rate was the wrong knob: an organ forms once the last has drifted far enough, so the drift per organ is set by the inhibition's reach, not by the growth rate (design error).
- Pulses arm: organs piled up at one spot (about 2°): a bug (a new organ's first beat came 20 steps late).

## Part 2 readings (growth 0.005)

| Arm · reach λ | Median divergence, last 200 (s1, s2) | By eye |
|---|---|---|
| field · 0.5 | 169.2°, 167.5° | few organs on the rim at once; a repeating four-angle cycle, no clear spirals |
| field · **0.25** | **137.7°, 137.0°** (the golden angle is 137.5°) | **interlocking spiral families**, like a sunflower head or a pine cone |
| field · 0.12 | 103.4°, 117.8° (irregular) | a dense head with visible spirals, the angle switching between values |
| pulses · 0.25 | 3.0°, 3.1° | organs in **bunches**: arcs of several organs made almost on top of each other |
| pulses · 0.12 | 2.9°, 2.9° | the same bunching |

## Predictions
- **field, reach 0.12: within 3° of 137.5°: no** (103°, 118°, irregular). **At reach 0.25: yes** (137.7°, 137.0°), with clear spirals. Reach 0.5 as Part 1: yes.
- **pulses, reach 0.12: within 5°: no**: organs come in bunches.

## Why pulses bunch
A new organ's inhibition arrives only as its pulses do, and the rim reads inhibition averaged over a beat (20 steps); for those steps the spot next to the newest organ still looks free, so several organs form there before its inhibition registers. Phyllotaxis needs the newest organ's inhibition felt at once (or the tip to wait: a minimum time between organs, which plants have).
