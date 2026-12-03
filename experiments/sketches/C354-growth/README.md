# C354 · Growth

Backlog B-72, revisited (the owner): each particle freezes when its own motion settles and spawns the next generation beside it; frozen parents still act on children; ranges shrink by generation. Where it sits: objective.

In short: works, in seconds; generations overlap (8 of 9); the layered genome grows a world of nested units (founders evenly spread, rings of children, halos of grandchildren). But the fixed birth rule
dominates: most genomes grow founder-with-halo units. Next: put birth in the genome (where, how many, with what orientation).

- `lab/`, `hypothesis.md`, `findings.md`, `corollaries.md`, `disclosures.md`
- `run.js` (`GENOME`): `out-*.txt`, `results-*.json`; `render.py`: `sheet.png`, `strips.png` (snapshots over time), `large-*.png` (yellow founders, red children, blue grandchildren; hollow = still moving)
