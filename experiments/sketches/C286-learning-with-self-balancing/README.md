# C286 · Learning with self-balancing

After C285; gap G-01, frontiers F-01 and F-03. Where it sits: in between. C285's learning (routes grow between modules lit
together and wither when their receiver doesn't follow their sender), with each cell also steering its own sensitivity
towards a target level of activity (C275's self-balancing), over 2,400 episodes at two growth rates, with the no-pairs
control: does self-balancing keep the substrate quiet enough to go on learning?

Standalone: `lab/` is this experiment's own copy (C285's).

- `hypothesis.md`: design, written before the run code
- `findings.md`: results (nothing changed after the run)
- `disclosures.md`: crutches carried in, added and removed; weak spots in the code
- `corollaries.md`: what follows (corollaries) and what it might mean (conjectures, untested), with predictions
- `lab/test-gated.js`, `lab/test-wiring.js`: run first
- `run.js` (`RUNS=a` or `RUNS=b`, about 32 and 36 minutes, five runs each), `out-a.txt`, `out-b.txt`, `results-*.json`
