# C205 · The next level up: findings

Run: `node run.js <gutenberg folder> <book> <tags json>` for *Buster Brown* and *Alice* (tags from C196's `tag.py`,
scoring only). Deterministic, seconds. Agreed with the owner before the run: line up on a found piece, let the slot
beside it gather its kind, and find a phrase's edges where even the kinds stop agreeing. Date: 2026-11-29.

## Design

Level 1: C204 with both edges. The learnt ledger is read into level-1 tokens. Kinds: tokens that fill the same slots
beside the same neighbours (C196's fringe overlap, average linkage at 0.3, tokens seen at least 10 times). Level 2: the
same C204 comparison and keeping, over tokens (arm A) or over kinds (arm B). Judged on the unseen tenth by where level 2
cuts: rarely inside a noun phrase, often at punctuation.

## Three runs, two fixes (all disclosed, all outputs kept)

1. `out-<book>.txt`, as designed. **Level 2 drowned in loose letters.** Level 1 leaves 13 to 14% of letters unexplained,
   and those single letters were 34 to 35% of the tokens. The kinds formed were "consonants" and "vowels"
   (`d g c w t l …`, `e o er ed …`), and level 2 spent itself gluing letters back into words (`l + y`, `u + p`): the
   C196 trap again.
2. `out-<book>-gap.txt`: **what level 1 could not explain is heat, not a unit.** Each run of loose letters becomes one
   gap that level 2 cannot build across, and kinds form only from level-1 pieces. This made one giant kind (251 and 416
   tokens), because the gap was now everyone's most common neighbour.
3. `out-<book>-gap2.txt`: **gaps are not neighbours** when comparing fringes. This is the run the findings rest on.

## Results (third run)

**Kinds are clean: 84% and 81% pure by part of speech** (scoring only). *Alice*: `thequeen themarchhare thedormouse
themouse theking thedodo therabbit`; `wenton looked felt hadbeen asked waited hastily remarked`; `were might mean
wouldnt did`; `his their`; `not never`; `saidalice saidthemockturtle`. *Buster*: `come eat hear catch take believe keep
listen help`; `was had`; `billymink sammyjay blackythecrow peterrabbit`; `him them`; `be have`.

**The few level-2 pieces look like phrases**: *Alice* `said + {the queen / the march hare / the dormouse …}` (42 times),
`alice + {went on / looked / ventured …}` (32), `you + {were / might / mean …}`, `as + {much / soon / glad}`; *Buster*
`to + {come / eat / hear …}` (42), `{watch / turn / wait …} + {ed / ing}`, `it + {didn't / came / isn't}`.

**But there are only 10 or 11 of them, so level 2 cuts almost everywhere (99% of word gaps).** Over raw tokens (arm A),
none at all. The material between gaps is too short: with a third of level-1 tokens being loose letters, there is a gap
every few tokens, and phrases rarely run long enough between gaps to recur with both edges fanning out.

## What this means

The shape of the recursion is right: line up on a piece, the slot gathers its kind, and the kinds are clean; and over
kinds, the pieces that pay are phrase-shaped. What blocks it is level 1's leftovers. Level 2 can only build on what level
1 explained, and level 1 leaves too much unexplained. The next step is level 1's coverage (C136 reached 93% of letters
in pieces; C204 86%), not a change at level 2.

## Cautions

- Two fixes after seeing results, both principled and disclosed; three sets of outputs kept.
- Kinds use C196's fringe clustering, which is a comparison of slot fillers but tallied over the ledger, not aligned on
  one cue at a time; closer to the owner's "the slot gathers its kind" would be kinds per cue.
- Phrase edges judged by two proxies only (noun phrases, punctuation).
