# C224 · The balance checked: findings

Run: `node run.js` (15 seconds). Deterministic. Design and expectations in hypothesis.md, written before any code was
run. Date: 2026-11-30. Requested by the owner to check C223 before relying on it. Nothing was changed after the run.

**Accepted crutches:** as C223 (random wiring of the pool; "top 4" for the code in checks 1, 3 and 4; one forming step;
random strings). In check 2, the code's size isn't fixed; the push between pool cells (1), the threshold (0.5) and the
temperature (0.2) are set by hand.

## The worry

C223's strain rule ("lose one for each refused symbol") mirrors its support rule ("gain one for each shared symbol"), so
the symmetry the owner liked might have been put in rather than found.

## 1. How much a refused symbol counts (w)

Share of the 4 code cells two experiences sharing s places end up sharing ("<" below chance: separation; ">" above
chance: pulled together).

| w | s = 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| chance (wiring only) | 3% | 6% | 19% | 24% | 26% | 32% |
| 0 (plain) | 0% | 21% > | 62% > | 87% > | 100% > | 100% > |
| 0.25 | 0% | 3% | 32% > | 86% > | 100% > | 100% > |
| 0.5 | 0% | 0% < | 19% | 52% > | 98% > | 100% > |
| 1 (C223) | 0% | 0% < | 0% < | 23% | 92% > | 100% > |
| 1.5 | 0% | 0% < | 0% < | 1% < | 50% > | 100% > |
| 2 | 0% | 0% < | 0% < | 0% < | 26% | 100% > |
| 3 | 0% | 0% < | 0% < | 0% < | 4% < | 91% > |

**The balance is real; its position is a setting.** For every w above 0, the same shape appears: below some similarity
the experiences are separated beyond chance, above it they merge. As w rises, the boundary slides smoothly upwards: from
merging at about 2 shared places (w 0), to 3 (w 0.5), to 4 (w 1 and 1.5), to 5 (w 2 and 3). The symmetry at w = 1 isn't
what makes it work; it just puts the boundary at about four of six. **Any amount of strain separates; how much decides
where the line falls.**

## 2. Real dynamics instead of "top 4"

| | s = 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| w 0 | 2% | 19% | 44% | 76% | 86% | 88% |
| w 1 | 0% | 0% | 0% | 12% | 70% | 86% |

(Shared cells over all cells in either code; codes came out 3.2 to 3.6 cells.)

**The shape survives.** With cells coming on stochastically and pushing each other off, and codes of any size: without
strain, similar experiences are pulled together from one shared place; with strain, they stay apart up to three, then
merge.

## 3. A gap is not a contradiction

One experience stored; then a cue sharing s of its places, with the rest either blank or written differently. Share of
the stored code that comes on (w = 1):

| rest of the cue | s = 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| blank | 63% | **92%** | 100% | 100% | 100% |
| written differently | 0% | **0%** | 25% | 87% | 100% |

**Same evidence, opposite outcomes.** With two places shared and the rest blank, the stored assembly completes 92% of
the time. With the same two places and the rest contradicting it, never. Completion fills what is missing; strain refuses
what contradicts. This ties to C216: a gap and a misfit are different kinds of heat, and here they produce opposite
dynamics.

## 4. Does experience move the boundary?

A family of F experiences stored first, all sharing the same 3 places with the first of the pair, the other 3 varied.
Share of a new experience's code already used by the family (w = 1):

| family | s = 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| 0 | 0% | 0% | 0% | 31% | 89% | 100% |
| 3 | 0% | 1% | 0% | 15% | 74% | 95% |
| 8 | 0% | 0% | 3% | 20% | 74% | 95% |

**A family doesn't pull new experiences in; if anything, it pushes them away a little** (at four shared, 89% with no
family against 74% with one). Expected the opposite. Each family member's assembly carries its own symbols at the varied
places, so a new experience refuses something in every one of them. The substrate has no way to know that those places
vary within the family and don't matter. Experience of variety doesn't loosen the boundary; that would need something
like a kind (an assembly for "any symbol here"), which this substrate doesn't have.

## Against the expectations

1. The boundary slides with w; separation for any w above 0: **right** (for w from 0.5; at 0.25 only marginally, at
   s = 1).
2. The same shape under real dynamics: **right.**
3. Blanks complete, contradictions separate: **right**, and blanks complete from fewer places than expected (two).
4. A family pulls new experiences in: **wrong.** It pushes them slightly away.

## What it means

The symmetry the owner liked survives the check, in a better form than first stated: **completion and separation are one
balance between support (what fits) and strain (what's refused)**. Any strain at all separates, and the strength of
strain sets where the boundary falls. A gap doesn't count against an assembly; a contradiction does. The one thing the
balance doesn't do is learn that some differences don't matter: that needs kinds.

## Re-run with a corrected random generator (2026-11-30, after C227)

The random generator used here fell into a cycle of about 11 million draws (in JavaScript, seed × 1103515245 exceeds what a number holds exactly), so runs and settings partly reused the same sequences. It was replaced (mulberry32) and this experiment re-run; the original outputs are kept as `*-before-rng-fix.txt`, and the current `out*.txt` files are from the corrected run. The tables above are from the original run. Numbers shifted by a few points; every conclusion above stands. In check 4, the family's slight push away shows only at 4 shared places (85% with no family, 72 to 74% with one).
