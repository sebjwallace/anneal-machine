# C246 · Sparsity on a sheet

An exploration, the owner's: sparsity as a cap on how many cells can be active, the first and most obvious kind of
sparsity, tied to competition. On C245's sheet: a local cap (k cells per 8 × 8 tile, sparse and distributed) and a
global cap (k across the sheet), at five levels each, against no cap, across radius, for memories in a patch and
scattered memories. (A first version of C246, with sparsity taken as cells per memory, was set aside by the owner and
removed.)

Standalone: `lab/` and `sheet.js` are this experiment's own copies.

- `hypothesis.md`: design, written before any code was run
- `findings.md`: the maps and what was seen (nothing changed after the run)
- `run.js` (`node run.js`, about two minutes), `out.txt`, `results.json`
