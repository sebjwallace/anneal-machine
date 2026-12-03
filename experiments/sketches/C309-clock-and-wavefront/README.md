# C309 · Clock and wavefront

Backlog B-60, second of the development patterns family. Where it sits: exploratory. Each cell a phase clock; a front sweeps across and freezes each
cell's phase as it passes; identity is the half of the cycle frozen in. Six arms (exact or noisy clocks, together or random, coupled or not, ragged
or accelerating front), five seeds each, and a cut.

In short: exact shared clocks give perfect stripes; noise destroys them; coupling restores their size but not their straightness, giving fingerprint-like
labyrinthine stripes, the same in kind every seed and different in detail. A cut doesn't heal: this pattern lives in the past.

- `lab/` (the chemistry lab's sheet and random generator)
- `hypothesis.md`, `findings.md`, `disclosures.md`, `corollaries.md`
- `run.js` (about 4 seconds): `out.txt`, `results.json`, `arms.png`, `arms-coupled.png`, `coupled-seeds.png`, `cut.png`
