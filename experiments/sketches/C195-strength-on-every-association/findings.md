# C195 · Strength on every association: findings

Run: `node run.js toy`, `node run.js <gutenberg folder> <book>` for *Buster Brown* and *Alice*, with `R=2`, `R=4` and
`USE=raw` as arms. Deterministic, a few seconds each. Read [the hypothesis](hypothesis.md) first, written before the run.
Nothing was changed after the run. Date: 2026-11-29.

## In short

**Parity with checkpoint 13 at the first level, from a continuous ledger with no buffers, no spaces and no comparing of
wholes.** A strength on every association between two letters at their relative position (the owner's idea), each
compared with what its two letters would give by chance, and an edge wherever the associations reaching across a gap
dip below those on either side. That is all. The cores found that way, read with the yardstick's reader, match or beat
checkpoint 13 on every measure except coverage, where they are within a point or two. Learning is a single pass of
counting.

All on the unseen last tenth (reach 3):

| | *Buster*: C136 | C194 | **C195 by cores** | C195 by bonds | *Alice*: C136 | C194 | **C195 by cores** | C195 by bonds |
|---|---|---|---|---|---|---|---|---|
| words read whole | 43% | 28% | **45%** | 29% | 47% | 28% | **47%** | 32% |
| cuts at a word gap (chance) | 55% (25%) | 49% | **59%** (26%) | 55% | 54% (24%) | 50% | **59%** (25%) | 56% |
| text read into pieces | 93% | 74% | **91%** | 100% | 93% | 78% | **92%** | 100% |
| strict clean pieces | 30% | 71% | **47%** | 30% | 30% | 69% | **48%** | 32% |
| "the" read inside a piece | 98% | 91% | **100%** | 100% | 100% | 100% | **100%** | 100% |

"By cores": the stretches between edges in the learnt ledger, kept if they recur at least twice, read with the
yardstick's cheapest description (as C193 and C194). "By bonds": the unseen text cut by its own dips in the learnt
associations, with no list of pieces at all.

## What it showed

**"of" and "the" are each cores, and compose.** In *Buster*, "ofthe" in the learnt ledger was cut `of|the` 81 times
out of 83; in *Alice*, 101 of 128 (27 kept whole, and "ofthe" is a weak core of strength 10). "of" is a core of
strength 178 (*Buster*) and 266 (*Alice*), "the" 507 and 710. The owner's prediction held: each is held together by its
own inner associations, and the bond between them is weaker. C194, which had no strength on the associations, never
found "of" at all.

**The cores are the words people would expect.** *Alice*: `the`, `and`, `in`, `it`, `on`, `she`, `of`, `said`,
`alice`, `to`, `her`, `you`, `was`; *Buster*: `the`, `he`, `and`, `of`, `that`, `in`, `it`, `was`, `bear`, `to`, `had`.
Endings stand as cores of their own (`ing`, `ed`, `er`, `ly`), as expected: they hold together wherever they occur.

**Reading by bonds alone cuts in the right places but too often.** With no list of pieces, 55 to 56% of cuts fall at
word gaps (checkpoint 13's level), but the pieces are short (mean 3.5 letters), so only about 30% of words are read
whole: `[cou][rse]`, `[cha][tter][er]`. Holding the stretches that recur and reading with them joins those back up
(`[ing]` stays, `[cou][rse]` becomes less common), which is where the words read whole come from.

**The comparison with chance matters, the reach hardly does.** The raw tally (the arm) does worse, especially on words
read whole by bonds (23% against 29 to 32%) and on "ofthe" (*Alice* 38 kept whole against 27), because common letters
are strongly associated with everything. Reach 2, 3 and 4 give nearly the same figures (*Alice* by cores: 47%, 47%, 49%
words whole; 57%, 59%, 60% of cuts at a gap).

**On the toy** the same procedure reads 53% of words whole by cores, with 87% of cuts at word gaps; fragments such as
`thes`, `turtler`, `hark` appear because in so small a world some letters always follow each other across a word gap.

## Against the hypothesis

1. *"of" and "the" both cores, "ofthe" mostly read as two:* **held** (81 of 83; 101 of 128).
2. *Reading by bonds: cuts at a word gap 55 to 65%, words whole 30 to 45%:* **held** at the low end (55 to 56%; 29 to
   32%). Reading by cores was better than I expected (45 to 47% whole, 59% of cuts).
3. *Endings split off:* **held** (`ing`, `ed`, `er`, `ly` are cores).
4. *Raw tally does worse:* **held**, mostly on reading by bonds.

## What this means for the owner's question

By the owner's rule, parity at the first level means the more interesting challenge is going up levels. This first level
reaches it without sentence buffers, without spaces, and without cutting from wholes: from associations between cells
at relative positions, each with a strength. It is also bottom up without the old wall. Nothing is cut early and
locked in, because edges are read off the associations wherever they dip, and the associations keep accumulating.

## Cautions

- **The comparison with chance is my choice**, declared: each association's tally against its two letters' own
  frequencies. It uses only what each cell knows about itself and the pair, nothing central beyond the ledger's length.
  Whether the substrate does something like it (a cell that fires everywhere binds weakly to any one partner) is open.
- **The tally is a shorthand for strength** (the owner's, declared).
- **The yardstick's reader is not part of the idea**; reading by bonds is the closer reading, and it is weaker on
  words read whole. Checkpoint 13 read by bonds and carried support; only the yardsticks are shared.
- **The scoring of the core lists** uses the book's own words, which include single letters left by apostrophes ("don
  t", "i ve"), so some endings ("ed", "st", "er") are counted as "runs of words". That affects only the lists' labels,
  not the yardsticks.
- Checkpoint 13 learnt sentence by sentence; here the whole nine tenths is counted at once. A version that learns as it
  goes would be the fairer comparison.
