# C215 · A local energy rule: findings

Run: `ENERGY=global|local LOOSEN=unexplained|none node run.js <gutenberg folder> <book>.txt /tmp/tags-<book>.json`.
Deterministic, under 2 minutes. Design and predictions in hypothesis.md, written before the run. Date: 2026-11-30.

**Disclosed fix to the display only.** The phrase display was changed (as planned) to split letters into the most
likely words; the first version of that change rewarded more words and gave splits like "gr and fat her frog". Fixed
to prefer fewer, common words, and all six arms re-run (results identical; only the displayed splits changed). The
"read in whole phrases" measure doesn't depend on the split chosen.

## Results (unseen last tenth; after phase 10)

| Arm | *Buster* words whole · cuts at a gap · coverage | *Alice* | pieces kept (*Buster*, *Alice*) | of them fragments | unexplained (learnt page) |
|---|---|---|---|---|---|
| G: book-wide price, loosening (C214's best) | **51% · 63%** · 88% | **43% · 61%** · 90% | 662, 1,055 | 249, 333 | 8%, 8% |
| L: one-symbol price, loosening | 41% · 63% · 92% | 34% · 60% · 92% | 1,511, 2,512 | 1,003, 1,675 | 1%, 0% |
| L0: one-symbol price, no loosening | 37% · 56% · 90% | 29% · 52% · 90% | 917, 1,607 | 644, 1,160 | 5%, 4% |

| Arm | cut inside a noun phrase · at punctuation (*Buster*; *Alice*) | read in whole phrases |
|---|---|---|
| G | 82% · 96%; 71% · 96% | 15%, 20% |
| L | 76% · 90%; 64% · 91% | 16%, 20% |

## 1. The local rule explains everything, wrongly

With every piece costing one symbol, the run keeps two to three times as many pieces, and most of the extra are
fragments: three-letter chunks used at two or three places, which now always pay. Between them they cover nearly every
letter: the learnt page is 0 to 1% unexplained, against 8%. But they cover it badly. Words whole falls by 9 to 10
points on both books ("te | mp | er", "gi | ven", "ne | igh | bo | rs", "dor | mouse"), and cuts at punctuation weaken
(90% against 96%). Cuts at word gaps hold steady only because there are so many more cuts.

So it did not flood with long runs, as I predicted. It flooded with short chunks. Phrases were no better: the same share
of the unseen text was read in whole phrases, with a slightly stronger lean inside noun phrases ("the march hare", "the
laughing brook", "join the dance"), and no climbing.

## 2. Heat went out, so loosening had nothing to do

Because the fragments explain every letter, completeness heat (letters nothing explains) all but disappears. The
misfit is still there, but it no longer shows as heat. Loosening still helps (L beats L0 by 4 to 5 points), but it runs
out of hot places almost at once. A rule that lets anything explain anything also switches off the signal that drives
the rest of the machine.

## 3. What the book-wide price was actually doing

The price made a piece cheap in proportion to how many places share it. That is what told the reading to prefer "give"
spelled with a piece that is used everywhere over a chunk that happened to recur twice. It is also the difference we
found early on between comparing two places (specific: phrases, episodes) and comparing many (general: words). The
book-wide price was the only part of the rules that carried "many places agree". Take it away and two places is enough
for anything, and the page fills up with specific chunks.

**A correction to how this was framed in the step back (and in C214's findings).** The price is log2(total/uses) =
log2(total) − log2(uses). The total is the same for every piece at any moment, so when pieces compete at a place, what
decides it is each piece's own number of uses. The book-wide part only sets the level against a loose letter. So the
rule was never mostly a book-wide tally. It was mostly "how many places does this piece fit", and this experiment shows
that part is load-bearing.

The cue already lines up all of a piece's places at once during the comparison, so how many places agree is visible right
there, for that piece alone. Whether pricing by that is "counting" in the sense the owner objects to (statistics over
repetitions) or "comparing many places at once" (the semantic side of intercomparing) is a question for him, not one this
experiment answers.

## Against the predictions

- Long runs flood, words whole falls sharply: **half right.** Words whole fell, but the flood was short fragments.
- Phrases rise: **wrong**; unchanged.
- Rare words mend: **wrong**; they got worse.
- It shows whether the book-wide tally did real work: **yes, it did.** It carried the many-places comparison, and
  nothing else in the rules does that.


## Note: a known fault in the random generator (added 2026-11-30)

This experiment uses a random generator, `seed = (seed * 1103515245 + 12345) % 2147483648`, that falls into a cycle of about 11 million draws in JavaScript (the product exceeds what a number holds exactly). Found in C227 (ledger INC-18) and fixed there and in C216 to C226. This experiment was **not** re-run: it draws far fewer random numbers (seeds and starting choices, thousands rather than millions), so the impact is assumed to be minimal. If a result here ever matters, replace the generator (as in C227) and re-run before relying on it.
