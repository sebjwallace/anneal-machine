# C364 · Lateral inhibition: findings

Run: Part A three reaches in parallel (`PART=A L=…`, about 10 seconds each); Part B `PART=B ARM=coupled`, then `ARM=control` (67 and 36 seconds). Deterministic; states to `/tmp/c364-pos`; `python3 render.py`. Design in
hypothesis.md, written before the run code. Date: 2026-12-03. Backlogs B-81, B-89. **Where it sits: exploratory.** Large pictures chosen after the sheet.

## In short

**Lateral inhibition works in our world, as a new mechanism needing nothing else.** With one internal state per particle and the Notch–Delta rule (a particle's fate pushed down by its neighbours' fates), particles that
started equal became different with no signal from above.

- **Part A, fixed grid, reach 0.075 (first ring of neighbours)**: a **textbook salt-and-pepper pattern**: about 30 % of particles became A, every A surrounded by B, **no A touching another A** (0 % in every seed),
  A spaced **about three times more evenly than chance** (regularity ratio 2.86 to 3.38), and only 17 to 20 of 400 left undecided (`sheet.png`, top row).
- **Part A, reach 0.125 and 0.2**: **nothing happened**: every particle settled at the same middle level (0 % A, 0 undecided). Averaging over more neighbours smooths the inhibition until the uniform state is stable:
  the rule as set is steep enough only for a short reach. Longer reaches need a steeper rule (an untested correction, not tuned here).
- **Part B, states deciding relationships** (A–A push, A–B pull, B–B weak pull): the states stayed patterned while particles moved (regularity ratio 2.66 to 3.21 against 0.92 to 1.01 for random A in the same
  proportion), and the world organised round them: B formed a **branching network of patches** and A spaced themselves **evenly along the rims**, like spaced sensory cells along a tissue's edge (`large-B-coupled-s1.png`).
  In the control the A sit in clumps and pairs inside the patches (`large-B-control-s1.png`).

## Numbers

| run | A | regularity ratio (seeds 1 · 2 · 3 · 4) | mean A–A distance | other |
|---|---|---|---|---|
| A, reach 0.075 | 29 to 31 % | 3.00 · 2.86 · 3.10 · 3.38 | 0.075 to 0.078 | A with an A neighbour 0 % |
| A, reach 0.125 | 0 % | — | — | all undecided at the middle level |
| A, reach 0.2 | 0 % | — | — | the same |
| B, coupled | 19 to 21 % | 2.66 · 2.70 · 2.86 · 3.21 | 0.075 to 0.080 | 4 to 8 clusters |
| B, control | 19 to 21 % (matched) | 0.93 · 0.92 · 0.96 · 1.01 | 0.056 to 0.058 | 11 to 17 clusters |

Full: `out-*.txt`.

## Against the predictions

- **Part A: A between 10 % and 35 % at every reach**: held at 0.075; **failed** at 0.125 and 0.2 (0 %).
- **Regularity ratio at least 2 at 0.075 in every seed**: held (2.86 to 3.38). **A with an A neighbour under 10 %**: held (0 %).
- **Mean A–A distance grows with reach**: failed (no pattern at the longer reaches).
- **Part B: coupled more regular than control in 3 of 4**: held (4 of 4). **Rosettes by eye**: failed: A spaced along the rims of a branching network, not each at the centre of its own cluster.

## What it means

An internal state with a neighbour rule is a new mechanism: it makes regular spacing from nothing, locally, the way the field (C362, C363) makes broad regions from above. Combined with relationships, the pattern of
states shapes the arrangement of particles (A on rims, B in patches). The two together are how tissues get both layout and texture: a field for where, lateral inhibition for how finely spaced. Next: a steeper rule
for longer reaches (wider spacing); lateral inhibition inside the frozen body's regions (C362), each region's field setting whether inhibition runs there.
