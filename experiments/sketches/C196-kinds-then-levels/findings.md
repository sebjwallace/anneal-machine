# C196 · Kinds, then levels: findings

Run: `NLTK_DATA=<folder> python3 tag.py <gutenberg folder> <book> > tags.json` (scoring only), then
`node run.js <gutenberg folder> <book> tags.json`, with `SIM=0.5` as an arm, for *Buster Brown* and *Alice*. A few
seconds each, deterministic. Read [the hypothesis](hypothesis.md) first, written before the run. Nothing was changed
after the run. Date: 2026-11-29.

## In short

**Kinds form well from fringes, and the level-2 cores built over them look like phrases. But the edges at level 2 are
no better with kinds than without, and the plain recursion was not the noise I predicted.** Mixed: one half promising,
the other not.

| | *Buster* A (units) | *Buster* B (kinds, 0.3) | *Buster* B (0.5) | *Alice* A | *Alice* B (0.3) | *Alice* B (0.5) |
|---|---|---|---|---|---|---|
| kinds' purity by part of speech | – | 80% | 89% | – | 82% | 88% |
| level-2 edges at all word gaps | 30% | 33% | 31% | 31% | 34% | 31% |
| … inside a noun phrase | 22% | 28% | 23% | 25% | 29% | 24% |
| … at punctuation | 49% | 47% | 49% | 48% | 48% | 45% |

All edge figures on the unseen tenth. A phrase level should cut inside noun phrases less than at gaps in general, and
at punctuation more.

## What it showed

**Kinds from fringe overlap are good.** With no labels, units whose neighbours overlap bind into kinds that are 80 to
89% pure by part of speech (scoring only). *Alice*: `the`; `a`; `she they`; `i`; `and for that but when till before so
as if why`; `had went on felt began looked kept went knew came could spoke asked remarked`; `said`; `alice`, `the cat`;
`mouse queen gryphon king door house court …`; `in like into upon among from`. This is the second kind of structure the
theory note named, substitution, coming out of the owner's blurry fringes with no centres.

**Over kinds, the recurring level-2 cores look like phrases.** *Alice*: `the` + {mouse, queen, gryphon, …} (140 times),
{she, they} + {had, went on, felt, …} (53), `said` + {alice, the cat} (41), {and, for, that} + {she, they} + {had, went
on, felt} (28), {in, like, into} + `the` (26). *Buster*: {he, never} + {had, couldn't} (65), `the` + {time, tree, …}
(58), `buster` + `bear` (43), {when, then, until} + {he, never} (20). Over units (arm A) the same procedure gives
recurring pairs too (`said alice` 35, `you know` 20, `the queen` 16), but each is one particular pair, not a pattern.

**But the edges are no better.** Where level 2 actually cuts the unseen text, arm B cuts inside noun phrases about as
often as arm A, and no more often at punctuation. Both arms do show phrase structure: they cut at punctuation half
again more often than at gaps in general (45 to 49% against 30 to 34%), and inside noun phrases a little less (22 to
29%). So my prediction that the plain recursion would be mostly noise was **wrong**: it carries roughly as much as the
kinds arm, by this measure.

**Level 2 is busy finishing level 1's work.** Many level-2 cores rejoin pieces of words that level 1 left apart:
`th + ought`, `v + o + ice`, `themo + ckt + urtle`, {gre} + `en`, {fish, laugh, look} + `ing`. Level 1 reads 8 to 9% of
the text as loose letters and many words in parts, so level 2's associations are spent partly on spelling. That blurs
any comparison of the two arms at the phrase level.

## Against the hypothesis

1. *Arm A noise, inside noun phrases cut as often as elsewhere:* **failed**. A cuts less inside noun phrases (22 to 25%
   against 30 to 31%) and more at punctuation (48 to 49%).
2. *Kinds 60 to 80% pure:* **held**, better than expected (80 to 89%).
3. *Arm B clearly better at the edges, phrases among its cores:* **phrases held, edges failed.**

## What this means

Kinds are worth keeping: they are clean, they come from the owner's fringe picture, and the patterns they make one level
up are the right shape. What doesn't carry up is "edges where the associations dip". At level 1 that rule found words.
At level 2 it finds about the same edges whether it looks at kinds or at units, and they are only loosely phrase-shaped.
Two things may be in the way. Level 1's leftover fragments, which level 2 spends itself rejoining. And reach 2 over
units of very different sizes, where "the" and a whole name count as one step each. Neither was tested here.

## Cautions

- Part-of-speech tags and punctuation are for scoring only; the learner never sees them. The tagger is NLTK's averaged
  perceptron, run on the original text with case; it makes its own mistakes, especially on these old children's books.
- Similarity thresholds 0.3 and 0.5 are my choices, declared; MINOCC 10 likewise.
- Level 2's edges are judged only by two proxies (noun phrases, punctuation). A phrase level that cut correctly at verb
  phrases or clauses without punctuation would not be credited.
