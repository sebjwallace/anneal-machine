# C377 · Picking partners

C376's free wiring went wherever geometry led. Here units come in types; each type gives off its own signal, and tips climb only the signal of the type they seek (a tip still connects to whatever unit it touches first). Two schemes: pairs (A seeks B, B seeks A) and a three-type cycle (A → B → C → A). Where it sits: objective.

In short: the wiring becomes specific and programmable. 87 to 97% of connections reach the sought type in pairs and 72 to 98% in the cycle (chance 35 to 50%); tips pass wrong neighbours to reach the right ones. The cycle's circuit is directed, with almost no two-way links. Most errors are bumps on the way out.

- `lab/`, `hypothesis.md`, `findings.md`, `corollaries.md`, `disclosures.md`
- `run.js <tissue> <reach> <pairs|cycle>`: `out/`, `out-all.txt`; `render.py`: `sheet-pairs.png`, `sheet-cycle.png`
