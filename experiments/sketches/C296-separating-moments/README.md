# C296 · Separating moments without the wipe

Technical item T-02, standing on C294's local learning. Where it sits: in between. Without wiping the sheet between
episodes, can the substrate keep one moment from blurring into the next? Three candidates, side by side: learning only from
cells that have just come on (onset), what has been on letting go by itself (tiring), and a brief restraint on everything
while a new input arrives (signal; at strength 1, then 8 in a disclosed Part 2).

Standalone: `lab/` is this experiment's own copy (C294's). `run.js` is C294's no-wipe run with the three mechanisms.

- `hypothesis.md`: design, written before the code
- `findings.md`: results
- `disclosures.md`: crutches carried in, added and removed; what changed after the first run; weak spots
- `corollaries.md`: what follows and what it might mean (conjectures, untested), with predictions
- `run.js` (`ARM=none|onset|tire|signal WORLD=pairs|none`, `SIGNAL=8` for Part 2; about 3.5 minutes each): `out-*.txt`,
  `results-*.json`; `CHECK=1` writes `check-*.txt` (what is on as each pair arrives)
