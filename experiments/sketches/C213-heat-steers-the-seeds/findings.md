# C213 · Heat steers the seeds: findings

Run: `HEAT=0|1|2 RUN=letters|tokens node run.js <gutenberg folder> <book>.txt /tmp/tags-<book>.json`. Deterministic.
Design and predictions in hypothesis.md, written before the run. Date: 2026-11-30.

**Disclosed change after the first runs.** On *Buster*, heat steering in proportion to heat made no difference. To tell
"heat too weak" from "heat does not help", a third steering arm was added before running *Alice*: HEAT=2, seeds land
only on letters nothing explains. All six arms were then run on both books.

## Results (unseen last tenth; after phase 10, i.e. four phases past the cap of 7)

| Arm | *Buster* words whole · cuts at a gap · coverage | *Alice* words whole · cuts at a gap · coverage | time (*Alice*) |
|---|---|---|---|
| letters, random seeds | 47% · 59% · 87% | 41% · 59% · 88% | 789 s |
| letters, heat | 47% · 59% · 87% | 41% · 59% · 88% | 791 s |
| letters, unexplained only | 47% · 60% · 87% | 41% · 58% · 88% | 789 s |
| one run, random seeds | **49% · 60% · 88%** | **43% · 59% · 90%** | 74 s |
| one run, heat | 47% · 60% · 89% | 41% · 58% · 90% | 74 s |
| one run, unexplained only | 48% · 61% · 89% | 40% · 58% · 89% | 75 s |
| C211 best (letters, cap at the sweet spot) | 48% · 58% · 86% | 50% · 53% · 85% | |
| checkpoint 13 | 43% · 55% · 93% | 47% · 54% · 93% | |

Phrases (word gaps cut inside a noun phrase · at punctuation; lower inside noun phrases means phrases are held whole):

| Arm | *Buster* | *Alice* | share of unseen read in whole multi-word phrases (*Buster*, *Alice*) |
|---|---|---|---|
| letters, random | 80% · 97% | 73% · 94% | 12%, 16% |
| one run, random | 84% · 97% | 83% · 93% | 13%, 15% |

## 1. Heat steering did nothing

Every steering arm lands within a point or two of random seeds, on both books, over letters and over the re-read page,
including the strongest form where every seed starts on an unexplained letter. The leftover unexplained share of the
learnt page is the same (9 to 11%) whichever way the seeds are placed.

Why. The seed's home only decides which few symbols make up the starting assembly. The very next steps take it away from
that place: it melts against its best partner somewhere else, and its solid stretch is lined up at every place it occurs
on the page. A cue drawn from a hot place is the same cue as one drawn from a cold place, because common letters and
pieces look alike wherever they are. **Heat picks a place; the rules only know content.** Nothing carries the hot place
through the comparison, so nothing it learns is about that place.

What the heat actually is. The letters left loose are mostly not words that are missing. Many recur: "temper" 11 times
and "lot" 12 in *Buster*. They are loose because a neighbouring piece took part of them: "en | ought | o | g | i | v |
e", "f | l | o | or", "hisne | igh | bo | r | s". This is misfit heat (correctness), not missing heat (completeness).
More seeds can't fix it, because the fix is to break a piece that is already held, and nothing in the rules ever
breaks a held piece unless the energy rule drops it altogether.

## 2. The one run, with no levels, is the better material

With nothing collapsed and no level built by hand, the same three rules over the re-read page did at least as well as
over letters on both books at the end of the run (*Buster* 49% / 60% / 88% against 47% / 59% / 87%; *Alice* 43% / 59% /
90% against 41% / 59% / 88%). They kept fewer pieces (516 and 779 against 672 and 1,123) and ran about ten times faster.
*Alice*'s best words-whole over letters (49%, at a cap of 4) was not reached; the run's peak was 43%.

The phrases are the real difference. Over letters, the longest multi-word pieces were junk that only happened to split
into words: "ol i ve", "at i on", "sat i on". In the one run they are phrases:
- *Buster*: "in the green forest" (18), "to the green forest" (9), "little joe otter" (46), "blacky the crow" (22), "the
  smiling pool" (19), "the green meadow", "buster bear" (122).
- *Alice*: "said the mock turtle" (19), "a minute or two" (11), "said the duchess" (15), "said the cat" (32), "she went on"
  (19), "said alice" (104), "the gryphon" (51), "to herself" (41), "you know" (40).

Unseen text reads like: "in the green forest | and | the | wor | s | t | p | art | of | it | all | was | that ... from |
the green meadow | sand | the smiling pool | were | al | so | there | to | see | it".

So pieces built from pieces happen without a second level, by the same rules.

## 3. It does not climb; it stalls, and it locks in mistakes

The run is flat from the phase capped at 4 or 5 onward. Four extra phases at the cap of 7 change almost nothing (*Buster*
521 to 516 pieces, 49% throughout). As predicted, longer phrases recur too rarely to pay under the energy rule's
pricing, which is set by how often a piece is used.

Early mistakes are frozen in. *Alice*'s "the dormouse" is read as "thed | ormouse" (21 of 36 places): once "thed" was
kept, later comparisons saw it as one symbol, and nothing could re-cut it. This is the same gap as the misfit heat in
part 1: things are only ever formed, never broken.

**Correction (2026-11-30, found in C214):** this section first gave "them | arch | hare" as the example. That was an
error in the display, not the machine: the piece is held whole as "themarchhare", and the display, splitting letters
back into words, tried longer words first and chose "them". The same display effect is behind "or mouse" in the phrase
lists. The phrase lists above are word splits for display only.

On the noun-phrase lean, the one run is not better than letters on *Alice* (83% against 73% inside noun phrases). The
letters arm, past a cap of 6, glues "the king" and "said the" letter-wise, which also costs it words whole (49% down to
41%).

## Against the predictions

- Heat, modest help: **wrong.** No help at all, and not because seeds were wasted on one-off words. The steering is erased
  by the reach.
- Phrases form in the one run: **right**, and better formed than expected.
- Words whole falls in the one run: **wrong.** It rose slightly on both books.
- Stalls rather than climbs: **right.**

## What it says about the rules

The three rules form structure but have no way to undo it. In annealing, heat does two things: it chooses where the
material moves, and it loosens what's there so it can re-form. We gave heat only the first job, and the rules gave it
nothing to act on. The next step is heat as loosening: at a hot place, the held pieces that border it are let go
there (melted back into their symbols) and that stretch is compared again, keeping the hot place in the comparison,
so a better cut can win ("the dormouse" over "thed | ormouse"). That is breaking bonds, the half of annealing
the rules don't yet have.


## Note: a known fault in the random generator (added 2026-11-30)

This experiment uses a random generator, `seed = (seed * 1103515245 + 12345) % 2147483648`, that falls into a cycle of about 11 million draws in JavaScript (the product exceeds what a number holds exactly). Found in C227 (ledger INC-18) and fixed there and in C216 to C226. This experiment was **not** re-run: it draws far fewer random numbers (seeds and starting choices, thousands rather than millions), so the impact is assumed to be minimal. If a result here ever matters, replace the generator (as in C227) and re-run before relying on it.
