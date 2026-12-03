# C371 · A community switch

C370: switching cell by cell tore the tissue. Here each region makes a signal shared only within itself, boosted by cells that have already switched (the community effect); a cell switches when the signal passes a threshold. No switch time is set. Where it sits: objective.

In short: regions switch together, each within a few to about a hundred steps. At threshold 0.8 (Part 1) only the thick core and cap switch and the half-switched body tears. At 0.6 (Part 2, disclosed) the swapped body switches completely and matches the clock's integrity; with a spot-island core, the neighbouring green layer is too broken to switch. A region switches only if it is a real community: thick enough, not interleaved.

- `lab/`, `hypothesis.md`, `findings.md`, `corollaries.md`, `disclosures.md`
- `run.js <w3> <seed> [swap]` (env `THETA`, default 0.8); `render.py`; `part1/` and `part2/`: `out/*.json`, `out-*.txt`, `sheet.png`, `large-*.png`
