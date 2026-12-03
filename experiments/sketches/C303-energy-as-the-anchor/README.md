# C303 · Energy as the anchor

Backlog B-54, the second of the emergent form thread. Where it sits: exploratory. C302's grown wiring (reach 8 and 16, no input) with an
energy budget in place of self-balancing's target: firing and links cost energy, energy refills at a supply rate, and stored energy sets how
excitable a cell is. A fair test (damage spreading) replaces C302's pokes.

In short: activity followed supply, nearly in proportion, with no target; wiring settled under the budget, its amount set by supply, sparse
and pure; at high supply it formed dense territories beside sparse regions. A nudge spread to a bounded, narrow footprint everywhere: not the
band (and the test is confounded by noise). Part 1 failed (every energy arm dark: the excitability scale was short of ignition); Part 2
corrected it, disclosed.

Standalone: `lab/` is this experiment's own copy (C302's).

- `hypothesis.md` (Part 1) and `hypothesis-part2.md` (written after Part 1, before Part 2)
- `findings.md`, `disclosures.md`, `corollaries.md`
- `run.js` (`ARM=target-r8|e-low-r8|e-mid-r8|e-high-r8|e-mid-r16`, Part 2 with `EXCITE=15`; about 2.5 minutes each): `out-*.txt`,
  `results-*.json`, `wiring-*.svg` (Part 2's carry `-x15`)
- `wiring-all.png`: the fixed-target wiring and the four energy wirings of Part 2
