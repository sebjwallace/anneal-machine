# C211 · Every seed sees the page: findings

Run: `node run.js <gutenberg folder> <book> 600`. Deterministic, 10 to 20 seconds. The owner asked for it (2026-11-30):
C210's phases and one currency, with each random seed given C204's reach. Design stated before the run. Date: 2026-11-30.

## Design

Each phase: 600 random assemblies are seeded and melt (C206); each one's largest solid stretch is lined up at every place
it occurs on the page and grown outward; where the places disagree they split into groups by what comes next, and every
group of at least two places grows on as its own assembly; each stretch whose places fan out on both sides is a candidate
(C204). Growth is capped by the phase: 2, 3, 4, 5, 6, 7 letters (the owner's range), then 10 and 16 to see what happens
beyond it. The assemblies that paid in the last phase are re-grown as seeds too. The one currency decides what stays.

## Results (unseen last tenth)

| Growth up to | *Buster* words whole · cuts at a gap · coverage | *Alice* words whole · cuts at a gap · coverage |
|---|---|---|
| 2 letters | 16% · 33% · 67% | 14% · 32% · 70% |
| 3 | 36% · 47% · 80% | 35% · 46% · 80% |
| 4 | 47% · 54% · 85% | **50%** · 53% · 85% |
| 5 | 47% · 56% · 86% | 47% · 56% · 87% |
| 6 | **48% · 58%** · 86% | 46% · 58% · 87% |
| 7 | 47% · 58% · 86% | 41% · 58% · 88% |
| 10 | 45% · 59% · 87% | 37% · 58% · 87% |
| 16 | 45% · 60% · 87% | 37% · 58% · 88% |
| C204 (letter cues, all places, both edges) | 44% · 59% · 86% | 37% · 57% · 87% |
| C136 (checkpoint 13) | 43% · 55% · 93% | 47% · 54% · 93% |
| C210 (random seeds, no reach) | 28% · 42% · 75% | 24% · 38% · 76% |

## What it showed

**Reach was the gap.** The same random seeds, phases and currency as C210, with each seed's comparison seeing every place
it occurs, go from 28% to 48% of words whole (*Buster*) and from 24% to 50% (*Alice*).

**Beyond checkpoint 13 on both books, and beyond C204, at the owner's range of 4 to 7.** *Buster* at 6 letters: 48% of
words whole, 58% of cuts at a word gap (checkpoint 13: 43%, 55%). *Alice* at 4 letters: 50% of words whole (checkpoint
13: 47%); at 6, 46% and 58%. C204 on *Alice* had stalled at 37%: growing in phases from small to large fixed that.

**The phases act as a curriculum, and there is a sweet spot.** Small pieces form first, and pay; bigger ones are tried
only once the small ones are held, so they must beat them. The best readings come at 4 to 6 letters. Past 7, runs of words
grow (`busterbear`, `littlejoe`, `farmerbrownsboy`, `saidalice`) and, in *Alice*, words whole fall (41% at 7, 37% at 10),
while cuts at a word gap hold. That is level one doing level two's job again: the larger growth belongs to the level above.

**Fast.** Ten to twenty seconds for eight phases.

## What this means

Random seeds, growth in phases, and comparison across the whole page, kept by the one currency, find words better than any
experiment so far, from a continuous ledger with no spaces, no sentences and no hand-chosen cues. The owner's three ideas
combine: self-organisation from random starts (C206), growing in phases (C209), and keep what pays (C210), once each
comparison has C204's reach. The phase limit near short-term memory's size gave the best words; going further makes
phrases, which suggests where level one ends and the next level begins.

## Cautions

- 600 seeds per phase, the phase limits, and the both-edges rule's "at least two different, each at least twice" are my
  choices or C204's, declared.
- The currency's pricing is C204's (a piece's uses in the cheapest reading).
- The reader for the unseen tenth is the yardstick's (C193 onward), not checkpoint 13's.


## Note: a known fault in the random generator (added 2026-11-30)

This experiment uses a random generator, `seed = (seed * 1103515245 + 12345) % 2147483648`, that falls into a cycle of about 11 million draws in JavaScript (the product exceeds what a number holds exactly). Found in C227 (ledger INC-18) and fixed there and in C216 to C226. This experiment was **not** re-run: it draws far fewer random numbers (seeds and starting choices, thousands rather than millions), so the impact is assumed to be minimal. If a result here ever matters, replace the generator (as in C227) and re-run before relying on it.
