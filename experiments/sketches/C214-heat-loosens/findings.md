# C214 · Heat loosens: findings

Run: `LOOSEN=none|unexplained|warm|random node run.js <gutenberg folder> <book>.txt /tmp/tags-<book>.json`.
Deterministic, 1 to 4 minutes. Design and predictions in hypothesis.md, written before the run. Date: 2026-11-30.

**Disclosed fix after the first trial run.** In the first trial (*Buster*, unexplained arm, three phases), loosening
began while nothing was held. Then the whole page was one unexplained stretch, so a "hot place" could be enormous, and
loosening grew pieces up to 16 letters from the very first phase. That skipped the small-to-large phases (C211). Fixed
before any arm was compared: no loosening until something is held; a place is at most 8 hot letters (a random 8 from a
longer run); growth from a place is capped at the window's length plus 4. All eight reported runs use the fixed version.

## Results (unseen last tenth; after phase 10)

| Loosening | *Buster* words whole · cuts at a gap · coverage | *Alice* words whole · cuts at a gap · coverage |
|---|---|---|
| none (C213's one run) | 49% · 60% · 88% | 43% · 59% · 90% |
| **at unexplained places** | **51% · 63%** · 88% (52% · 63% at phase 3) | **43% · 61%** · 90% |
| at warm places | 46% · 62% · 88% | 39% · 61% · 90% |
| at random places (control) | 45% · 60% · 88% | 37% · 60% · 89% |
| C211 best | 48% · 58% · 86% | 50% · 53% · 85% |
| checkpoint 13 | 43% · 55% · 93% | 47% · 54% · 93% |

| Loosening | word gaps cut inside a noun phrase · at punctuation (*Buster*; *Alice*) | read in whole phrases (*Buster*, *Alice*) | unexplained, learnt page |
|---|---|---|---|
| none | 84% · 97%; 83% · 93% | 13%, 15% | 9%, 9% |
| unexplained | 82% · 96%; **71% · 96%** | 15%, 20% | 8%, 8% |
| warm | 73% · 97%; 65% · 93% | 18%, 23% | 9%, 8% |
| random | 65% · 97%; 62% · 94% | 19%, 24% | 9%, 9% |

## 1. Loosening at unexplained places is the best arm on both books

*Buster*: 51% of words whole and 63% of cuts at a word gap, against 49% and 60% without loosening. Both are the best
this line of work has reached on *Buster* (checkpoint 13: 43%, 55%). *Alice*: words whole unchanged at 43%, cuts at a
gap up from 59% to 61%, and phrases held whole much more often. Word gaps inside noun phrases are cut 71% of the time
against 96% at punctuation; without loosening it was 83% against 93%. So the lean towards phrases has roughly
doubled, at no cost to words.

## 2. It is the heat, not just the extra comparing

The random control does exactly the same loosening, at the same number of places, only not at hot ones. It is worse
than no loosening on words whole (*Buster* 45%, *Alice* 37%) and the same on cuts. It does glue more phrases, but it
glues them indiscriminately. Loosening at the hot places beats loosening at random places by 6 points of words whole on
both books. Where heat says the material fits badly is where re-forming helps. Re-forming anywhere else mostly turns
good words into longer runs.

The warm arm sits in between. Taking in letters inside costly rare pieces brings it closer to random, which supports
keeping heat to what is actually unexplained. The threshold (half a letter's worth) was a choice, and a different one
might do better.

## 3. What it mended, and what it didn't

On *Alice*, frozen cuts were broken and re-formed:
- "thed | ormouse" (21 of 36 places) became "the dormouse" (30 of 36);
- "t | e | m | p | er" became "temper" (7 of 7);
- "whole" settled as "the whole" (10 of 10).

The random control mends these too: they are common, so random places find them as well. The difference is what else
each arm does elsewhere (part 2).

On *Buster*, little changed in the trouble spots: "give" still "g | i | ven", "floor" still loose, "neighbors" only partly
("n | e | igh | b | or | s"). These words occur 2 to 7 times in the learnt part, and some of their places are taken by
pieces that pay well elsewhere ("ven" from "even", "seven", "given"). Loosening proposes "give", but the energy rule
prices a piece by its use across the whole book, and a word used a handful of times can't beat a piece used hundreds of
times. The unexplained share fell only from 9% to 8%, not to the 5 to 6% I predicted.

## 4. Still no climbing

All arms are flat after the phase capped at 4. Loosening made the run better, but not taller.

## Against the predictions

- Unexplained arm improves words and cuts: **right** on *Buster* (+2, +3); on *Alice*, cuts and phrases only.
- Unexplained share falls to 5 to 6%: **wrong**, 8%.
- Warm arm mends frozen mistakes but churns: partly. It mended the same ones and lost words.
- Random control gains some, less than hot: **wrong in part.** It gained phrases but lost words; the hot arm is clearly
  better on words.
- Doesn't climb past the stall: **right.**

## What it says about the rules

Giving heat its second job, loosening, works where giving it only the first job, steering, did nothing: the place is kept
in the comparison, so the result is about that place. Heat-targeted breaking beats untargeted breaking.

What is left is the same in all the C213 and C214 runs. The energy rule's price comes from how often a piece is used
across the whole book, so rare but right pieces ("give", "floor", long phrases) can't win against common pieces that
happen to fit. Both the stall and the remaining misfits trace back to that one global tally. The next question is
whether the keep decision can be made local, so a piece is kept because it settles the heat at its places rather than
because of its count across the book.

**Note (2026-11-30, from C215):** the last section calls the price "one global tally". C215 found that framing
overstated: the book-wide part of the price is the same for every piece, so what decides competition is each piece's
own number of places. Making every piece cost the same (a local rule) made things worse. See C215's findings.


## Note: a known fault in the random generator (added 2026-11-30)

This experiment uses a random generator, `seed = (seed * 1103515245 + 12345) % 2147483648`, that falls into a cycle of about 11 million draws in JavaScript (the product exceeds what a number holds exactly). Found in C227 (ledger INC-18) and fixed there and in C216 to C226. This experiment was **not** re-run: it draws far fewer random numbers (seeds and starting choices, thousands rather than millions), so the impact is assumed to be minimal. If a result here ever matters, replace the generator (as in C227) and re-run before relying on it.
