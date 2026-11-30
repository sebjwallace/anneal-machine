# C196 · Kinds, then levels: hypothesis

Written before the run. Date: 2026-11-29.

## The question

C195 reached parity with checkpoint 13 at the first level: a strength on every association between two letters at
their relative position, compared with chance, and an edge wherever the associations across a gap dip. How do we go up
a level? Two ways are tried.

- **Arm A, the plain recursion (baseline).** Read the ledger as level-1 units (C195's cores, read with the yardstick's
  reader), and run the same procedure over the units: a strength on every association between two units at their
  relative position, compared with chance, edges where it dips. My expectation, stated to the owner before the run: mostly
  noise, because there are thousands of units, so most particular pairs occur only a few times and their strengths are
  thin and unreliable.
- **Arm B, kinds first.** Units whose fringes overlap (the same units tend to sit just before and just after them) bind
  into **kinds**: "the" with "a" and "his"; "king" with "queen". The binding is by connection, not centres: the
  similarity of two units is how much their fringes overlap, and a kind grows while its members are, on average, similar
  enough to each other (average linkage). Then the same association procedure runs over the kinds. Kinds recur far more
  often than any single unit, so their associations should carry real strength.

## What is run

- Level 1 exactly as C195 (reach 3, compared with chance), on the first nine tenths of *Buster Brown* and *Alice* as one
  continuous ledger; the unseen last tenth read with the learnt level 1.
- **Fringes**: for every unit that occurs at least 10 times in the learnt reading, the tallies of the units just before
  and just after it. Similarity: the overlap of two fringes (cosine). Kinds: average linkage, merging while the best
  average similarity is at least 0.3 (my choice, declared; 0.5 also run). Rarer units stay as themselves.
- **Level 2**: C195's procedure over units (arm A) or over kinds (arm B), reach 2.
- **Scoring only** (the learner never sees these): each word's part of speech from NLTK's tagger, and where the original
  book has punctuation between two words.

## How it is judged

- **Kinds**: purity by part of speech, weighted by how often each member occurs, over occurrences where the unit is a
  whole word.
- **Level 2, on the unseen tenth**: how often a level-2 edge falls at each kind of gap. A phrase level should rarely cut
  inside a noun phrase (determiner|noun, determiner|adjective, adjective|noun) and should often cut where the book has
  punctuation. Reported against the overall rate of cutting, so a level that cuts everywhere scores nothing.
- The most common level-2 cores, with their pattern of parts of speech.

## What I expect

1. Arm A cuts inside noun phrases about as often as anywhere else (noise), with few recurring level-2 cores.
2. Arm B's kinds are mostly pure for the commonest parts (determiners, pronouns, prepositions, nouns), messier for verbs
   and adjectives. Perhaps 60 to 80% purity.
3. Arm B cuts inside noun phrases clearly less often than elsewhere, and at punctuation clearly more often. Its common
   level-2 cores look like phrases: determiner + noun, preposition + determiner + noun, pronoun + verb.

If arm B is no better than arm A, kinds are not what's missing and other options should be explored (the owner's
fallback).
