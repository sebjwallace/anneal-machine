# C281 · Modules inside modules

Backlog B-35, the first of the items drawn from brain structure. Where it sits: exploratory. A sheet with no memories,
each cell listening to 23 others through one gate, wired three ways with the same lengths of links: modules inside
modules, one level of modules, or flat. Avalanches mapped along temperature (C262 Part 2's protocol): does nesting widen
the band where a poke can set off activity of every size? Part 1: one pooled gate per cell. Part 2: near and far inputs on
gates of their own. Part 3: links between modules bundled (from one source module, on one gate) or scattered.

Standalone: `lab/` is this experiment's own copy (`gated.js` and `random.js` from C277; `wiring.js` new: the wiring
described on its own, the pattern for B-30 to B-36).

- `hypothesis.md`: design, written before any code was run
- `findings.md`: results; one check added after the first run, disclosed
- `disclosures.md`: crutches carried in, added and removed; weak spots in the code
- `corollaries.md`: what follows from the results (corollaries) and what it might mean computationally (conjectures,
  untested), with predictions for the backlog
- `lab/test-gated.js`, `lab/test-wiring.js`: run first
- `run.js` (`ARM=N|O|F node run.js`, about 5 minutes each), `out-N.txt`, `out-O.txt`, `out-F.txt`, `results-*.json`
- `band.js` (`node band.js`): the band as defined beforehand, `out-band.txt`
- `check.js` (`node check.js`, about a minute; added after the first run): `out-check.txt`
- Part 2 (near and far gates): `hypothesis-part2.md`, `run-part2.js` (`ARM=N|O|F`), `out-part2-*.txt`,
  `results-part2-*.json`, `PART=2 node band.js` → `out-part2-band.txt`
- Part 3 (bundled or scattered links): `hypothesis-part3.md`, `run-part3.js` (`ARM=N|O|F`, about 15 minutes each),
  `out-part3-*.txt`, `results-part3-*.json`, `PART=3 node band.js` → `out-part3-band.txt`; `check-part3.js` (added after
  the run) → `out-check-part3.txt`
