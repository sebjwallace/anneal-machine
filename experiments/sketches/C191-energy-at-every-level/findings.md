# C191 · Energy at every level: findings

Run: `ARM=honest node run.js > out-honest.txt` and `ARM=oracle node run.js > out-oracle.txt` (about a second each;
deterministic, checked by running twice). Read [the hypothesis](hypothesis.md) first, written before the run. Both arms
were planned. Date: 2026-11-29.

One change was made to the **scoring** after the first run, before the results were read as results: the first scorer
classed every run of words as just "runs", which hid what the kinds were made of. It now splits a run into the grammar's
words and gives its pattern of word types ("thesand" is det place). This is scoring only; the procedure never sees it.

The procedure is now **one function for every level** (`level.js`): the units are letters at level 1 and tokens at level
2, and nothing else differs. That is the owner's recursion in its plainest form.

## In short

**Energy cleaned level 1, and in doing so made level 1's kinds into kinds of phrases already.** With pieces taking part
only while they pay, 83 of 529 held pieces pay: 7 single words, 47 runs of words, 29 fragments (C190's level 1 had 954
pieces, most of them fragments). What pays most are runs of words that recur together, so the kinds formed from them are
**kinds of runs**, and most of them are clean by pattern:

| Kind (scored by pattern of word types) | Core | Pure |
|---|---|---|
| the + adjective | thered theblue theold thesmall | 4 of 4 |
| the + place | thesand thecoral therocks theweed | 4 of 4 |
| (adjective) + animal | oldfish bluefish turtle shark bigcrab smallray oldshark redeel redshark bigshark | 10 of 10 |
| verb (+ preposition) | rests waits swims hides eatsnear restsby swimsby | 7 of 7 |
| verb + the or a | hidesthe hidesa reststhe restsa (and "andthe") | 4 of 5 |
| animal + verb | rayrests eelhides rayeats eelrests raywaits (and "craband", "sandnear") | 5 of 7 |
| place + the | rocksthe sandthe coralthe | 3 of 3 |
| four kinds of fragments | e.g. crabhide fishswim crabwait | – |

**"and" left the verbs**, against the prediction: it no longer pays as a piece among verbs, because the cheapest reading
covers it inside "andthe".

**But level 2 stayed messy in the honest arm.** Two things stood in its way. Short words that don't pay ("eel", "ray",
"by", "in") are spelled out letter by letter in the reading, so 145 of the 602 tokens handed to level 2 are loose
letters. And the paying runs are cut where recurrence runs, not where phrases are: "verb + the" and "place + the" cross
the edge between two phrases. Level 2 still found one clean kind of kinds, **noun phrases** ("theshark", "thecrab",
"aturtle", "ashark" stand in the same place: 4 of 5 members), and a kind of determiners ("the + adjective" with "a").
Its paying runs all cross phrase edges.

**In the oracle arm, energy did not remove the runs across phrase edges.** Given clean kinds by hand, 11 of the 12 most
used paying level-2 runs cross a phrase edge ("ANIMAL VERB PREP the" ×74, as often as "VERB PREP the PLACE" ×74). The
determiners ("the", "a") came out clean as a kind, and "and" stood where "VERB" stands again. **In a world this regular,
a run across an edge recurs exactly as often as a phrase, so it pays exactly as well.** Energy can't tell them apart,
which is checkpoint 13's claim (frequency can't choose where to cut) holding one level up.

## Against the predictions

| | Predicted | Seen |
|---|---|---|
| 1 | level-1 kinds cleaner; collocations in them; short words may not pay | **As predicted**, and more: the kinds became kinds of runs, mostly clean by pattern |
| 2 | "and" still among the verbs | **Wrong**: it left them |
| 3 | honest arm: at least one kind of phrases at level 2 | **As predicted**, just: noun phrases, 4 of 5 |
| 4 | oracle arm: no kinds of runs across phrase edges | **Wrong**: energy kept them; 11 of 12 paying runs cross an edge |
| 5 | heat settles rather than falling to nothing | **As predicted**: level 1 settles at 129 letters (3.8%); level 2 at about 210 of 602 tokens (honest) and 67 of 901 (oracle) |
| 6 | risks: too few pieces for level 2; collocations blurring kinds | **The first, in effect**: short words spelled out leave level 2 many loose letters |

## What this says

1. **One procedure for every level is enough to build up.** The same function, given letters or tokens, finds context,
   kinds and paying pieces. Nothing new was needed to go up a level.
2. **Energy is the rule that removes fragments.** It did so at level 1 (29 fragments paying, against hundreds before), and
   the kinds stopped being blurred.
3. **Energy chooses what to keep, not where the edges are.** What pays is whatever recurs, and in a regular world a run
   across a phrase edge recurs as often as a phrase. So energy alone gives chunks, not phrases. That isn't necessarily
   wrong (chunks like "the + place" are real structure, and "phrase" is the scorer's idea, not the data's), but it means
   kinds of kinds come out as kinds of chunks.
4. **The edges came from substitution, not recurrence.** In C190's oracle arm, the cleanest kinds of kinds (noun phrases,
   determiners) came from what stands where something else stands: a phrase is what can be replaced as a unit. Here, the
   one clean level-2 kind in the honest arm came the same way. **The next step is to let substitution decide the edges
   and energy decide what is kept**: a run counts as a unit when it has alternatives in the same surroundings, priced
   by energy. These are the two halves of intercomparing the owner described (what surrounds a thing, and what can stand
   in for it), each doing its own job.
5. **Short words are the price of energy at this size.** "eel", "ray", "by" and "in" don't pay on their own, so they are
   spelled out, and that is what made level 2 hard in the honest arm. Checkpoint 13 met the same thing ("cost as
   surprise" made the familiar cheap, but not cheap enough for every short word).

## Givens to keep in mind

As declared in the hypothesis: everything is the procedure in code over strings and sets; the first cue at each level is
given; "coral" is asked about once; thresholds are hand-set; the world is clean and generated, and very regular, which
is exactly what makes runs across edges pay as well as phrases. **The oracle arm's kinds are given by hand.** The pattern
scorer uses the grammar's words, for scoring only.

## Next

- **Substitution for edges, energy for keeping**: keep a run as a unit only if something else stands where it stands
  (its kind has more than one member), and price what is kept by energy. Test both arms again.
- **A less regular world**, so that runs across edges stop recurring as often as phrases, which may separate them on its
  own.
