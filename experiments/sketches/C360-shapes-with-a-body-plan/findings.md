# C360 · Shapes with a body plan: findings

Run: Part 1, four processes (`ARM=… TABLE=… node run.js`, 30 to 100 seconds); Part 2, eight processes (`LAMBDA=… ARM=… TABLE=…`, about 5 minutes). Deterministic; states to `/tmp/c360-pos`; `python3 render.py [prefix] [window]`.
Design and Part 2's predictions in hypothesis.md, each written before its run. Date: 2026-12-03. Backlogs B-76, B-88. **Where it sits: objective.**

## In short

**No body plan from shapes yet: two trade-offs met.** In **Part 1** (C357's smooth forces at full strength) the shape bodies layered exactly as C357's particles did, perfectly repeatably (Spearman 1.00 for kinds
and shape types, both arms, both tables), but the summed pulls of 480 particles **crushed the shapes into each other** (overlap 0.97 to 1.00): a tangle in which shape no longer matters (`part1/sheet.png`). In
**Part 2** (smooth forces scaled to a tenth and to three hundredths) the shapes **kept their form** (overlap 0.00 to 0.05) and gathered into one connected mass, but it **did not sort**: kinds and shapes mixed
evenly through a wide slab that wraps round the world (`sheet-l0.1.png`), and nothing repeated between starts (Spearman −0.8 to 1.00, mostly near 0). No Part 2 run settled within 3,000 steps.

So: a pull strong enough to sort the kinds into layers crushes the shapes; a pull weak enough to keep them leaves them unsorted, at least within the cap. And 154 shapes cover so much of the world that their mass
can only form a band, not a round body (C345's lesson about room).

## Numbers

| part · λ | overlap | main body | kind radii (spread) | repeatability (kinds · shapes, tables 2 and 4) | settled |
|---|---|---|---|---|---|
| Part 1 · 1 | 0.97 to 1.00 | 97 to 100 % | layered (0.04 to 0.15) | onekind 1.00 · 1.00 both; mixed 1.00 · 1.00 both | 6 of 8 |
| Part 2 · 0.1 | 0.01 to 0.05 | 100 % | unsorted (0.27 to 0.35) | onekind 0.00 · 0.00, −0.40 · −0.40; mixed 0.20 · 1.00, −0.60 · −0.80 | 0 of 8 |
| Part 2 · 0.03 | 0.00 to 0.01 | 99 to 100 % | unsorted (0.32 to 0.39) | onekind −0.20 · −0.20, −0.40 · −0.40; mixed −0.20 · 0.80, 0.40 · −0.20 | 0 of 8 |

Full: `out-*.txt`, `part1/`.

## Against the predictions

Part 1: main body at least 60 %: held (8 of 8); repeatability at least 0.8: held (all); overlap at most 0.1: **failed** (0.97 to 1.00).
Part 2: overlap at most 0.3 (λ 0.1) and 0.1 (λ 0.03): held; main body at least 60 % in 12 of 16: held (16 of 16, but a slab, not a body); repeatability at least 0.8 in 6 of 8 pairs: **failed** (1 of 8 for kinds).

## What it means

Shapes add stiffness and size; the smooth body-plan forces were set for points. Two things are needed together: **fewer shapes** (so a body fits in the world with room round it) and a pull **between** the two
tested (strong enough to sort within the cap, weak enough for the cores to hold), or cores that stiffen with the pull (forces normalised by the number of neighbours). The repeatable layering in Part 1 shows the
plan survives being carried by shapes; it is the scale that is wrong.
