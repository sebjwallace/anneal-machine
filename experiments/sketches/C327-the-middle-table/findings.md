# C327 · The middle table: findings

Run: `CUT=0 node run.js`, `CUT=1 node run.js` (about 30 seconds in all; deterministic; frames to `/tmp/c327-frames`), then `python3 render.py`. Design in hypothesis.md, written before the
run. Date: 2026-12-03. Backlog B-75. **Where it sits: exploratory.** Nothing changed after the run; the picture sheets were chosen after it (disclosed).

## In short

**There's no middle bias where self-limiting bodies appear reliably: the table decides, not the bias.** Across bias 0.1, 0.15 and 0.2, self-limiting bodies appeared in 1, 2 and 2 of 6
seeds. But each seed is one table (the same random draw at every bias, shifted), and the outcome follows the table: seed 1 always spread into an unlimited field, seeds 2 and 5 stayed tiny
or collapsed, seed 6 grew a lanky, irregular body of 60 to 100 particles at every bias. Bias tuned the size of what a table makes more than what it makes. In the owner's earlier words, the
table is the genotype: it carries the body plan. After a cut, the self-limited bodies regrew to 0.50 to 1.29 of their size, 2 of 5 within the 0.8 to 1.25 band: regrowth is unreliable and,
as in C326, not to the old shape.

## Outcomes (uncut; seeds 1 to 6)

| bias | seed 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| 0.1 | unlimited (800) | collapse (45) | unlimited (250) | unlimited (1,206) | collapse (31) | **self-limiting (104)** |
| 0.15 | unlimited (643) | **self-limiting (59)** | unlimited (337) | unlimited (150) | collapse (33) | **self-limiting (60)** |
| 0.2 | unlimited (383, 10.4%) | **self-limiting (61)** | unlimited (139, 10.3%) | collapse (16) | collapse (17) | **self-limiting (100)** |

Self-limiting: last-500-step growth under 10% and at least 50 particles; collapse: under 50; unlimited: growth 10% or more (two cases just over the line). Deaths were 10% to 2,300% of
births (collapses die faster than they spawn). Cut: self-limited bodies 104 → 85 (0.89 at bias 0.1, seed 6, but it was still growing at 11.8%), 59 → 29 (0.50), 60 → 38 (0.63), 61 → 62 (1.29),
100 → 51 (0.52). Full: `out-uncut.txt`, `out-cut.txt`.

## Against the predictions

- **Self-limiting in at least 3 of 6 at bias 0.15**: **failed** (2 of 6).
- **Collapses rarer than C326's bias 0.3, unlimited rarer than its bias 0**: held loosely (collapse 1 to 2 of 6 per bias, unlimited 2 to 4 of 6).
- **Outcomes shift with bias (more unlimited at 0.1, more collapse at 0.2)**: held weakly: unlimited 3, 3, 2; collapse 2, 1, 2 (with the borderline cases); mostly the table's own character
  holds across biases.
- **Regrowth to 0.8 to 1.25 in at least half the self-limited cases**: **failed** (2 of 5).

## What the pictures show

`finals.png` (every uncut run at step 4,000: rows bias, columns seed); `strips-seed6.png` (seed 6 at bias 0.1 and 0.2, cut and uncut, over time; chosen after the run, disclosed). Each column
keeps its character down the rows: a wide spaced field (seed 1), a few small clumps (2, 5), a spreading mid-sized colony (3), a large dense field that shrinks to one clump as bias rises (4),
an elongated, irregular body (6).

## What it means

The search for a setting that makes bodies self-limit was aimed at the wrong knob. The thing that decides whether a body grows, stops or burns out is the particular table, the genotype; the
bias only shifts it a little. That turns the question round, towards the owner's earlier thought that the table is like a genotype, and his hunch about geometry in the search: rather than a
setting, look for the tables that make bodies (and what they have in common), or let tables vary and be selected by the rule itself.
