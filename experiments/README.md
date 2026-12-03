# Experiments

Scratch space: rough, contained, and with copies of code wherever that's easier. Nothing here is the main line (that's `src/`).

| Folder | Contents |
|---|---|
| `sketches/` | One folder per experiment (C02-C27): its runner, and usually a `viewer.html` page. |
| `findings/` | What each experiment found. |
| `models/` | The model code each experiment used, kept as it was. |
| `world/` | The pattern catalogue and the moving-things world. |
| `viewer/` | The shared page builder for the earlier experiments. |

To run one: `node experiments/sketches/<name>/run.js`. Retired experiments can move to `archive/`.

## How an experiment is laid out now (from C238 on)

Each experiment is a standalone folder `sketches/Cnnn-name/` with its own copy of the lab code. It holds
`hypothesis.md` (written before any code runs, saying where it sits from exploratory to objective search),
`run.js`, `out.txt`, `results.json`, `findings.md` (what was measured; anything done after the first run disclosed),
**`disclosures.md`** (crutches carried in, added and removed, and weak spots in the code), **`corollaries.md`** (what follows from the results, and what it might mean computationally as untested conjectures,
with predictions tied to backlog items; C281's is the model) and `README.md`. Revisits go in place as marked parts.
The full rules for picking up and running an experiment are in [the backlog's README](../docs/backlog/README.md).
