# C463 · Charge that fires

Each cell holds a charge, like a voltage: it rises on its own, drains away through every cell it touches, and fires at a threshold, kicking its neighbours. Nobody is a placed pacemaker. Then firing acts on the body (nothing, pull, push) to close the loop structure → pulses → structure. Backlog B-127, idea 1.

**Result**: the shape makes its own pacemakers: the few rim cells with only 3 neighbours, and the fastest silence the rest; waves sweep the body every 200 steps. With firing that pulls strongly, pacemaking keeps moving to wherever the rim is thinnest and the body churns endlessly; a strip splits into four balls, each with its own rhythm. With firing that pushes, the loop runs away and the body falls apart into single cells. Neither settles into a held shape.

Files: `hypothesis.md`, `findings.md`, `corollaries.md`, `disclosures.md`; `sim.js` (node sim.js <disc|strip> <none|pull|push> <seed>; EFFECT_FORCE=0.2 for Part 2), `genes/`, `video.py`, `logs/` (Part 2 pull and push; none), `part1/`, `out-all.txt`, stills.
