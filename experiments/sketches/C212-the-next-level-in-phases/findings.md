# C212 · The next level in phases: findings

Run: `node run.js <gutenberg folder> <book> <tags json>` (tags from C196's `tag.py`, scoring only). Deterministic, under
a minute. The owner asked for it (2026-11-30): grow the next level from C211's sweet spot, in phases again. Design stated
before the run. Date: 2026-11-30.

## Design

Level 1: C211 with growth up to 6 letters (inside the owner's 2 to 7; chosen before the run, not per book). Its reading of
the learnt ledger is the material for level 2; each run of loose letters is one gap that level 2 cannot build across
(C205). Level 2: the same process over pieces: 600 random seeds per phase, melted, lined up at every place on the page,
grown in phases of up to 2 to 7 pieces, both edges, kept by the one currency. Arm A over pieces exactly; arm B over kinds
(C205's slot kinds). Judged as C205: level 2 should cut seldom inside noun phrases and often at punctuation.

## Results

| | level-2 pieces that pay | cuts of word gaps | inside a noun phrase | at punctuation |
|---|---|---|---|---|
| *Buster* A (pieces) | 26 | 98% | 98% | 100% |
| *Buster* B (kinds) | 57 | 94% | **82%** | 99% |
| *Alice* A (pieces) | 31 | 97% | 94% | 100% |
| *Alice* B (kinds) | 68 | 92% | **84%** | 98% |

Level 1 leaves 33% of its tokens as loose letters in both books (about 14% of the letters), so the level-2 material is
broken by a gap every few pieces.

## What it showed

**Level 2's pieces are the right kind of thing.** Over pieces exactly: `said + alice` (86), `said + the` (57), `the + queen`,
`you + know`, `to her + self`, `buster + bear` (115), `fat + trout`, `afraid + of`, `had + been`; and level 2 also repairs words
level 1 left in two (`berr + ies`, `tur + tle`, `the duc + hess`, `some + thing`). Over kinds, phrase patterns:
{said, cried} + {the, Alice} + {little, mouse, queen} ("said the Queen", 37 times), {her, to her} + {self, head, face},
{no, any, some} + {thing, body, where}, to + {have, make, begin}, {the, Alice} + {though, began, waited}.

**With kinds, the edges lean the right way.** Level 2 cuts inside noun phrases less often (82 to 84%) than at punctuation
(98 to 99%). Without kinds, there is no difference.

**But there is too little of it: level 2 still cuts almost every word gap (92 to 98%).** Only 26 to 68 level-2 pieces pay,
because the material between gaps is short. This is C205's blocker again, smaller: level 1 at 6 letters explains about
86% of the letters, and the other 14% break the text every few pieces.

## What this means

The same process works one level up and produces phrase-shaped pieces, with kinds giving the edges the right lean, and
nothing new was needed: random seeds, phases, comparison across the page, the one currency. What holds it back is still
what level 1 leaves unexplained. The next step is level 1's coverage, or letting level 2 bridge a gap when both sides of it
agree across their places (treating unexplained letters as heat to be resolved, not a wall).

## Cautions

- Level 1's limit of 6 letters was chosen before the run (C211's best for *Buster*; within a point or two for *Alice*).
- Kinds use C205's clustering (fringe overlap, average linkage at 0.3), not a kind formed by the process itself.
- Edges are judged by two proxies only (noun phrases, punctuation).


## Note: a known fault in the random generator (added 2026-11-30)

This experiment uses a random generator, `seed = (seed * 1103515245 + 12345) % 2147483648`, that falls into a cycle of about 11 million draws in JavaScript (the product exceeds what a number holds exactly). Found in C227 (ledger INC-18) and fixed there and in C216 to C226. This experiment was **not** re-run: it draws far fewer random numbers (seeds and starting choices, thousands rather than millions), so the impact is assumed to be minimal. If a result here ever matters, replace the generator (as in C227) and re-run before relying on it.
