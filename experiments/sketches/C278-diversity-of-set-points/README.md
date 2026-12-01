# C278 · Diversity of set points

Backlog B-27, after C277. On C277's memory sheet with self-balancing, cells given their own set points (targets) or
response speeds from a spread, with rivalry off or on. Can parts that want different things keep the substrate in the
band without rivalry? Do diversity and rivalry add up?

Standalone: `lab/` (with C275's per-cell offset) and `sheet.js` are this experiment's own copies.

- `hypothesis.md`: design, spreads and labels, written before any code was run
- `findings.md`: results and what was seen (nothing changed after the runs)
- `run.js`: `RIVALRY=0 node run.js`, `RIVALRY=0.5 node run.js` (`out-rivalry-<β>.txt`, `results-rivalry-<β>.json`)
