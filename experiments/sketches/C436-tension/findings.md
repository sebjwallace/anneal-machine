# C436 · Tension: findings

Date: 2026-12-04. Hypothesis in `hypothesis.md`. The particle world plus fibers formed at once in a packed, randomly mixed start (density and stiffness by kind pair, never breaking); no outside load. 400 cells (399 for three classes), 3,000 steps, seeds 1 and 2; seconds per run.

## Readings (seed 1; seed 2 alike, in `out-all.txt`)

| arm | fibers | spread by class (mean distance from own centre) | mixing (share of neighbours of another class) | movement per 100 steps at the end | pieces |
|---|---|---|---|---|---|
| contract (pull together, fibers 50%) | 557 | 0.22 | (one class) | 0 | 1 |
| expand (push apart, fibers 100%) | 1,125 | 0.34 | (one class) | 0 | 1 |
| coupled (orange pulls, blue pushes, 25% across) | 625 | orange 0.31, blue 0.32 | 0.36 | 0.0006 | 1 |
| coupled, soft blue | 634 | 0.32, 0.34 | 0.42 | 0.0008 | 2 (s1), 1 (s2) |
| chain, no fibers | 0 | 0.24, 0.25, 0.24 | 0.50 | 0.001 to 0.002 | 1 |
| chain, fibers 50% | 647 | 0.25, 0.26, 0.24 | 0.64 | 0.0001 | 1 |

## What it looks like (`video-tension-s1.mp4`, `still-early.png`, `still-end.png`)
- **expand**: the cells push apart until every fiber is taut, and the body becomes a **perfectly even, stretched lattice**, about 1.5 times as wide as the contracting body, then stops dead. Tension and repulsion balance into a crystal.
- **contract**: a compact, still disc.
- **coupled**: the two dynamics pull against each other. Blue swells into a **stretched net**; orange gathers into **islands** held in the net's holes, tied to it by the sparse cross fibers. The result looks like clusters embedded in a web (islands in a mesh). It is still creeping slowly at the end.
- **coupled, soft blue**: the same pattern, the blue net looser and stringier, the orange islands a little more scattered; in seed 1 a small piece came off.
- **chain, no fibers**: the three classes sort into **bands**: winding stripes of orange and green, each lined with blue between them (blue likes both, orange and green push apart). Still drifting slowly.
- **chain, fibers 50%**: fibers made in the mixed start freeze the mix: no bands, the body stays a speckled disc and goes still (mixing 0.64, higher than the unfibered chain's 0.50).

## Against the expectations
- expand swells into a taut net and stops: **met**, more regular than expected (a lattice).
- coupled: orange clumps held in a stretched blue net: **met**; softer blue spreads further: **met, mildly**.
- chain: three layers with blue between: **met as bands** rather than concentric layers; with fibers, the layering held back by the starting mix: **met** (completely frozen).

## What this says
1. **Push apart plus fibers is a tension**: a class that repels itself but is fibered together becomes a stretched, regular lattice: an inflated tissue, the opposite of the gathering class.
2. **Coupling the two gives structure from tension**: islands of a gathering class held in the web of a stretching class. Neither class makes that alone.
3. **Fibers made in a mixed start lock the mix** (chain with fibers), the C432 and C435 lesson again: arrangements that need cells to swap places must happen before the fibers.
