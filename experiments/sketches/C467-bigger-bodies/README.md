# C467 · Bigger bodies

C466's rule (pulses change type through a slow tally) run on a disc of 700 cells and a strip 12 cells wide. The question: are there more rings, or only one?

**Result:**
- **One layer only.** A wide strip makes a frame of type 1 round its whole outline, in every seed.
- **Disc, with blocking plus stickiness:** a single ring in every seed. There are never concentric rings, because waves only come from the rim; no pacemaker ever starts inside.
- **Disc, with blocking alone:** the result splits by seed. Some seeds give a ring. In others the centre fills back in and the whole disc ends green, probably through gaps in the ring.

Stickiness, which ran away on its own in C466, makes the ring reliable here.

**Files:**
- Notes: `hypothesis.md`, `findings.md`, `corollaries.md`, `disclosures.md`.
- `sim.js`: run with `node sim.js <gene> <disc|strip> <seed>`. The environment switch `PACELOG=on` logs where cells fire on their own.
- `genes/` and `pilot/`.
- `profile.py`, which writes `out-profile.txt`.
- `video.py`, `logs/`, `out-all.txt`, `out-seeds.txt`, and the stills.
