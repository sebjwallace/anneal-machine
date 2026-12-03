# C324 · Orientation: findings

Run: `node run.js` (Part 1) and `PART=2 node run.js` (Part 2), about 2 minutes each; then `python3 render.py` and `PART=2 python3 render.py`. Design in hypothesis.md, written before
the run code; Part 2 added after Part 1 was looked at, before it ran (disclosed). Date: 2026-12-03. Backlog B-73. **Where it sits: exploratory.** Stopped after Part 2 to check
in with the owner rather than keep patching (his instruction: this thread should settle fast and not become clunky).

## In short

(Parts 1 and 2; Part 3 below.) **Orientation does open a new class of shapes, but only with narrow sites, and nothing settled.** With wide sites (Part 1), every particle simply turned its most attractive
side towards its neighbours and everything stuck into spiky, mixed balls, less structured than the plain particles. With narrow sites and forces drawn from one energy (Part 2),
two sites per particle gave **rods, chains and, in one seed, branching filaments**, shapes the plain particles never made; three and four sites gave small open, irregular
networks. But no run settled within the 2,000-step cap, not even the plain control, and the oriented runs were still moving at 12% to 57% of their peak speed. The likely cause
in Part 2 is numerical, not physical: narrow sites make the pull change very steeply as a particle turns, and the simple time-stepping used here can add energy rather than
remove it. The cap itself was also too short for the plain control.

## Part 3 · the fix (turning overdamped and capped; an energy reading)

At the owner's go-ahead, turning was made overdamped (no angular momentum, at most 0.05 radians a step) and the total energy was read every step. It **made little difference**: still
0 of 16 settled (oriented runs at 14% to 62% of peak speed). The energy reading then located the fault. In the control, energy never rose; in the oriented runs it rose by up to 20% over
100 steps, which forces derived from one energy can't do. A numerical check showed the turning exact and the forces off by the coarseness of the energy lookup table; that was fixed
(fine, interpolated table; forces then match the energy to six decimal places) and Part 3 re-run, with the same result: rises of 2% to 20%. **The remaining cause**: particles pack
about 0.01 apart, deep inside the push zone (the push there is weak, at most the size of one pull), and the sideways force grows as the inverse of distance, so at that spacing one time-step
can move a particle further than the gap it sits in: the explicit update adds energy. The fix is a design choice: a stiffer push at short range (particles keep their distance; also
closer to real patchy particles), or a much smaller time-step (about 4× the cost). Stopped here for the owner's choice. Results: `out-part3.txt` (the run with the fixed table).

## Numbers

| arm | Part 1: late speed / peak | Part 1: neighbours within 0.08 | Part 2: late speed / peak | Part 2: bonded neighbours (adaptive) | Part 2: chain-like share |
|---|---|---|---|---|---|
| same all round (control) | 0.03–0.09 | 6.8–23 | 0.03–0.09 | 2.6–4.0 | 0.16–0.31 |
| 2 sites | 0.16–0.29 | 10–26 | 0.33–0.57 | 2.9–3.2 | 0.25–0.29 |
| 3 sites | 0.07–0.53 | 9–26 | 0.12–0.32 | 2.4–3.2 | 0.25–0.44 |
| 4 sites | 0.14–0.41 | 9–34 | 0.28–0.55 | 2.3–2.8 | 0.30–0.43 |

Ranges over 4 seeds. Every run hit the 2,000-step cap in both parts. Part 2's adaptive bond distance (1.5 × median nearest neighbour) was 0.009 to 0.033: particles pack far closer than the
force's preferred spacing, inside the push zone, in clumps. Full: `out.txt`, `out-part2.txt`.

## Against the predictions

- **No runaway**: held in the sense intended (no particle escaped; pairs are balanced), but nothing came to rest either.
- **Settles in at least 12 of 16 (Part 1 and Part 2)**: **failed: 0 of 16** in both.
- **Coordination n 2 < n 3 < n 4 < isotropic**: Part 1 meaningless (fixed distance far above the packing); Part 2: the oriented arms are all below the control (2.3–3.2 against 2.6–4.0) but
  not ordered by number of sites (n 3 and n 4 lowest).
- **n 2 chain-like above 40%**: **failed** (25% to 29%) by the reading, though the pictures show rods and chains: the reading counts particles with exactly two bonded neighbours, and rods
  are a few particles thick.
- **Chains, rings, open networks rather than balls (Part 2)**: chains and filaments at 2 sites, open networks at 3 and 4: held by eye; no clean rings or lattices.

## What the pictures show

`sheet.png` (Part 1), `sheet-part2.png` (Part 2): every run, particles with their sites drawn as spokes. `large-n2-s1-part2.png`, `large-n3-s1-part2.png`, `large-n4-s1-part2.png`.
Part 1: dense spiky balls of all kinds, in every oriented arm. Part 2: at 2 sites, rods aligned along their sites, chains, a branching filament network (seed 4); at 3 and 4 sites, small
irregular open clusters; the control unchanged (C319-like cells, layered rods).

## What it means

Orientation's promise is real: it adds shapes isotropic pulls can't make (rods and filaments with two sites). Getting it right needs the two ingredients patchy-particle physics
uses (narrow sites holding about one partner each; forces from one energy), and then a careful integrator so the steep angular forces don't add energy. Part 2 put in the first two;
the third is the missing piece. Until the runs settle, the readings describe a moving snapshot, not a settled structure.
