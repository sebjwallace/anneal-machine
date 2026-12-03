# C370 · Switch by signal

C368 and C369 switched every cell to its texture at once, on the clock. Here a cell switches only when at least 5 of its 6 nearest are of its own region, and stays switched. Where it sits: objective.

In short: worse than the clock. A patchy switch leaves mismatched neighbours that tear the tissue (integrity lower in all four runs), thin layers hardly switch, and the core is no better protected. Cells of a region need to change program together, like the community effect in development: the signal should be one the region shares.

- `lab/`, `hypothesis.md`, `findings.md`, `corollaries.md`, `disclosures.md`
- `run.js <w3> <seed> [swap]`: `out/*.json`, `out-*.txt`; `render.py`: `sheet.png`, `large-*.png` (unswitched cells dimmed on the right)
