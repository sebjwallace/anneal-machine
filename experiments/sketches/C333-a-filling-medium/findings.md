# C333 · A filling medium: findings

Run: `SOLVENT=800 node run.js`, `SOLVENT=1200 node run.js` (about 2 and 3.5 minutes; deterministic; final states to `/tmp/c333-pos`), then `python3 render.py`. Design in hypothesis.md, written before the
run. Date: 2026-12-03. Backlog B-76. **Where it sits: exploratory.** Nothing changed after the run.

## In short

**No vesicles: the strips still didn't curl into rings, but a few closed polygons of membrane appeared.** With non-condensing solvent at 800 or 1,200 particles, the sticks again formed bilayers (tails
buried 100%, heads wet 100%) and joined into branching nets. Counted by eye: **no single bilayer closed into a ring**; closed **polygons made of several strips meeting at junctions**, enclosing a patch
of solvent like one cell of a foam, in 3 of 16 worlds (1,200 solvent, length 3, seed 1; 800 solvent, length 3, seed 2; 800 solvent, length 4, seed 4). The medium still didn't press evenly: heads pull
solvent so strongly (+0.5) that it gathers in dense fans at strip ends and junctions, leaving the rest of the space a thin gas. Only 1 of 16 runs settled within the cap; the nets keep slowly rearranging.

## Numbers

All 16: tails buried 1.00, heads wet 1.00. Alignment 0.64 to 0.94. Largest cluster (sticks and solvent together) 366 to 1,300 of 875 to 1,300 assemblies: mostly one connected network. Settled: 1 of 16
(1,200 solvent, length 4, seed 3, at step 2,930). Full: `out-sol800.txt`, `out-sol1200.txt`.

## Against the predictions

- **At least one closed vesicle in 2 of 4 seeds at 1,200 solvent**: **failed** (none; one closed polygon of strips at 1,200).
- **Fewer or none at 800**: none, as for 1,200 (two closed polygons at 800).
- **Tails buried above 90%**: held (100%).

## What the pictures show

`sheet-sol800.png`, `sheet-sol1200.png` (rows lengths 3 and 4; columns seeds; solvent grey); `large-sol1200-L3-s1.png`, `large-sol1200-L4-s1.png`, `large-sol800-L3-s1.png`. Bilayer strips (red edges, blue,
yellow centre) in a net, each strip end and junction wrapped in a dense fan of solvent; the space between, sparse solvent.

## What it means

The sticks are as membrane-like as they'll get without a different medium: the bilayers are always there, but the solvent is drawn to the heads instead of filling the space evenly. For a strip to
close, its open edges must cost more than bending, and here an open edge simply gathers a solvent cap. A medium that presses evenly (solvent that heads attract only weakly, or a pressure that holds
the solvent's density uniform) is the remaining ingredient; the closed polygons of strips suggest that foams (tissue-like compartments) may come before single vesicles.
