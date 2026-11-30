# C192 · Substitution for edges, energy for keeping: findings

Run: `ARM=<arm> node run.js > out-<arm>.txt` for `substitution`, `smallest` and `oracle` (about a second each;
deterministic, checked by running twice). Read [the hypothesis](hypothesis.md) first, written before the run. All three
arms were planned. Date: 2026-11-29.

**A change after the first run, kept in the open.** In the first run (`out-first-*.txt`) both honest arms stalled: level
1 stopped after 21 cues with 70% of the ledger unexplained, and level 2 got little but loose letters. The cause was a
rule carried over from C191: only pieces that take part could become the next cue. Under substitution a run becomes a
unit only after it has been compared around as a cue, so after the animals nothing new could ever be compared. The rule
was changed so that any piece not yet compared may be the next cue, still chosen by heat. The results below are after
that change. The oracle arm was barely affected (its first run is also kept).

## In short

**Substitution helped one level up, and hurt at the level of letters.**

- **Oracle arm (clean kinds given by hand): substitution with energy found the phrases.** Only six level-2 runs pay, and
  the most used are "PREP the PLACE" (×89, a prepositional phrase), "the ADJ ANIMAL" (×61, a noun phrase), and "the
  ANIMAL VERB", "the ADJ ANIMAL VERB", "a ANIMAL VERB" (a noun phrase with its verb). The runs that ended on a dangling
  "the" or ran from a verb into the next phrase, which dominated C191's oracle (11 of its 12 most used paying runs), are
  gone: none of the six end in the middle of a phrase. By the scorer's phrase classes, 2 of the 6 are a phrase on their
  own and the other 4 join a noun phrase to its verb (a subject and its verb, which is a unit in its own right, but not
  one the scorer's classes name). Level-2 heat fell to 13 of 901 tokens, and to none for a moment.
- **Honest arms: worse than C191 at level 1.** Substitution admits any run that has something else standing where it
  stands, and inside words that includes parts: "hide", "rest", "wait" and "swim" stand in the same places (before an
  "s"), and so do "es", "he" and "nd". Level 1's paying pieces became mostly parts and fragments (33 of 56 fragments in
  the substitution arm, against 29 of 83 in C191), and its kinds were mostly fragment kinds. Level 2 then had little
  clean to work with, and none of its most used paying runs is a phrase.
- **The "smallest" refinement helped a little.** Leaving compositions of two units to the next level kept more single
  words at level 1 (8: "eel", "ray", "the", "crab", "fish", "near", "shark", "turtle", against 2), and gave two clean
  kinds: "the + adjective" (5 of 6) and the prepositions "near" and "under". It handed level 2 fewer loose letters (103
  against 136), but level 2's paying runs were still not phrases.

**One thing the honest arms found that the scorer calls fragments is real structure: word stems.** "hide", "rest",
"wait" and "swim" form a kind because they vary in front of a shared "s". That is the verbs' morphology (stem plus
ending) found by substitution with no help, which no earlier experiment found. The scorer can't see it, because it only
knows whole words.

## Results

| | C191 honest (energy only) | substitution | smallest | C191 oracle | oracle substitution |
|---|---|---|---|---|---|
| level-1 paying pieces | 83 | 56 | 56 | given | given |
| of which single words | 7 | 2 | 8 | – | – |
| of which fragments | 29 | 33 | 24 | – | – |
| level-1 kinds clean by pattern (60% or more) | 6 of 11, 7 counting verb (+ preposition) | 2 of 9 | 2 of 9 (the + adjective; prepositions) | given | given |
| tokens to level 2, loose letters | 602, 145 | 712, 136 | 879, 103 | 901, – | 901, – |
| paying level-2 runs | 41 | 32 | 20 | 12 | 6 |
| most used paying runs that are a phrase on their own | 0 of 12 | 0 of 12 | 0 of 12 | 1 of 12 | 2 of 6, and 4 are a noun phrase with its verb |
| level-2 heat at the end | 210 of 602 | 88 of 712 | 107 of 879 | 69 of 901 | 13 of 901 |

## Against the predictions

| | Predicted | Seen |
|---|---|---|
| 1 | substitution: fewer runs across edges at level 1, chunks survive, level 2 a little cleaner | **Wrong**: level 1 filled with word parts and fragments instead; level 2 no cleaner |
| 2 | smallest: mostly single words, few loose letters, kinds of phrases at level 2 | **Partly**: more single words and fewer loose letters, two clean kinds, but no kinds of phrases at level 2 |
| 3 | oracle: fewer runs across edges than C191's 11 of 12 | **As predicted**, more than expected: none end mid-phrase; the paying runs are phrases or a noun phrase with its verb |
| 4 | heat settles, lowest at level 1 in smallest | **Mostly**: smallest ended lowest at level 1 (230 letters against 241) |
| 5 | risks: cutting too much; edges crossing at level 2 | **The first**, in a form not foreseen: substitution inside words |

## What this says

1. **Substitution is the right rule for edges where the units are already words.** Given clean kinds, substitution chose
   the runs that can be swapped as a whole, and energy kept the ones that pay. Together they gave phrases, and removed
   what energy alone kept. That supports the owner's two halves of intercomparing each doing its own job.
2. **At the level of letters, substitution finds parts of words.** Inside a word, parts vary too ("hide" against "wait"
   before "s"), so substitution cuts words into stems and endings, and into fragments that merely happen to vary. Some of
   that is real (stems), most of it isn't useful yet, and it starved the word-sized chunks that energy alone had kept in
   C191.
3. **So the two rules behave differently at different scales**, even though the procedure is the same at every level.
   Energy alone worked better on letters (C191); substitution with energy worked better on words (this oracle arm). The
   honest question this leaves: is there one rule that does both, or does what counts as a unit depend on how much
   structure is already below it?
4. **The bottleneck is still level 1 in the honest arms.** Every honest arm since C190 has failed at the step from letters
   to clean word-level kinds, while every oracle arm has worked one level up. The recursion is not the problem; the first
   level is.

## Givens to keep in mind

As declared in the hypothesis, plus the change after the first run. Everything is the procedure in code over strings and
sets; the substitution and composition rules are hand-written, and so are all thresholds; first cues are given; "coral"
is asked about once; the world is clean and very regular. **The oracle arm's kinds are given by hand.** The scorer knows
only whole words, so it calls stems fragments.

## Next

Two candidates, for the owner to choose between:

- **Energy at level 1, substitution with energy above it**: test whether "energy for letters, substitution for words" is
  really a difference of scale, by using C191's level 1 and this experiment's level 2 together in one honest run.
- **Combine the rules into one**: a run is a unit if it pays *and* something stands in for it *as a whole* (alternatives
  of similar extent, not parts of it), tested at both levels.
- In either case, a **less regular world**, where runs across edges stop recurring as often as phrases.
