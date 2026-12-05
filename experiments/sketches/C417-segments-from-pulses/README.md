# C417 · Segments from pulses

The owner's idea: instead of the genome fixing cell types and relationships up front, let pulses build them: cells that fire in the same half of a wave's cycle become one group, the other half another, with a push between groups (the engine's blend section). Does the tissue segment? Where it sits: exploratory, on the main line.

In short: pulses do make groups: patches under a pacemaker, winding stripes about 5 cells wide under a spiral wave. But they never separate, because a state read from wave timing belongs to the place, not the cell: moving cells change group. Random fixed states, carried by the cells, sort completely and split. Next: read the timing, then commit (freeze) the state.

- `hypothesis.md` (Part 2 added before it ran), `findings.md`, `corollaries.md`, `disclosures.md`, `genes/`, `part1/`, `logs/`, `lab/`
- `sim.js <target|spiral|random> <seed>` (WORLD env): `out/`, `out-all.txt`; `render.py`: `sheet.png`; `video.py`: `video-*.mp4` (not committed)
