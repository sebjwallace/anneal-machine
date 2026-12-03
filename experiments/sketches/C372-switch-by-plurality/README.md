# C372 · Switch by plurality

C371's community switch needed a threshold tuned after the fact. Here a cell commits when its own region's shared signal exceeds the strongest other region's around it: no threshold. Where it sits: objective.

In short: it works. 97 to 100% of cells switch, thin layers included, and integrity is within 0.03 of the clock. Thick regions commit at once; thin layers take tens to hundreds of steps, carried by the community boost. The last hand-set timing is the end of growth, when signals start.

- `lab/`, `hypothesis.md`, `findings.md`, `corollaries.md`, `disclosures.md`
- `run.js <w3> <seed> [swap]`: `out/*.json`, `out-*.txt`; `render.py`: `sheet.png`, `large-*.png`
