# C345 · Layered ranges with personal space: findings

Run: `TIERS=… Q=… F=… S=… RS=… TAG=… node run.js` (six arms in parallel per part, about 2 to 3 minutes; deterministic; states to `/tmp/c345-pos`), then `python3 render.py`. Design and Part 2's predictions
in hypothesis.md, each written before its run. Date: 2026-12-03. Backlog B-78. **Where it sits: exploratory.** Large pictures chosen after the sheets.

## In short

**Personal space works, and nothing jiggles.** With a strong, soft push inside 0.035 on every particle (the owner's fix), units are open, evenly spaced grids of particles rather than dense knots: close
neighbours 5 to 13 against 13 to 17 for the same world with the old weak core (`sheet.png`, bottom row against the rest; `large-t2-s2.png` against `large-control-s2.png`). Every run but one settled, all
with final speed at the settling line (2 % of peak): heavy friction, a linear push and a step small against its stiffness keep it still.

**But the layers above the unit did not build.** From two tiers up, every world made the same thing: an even spread of about 23 units of about 17 particles, whatever the long pull (0.05, 0.1, 0.2) or far
push. Out of 36 runs with three or four tiers, only two gathered: seed 1 at long pull 0.2 without a far push collapsed into one band of five striped bars (`large-q0.2-t3-s1.png`), and seed 2 at long pull
and far push 0.2 grouped partly. The far push never produced several bodies.

**Why (reading the pictures and the numbers together):** the units settle at about 0.21 apart, exactly where the medium push ends and the long pull begins: the spread is a stable balance of those two bands,
and the long pull, pulling equally from all sides, only holds it in place. More deeply, **there is no room for another level**. Five units across the world, and a body of units would need to be a few
units wide and then kept apart from other bodies by more than the far push's reach (0.45): the world is not big enough relative to the units for even two bodies. In C344 the units were smaller and closer
(0.13 apart), and still there was room for only one body.

## Numbers

Part 1 (long pull 0.05), seeds 1 · 2 · 3 · 4:

| arm | units (mean size) | close neighbours | empty share | bodies | settled |
|---|---|---|---|---|---|
| 1 tier | 6 · 13 · 11 · 14 (65 · 30 · 36 · 29) | 5.2 · 10.6 · 10.1 · 13.1 | 0 · 0 · 0.04 · 0 | 1 | 3 of 4 |
| 2 tiers | 20 · 24 · 24 · 23 (about 17 to 20) | 5.3 · 8.3 · 7.6 · 8.9 | 0 | 1 | 3 of 4 |
| 3 tiers | 20 · 22 · 23 · 23 | 6.9 · 10.0 · 8.4 · 9.8 | 0 · 0.04 · 0 · 0 | 1 | 4 of 4 |
| 4 tiers, far 0.03 | 23 · 22 · 23 · 23 | 7.9 · 10.1 · 8.9 · 10.2 | 0 | 1 | 4 of 4 |
| 4 tiers, far 0.06 | 21 · 22 · 23 · 23 | 7.8 · 10.5 · 9.2 · 10.6 | 0 | 1 | 4 of 4 |
| control (weak core) | 23 · 23 · 23 · 23 | 13.1 · 16.5 · 14.1 · 16.5 | 0 | 1 | 4 of 4 |

Part 2 (long pull 0.1 and 0.2): 22 of 24 runs the same even spread (21 to 23 units, empty share 0 to 0.04). The exceptions: long pull 0.2, 3 tiers, seed 1 (5 units of mean 80, empty 0.56, close 24) and long
pull 0.2, far 0.2, seed 2 (15 units, empty 0.08, 2 groups). All 24 settled. Full: `out-*.txt`.

## Against the predictions

Part 1:
- **Personal space: close neighbours at most 6; control above**: the first failed (5 to 13: the pulls compress particles to about 0.027, inside the personal-space radius, so the 0.045 reading catches part of the
  second shell); the control was higher in all four (13 to 17) as predicted.
- **2 tiers: empty share at most 0.1**: held.
- **3 tiers: one body with empty share at least 0.3**: failed (0 to 0.04).
- **4 tiers, far 0.03: 2 to 6 bodies**: failed.
- **Jiggle: settles in at least 3 of 4, final speed under 2 % of peak**: held in every personal-space arm (final speed is at the 2 % line by construction of the settling test; the one capped run was at 9.6 %).

Part 2:
- **Long pull 0.2, 3 tiers: one body in at least 3 of 4**: failed (1 of 4).
- **Long pull 0.2, far 0.1: 2 to 6 bodies in at least 2 of 4**: failed (0).
- **Far push equal to the pull undoes gathering**: held trivially (nothing gathered).
- **Close neighbours under 14 in every run**: failed in the gathered runs (21 and 24) and some others (up to 14.3).

## What it means

Two separate results. **Personal space** is a clean, cheap fix for stacking: open units, no jiggle, kept for what follows. **Layering** needs **room**: each level must be a few times larger than the one below,
and the world several times larger than the top level. Here the whole ladder (0.035 to 0.45) spans a factor of about 13, and the units alone use up most of it. The next step is to shrink the lower levels
(personal space, short pull and medium push at a third of their present ranges, so units are small and close), which leaves the world many units across; or to keep the ranges and make the world larger.
Either needs more particles, and so more time per run.
