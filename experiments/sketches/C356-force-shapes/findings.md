# C356 · Force shapes on a ladder of ranges: findings

Run: three shapes in parallel, `SHAPE=… node run.js` (47 to 106 seconds; deterministic; states to `/tmp/c356-pos`), then `python3 render.py`. Design in hypothesis.md, written before the run code.
Date: 2026-12-03. Backlogs B-78, B-89. **Where it sits: exploratory.** Large pictures chosen after the sheet.

## In short

**The shape of the force decides pattern or body.** The same random tables and starts, with kinds reaching from 0.3 down to 0.04, gave with our **hard-edged triangle** a **pattern**: 5 to 17 small bodies per world,
spots with a core of one kind and a ring of another, spread across the world (`sheet.png`, top row). With either **smooth falloff** (exponential, or inverse square, depth matched) every world gathered into **one or
two bodies** (empty share 0.44 to 0.88), and inside each body the kinds **sorted into layers**, each kind almost entirely in one region (one clump of about 100 per kind): a core of one kind, rings of others round it,
and in some a **cap** of one kind on one side, breaking the round symmetry (`large-exponential-s4.png`: blue core, green and red rings, yellow cap; `large-exponential-s2.png`: blue core in yellow, green and red
rings). Smooth worlds did not settle within 3,000 steps (slow drift of whole bodies).

This is the nearest the tangent has come to a body plan: one body, layered from centre to edge, with a side that differs, from a random table. The reason is in the shape: a smooth force never ends, so every
particle feels every other, and the world gathers; a hard edge leaves each region on its own, so the world tiles.

## Numbers (seeds 1 · 2 · 3 · 4)

| shape | bodies | empty share | own-kind share | clumps per kind (reach 0.3 → 0.04) | settled |
|---|---|---|---|---|---|
| triangle | 17 · 8 · 9 · 5 | 0 · 0.04 · 0 · 0.12 | 0.65 · 0.46 · 0.65 · 0.35 | 4 to 12 small clumps each | 3 of 4 |
| exponential | 3 · 1 · 2 · 1 | 0.60 · 0.76 · 0.68 · 0.88 | 0.65 · 0.44 · 0.66 · 0.49 | mostly 1 × 100 per kind | 0 of 4 |
| inverse square | 2 · 1 · 1 · 1 | 0.44 · 0.84 · 0.68 · 0.84 | 0.65 · 0.45 · 0.56 · 0.38 | mostly 1 × 100 per kind | 0 of 4 |

Full: `out-*.txt`.

## Against the predictions

- **Triangle has more bodies than each smooth shape in 3 of 4 seeds**: held (4 of 4).
- **A smooth shape makes a single body (empty at least 0.4) in 2 of 4; the triangle in at most 1**: held (exponential 2, inverse square 3; triangle 0).
- **Own-kind share within 0.1 across shapes in 3 of 4 seeds**: failed (2 of 4; seed 3 differs by 0.10, seed 4 by 0.14).

## What it means

Two things follow. First, a body (as opposed to a pattern) needs forces that reach everywhere, at least weakly: the smooth tail gathers the world, and the kinds' different reaches then set the layers inside.
Second, the layering came from a random table, not a designed one: different tables give different arrangements (which kind is the core, which the cap). B-88's test now applies directly: does the same genome give
the same arrangement from different starts? If so, the table is a body plan.

Caveats: the smooth bodies are tightly packed (the cores look solid; close neighbours not measured), and they never settled within the cap.
