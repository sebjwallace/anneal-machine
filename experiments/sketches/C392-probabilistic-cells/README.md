# C392 · Probabilistic cells

C391: deterministic cells on dense wiring sit on a knife edge. Here each cell fires by chance, more often the more input it gets (as neurons do). Brake and wide inhibition as before; three repeats per setting. Where it sits: exploratory.

In short: it works. The brake is now a dial (share fired falls from about 30% to 5% step by step), and even with no brake a pulse spreads, reaches most far units along the fibres and ends by itself: contained in 5 of 6 runs. Wide inhibition at the strengths carried over was far too strong for dense wiring. Videos: a contained pulse reaching all six far units, and a mild brake.

- `lab/`, `connectome/` (C391's), `hypothesis.md`, `findings.md`, `corollaries.md`, `disclosures.md`
- `sim.js <tissue> <none|brake|wide> <param> <repeat>` (G env for inhibition): `out/`, `out-all.txt`; `video.py <name> <steps> <run json>`: `video-*.mp4` (not committed)
