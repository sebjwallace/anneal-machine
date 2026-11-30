# C192 · Substitution for edges, energy for keeping: hypothesis

Written before the run. Date: 2026-11-29. Follows [C188](../C188-a-cue-in-the-ledger/) to
[C191](../C191-energy-at-every-level/), same toy scale, plain JavaScript, C189's reef world with habits, and C191's one
procedure for every level.

## Why this experiment

C191 found that energy (the cheapest reading, cost as surprise, a piece taking part only while it pays) removes fragments
but doesn't find edges: what pays is whatever recurs, and in a regular world a run across a phrase edge recurs as often
as a phrase. Across C190 and C191, every clean kind of kinds (noun phrases, determiners) came from **substitution**: what
stands where something else stands. A phrase is what can be swapped out as a unit. These are the two halves of
intercomparing the owner described: what surrounds a thing (context) and what can stand in for it (its kind). The owner
asked to give each its own job: **substitution decides what counts as a unit, and energy decides which units are kept.**

## The premise

As C188 to C191, with one change to which pieces may take part in the reading:

- **A run is a unit only if something else stands where it stands**: it is a member of a kind (a category from
  intercomparing) that has at least one other member found in the ledger. Runs that only recur, without anything ever
  standing in for them, may still be held (nothing breaks), but they don't take part in reading. Single units (a letter,
  a token) always take part.
- **Energy then keeps the units that pay**, as in C191.

**A risk to say before the run.** Runs that cross an edge can be substitutable too: "eelhides" stands where "rayrests"
stands. So substitution alone may keep chunks. A refinement, also tested: **a run whose two parts are each units in
their own right (each with something else that stands in for it) is a composition**, and a composition belongs one level
up, where the two parts are tokens, not to this level. At level 1 this keeps the smallest substitutable units ("eel",
"hides") and leaves their combinations ("eelhides") to level 2.

## The setup

Three arms, all planned:

1. **substitution** (honest): level 1 and level 2 both read with substitutable units only, priced by energy.
2. **smallest** (honest): as substitution, and at level 1 a composition of two units doesn't take part. Level 2 reads with
   substitutable units, as in the first arm, so compositions can form there.
3. **oracle substitution** (a declared crutch): level-1 kinds and the token ledger given by hand (as C190 and C191's
   oracles), level 2 read with substitutable units, priced by energy.

Everything else as C191: C188's procedure, from "fish" at level 1 (40 cues) and from the animals' kind at level 2 (20
cues); kinds from paying members, grouped by overlap; "coral" asked about once if it has no kind; the pattern scorer for
scoring only.

**Scored** against the truth, as C191: level-1 paying pieces (single words, runs of words, fragments), the kinds and
their purity by pattern, "and" in the verbs, the share of loose letters handed to level 2, the level-2 kinds of kinds,
and how many of the most used paying level-2 runs cross a phrase edge.

## Predictions

1. **substitution**: fewer runs across edges than C191 at level 1, but chunks survive, because they are substitutable
   too. Level 2 a little cleaner than C191.
2. **smallest**: level 1 holds mostly single words (the short ones included, since "eel" now has nothing longer competing
   for its letters), and very few loose letters reach level 2. Level 2 then finds kinds of phrases (noun phrases, "the +
   place", verbs with and without a preposition) as its units.
3. **oracle substitution**: fewer runs across phrase edges among the paying level-2 runs than C191's oracle (11 of 12),
   though not none, since some substitutable runs cross edges.
4. **Heat** settles, as in C191, lowest at level 1 in the smallest arm.
5. **Risks**: the smallest rule may cut too much (a word made of two substitutable parts, such as "red" + "shark" in
   "redshark", is correctly split, but so might be a word that happens to split into two units); level 2 may find kinds
   of compositions that cross edges, just as C191's oracle did.

## Givens and crutches, declared before the run

As C191: the procedure is code over strings and sets, not the engine; first cues given; "coral" asked about once;
thresholds hand-set; the world clean, generated and very regular. **The oracle arm's kinds are given by hand.** The rule
"substitutable" counts a run as having an alternative if any category holds it with another member found in the ledger;
"composition" means it splits into two held, substitutable parts. Both are hand-written rules for which pieces take part,
which is "doing the thinking" in the crutch register's terms, and the reason the experiment exists is to see whether such
a rule is the right one to look for in the engine. The pattern scorer is for scoring only.
