# C191 · Energy at every level: hypothesis

Written before the run. Date: 2026-11-29. Follows [C188](../C188-a-cue-in-the-ledger/),
[C189](../C189-what-the-structure-gives/) and [C190](../C190-kinds-of-kinds/), same toy scale, plain JavaScript, C189's
reef world with habits.

## Why this experiment

C190 found that intercomparing kinds, re-reading the ledger in them and running the same procedure one level up does
give kinds of kinds (noun phrases, determiners, verbs with and without a preposition), but only when the kinds underneath
are clean. With the memory's own kinds, blurred by runs and fragments, level 2 compounded the blur. And with clean kinds,
fragments across phrase edges came back one level up. In both cases heat as coverage fell fast and meant nothing.

C188 had already found the rule that separates structure from fragments: **energy**, the project's one rule (keep a
change only if energy falls, CTR-1 CON-1). Read the ledger by its cheapest description, and let a piece take part only
while it pays for itself. C190 never used it. The owner asked for the next experiment: energy at every level.

## The premise

As C188 to C190 (the ledger as episodic memory, geometry not boundaries, a cue as the catalyst, fields, intercomparing
into context and kinds, heat choosing where to go, the same procedure applied to its own products one level up), with
one rule added at every level, from C188's energy variant and checkpoint 13:

- **One currency, bits.** Spelling one unit out (a letter at level 1, a token at level 2) costs log2 of the number of
  different units. Using a piece costs how surprising it is: log2(all uses / its uses) ("cost as surprise"). Storing a
  piece costs spelling it once.
- **Competition for the same units.** The ledger is read by its cheapest description, so overlapping pieces compete for
  the same letters, and a piece's uses are counted in that reading, not by how often its letters happen to occur.
- **A piece takes part only while it pays**: its uses save more than storing it costs. Pieces that don't pay are not
  removed (nothing breaks); they are left out of reading, of kinds and of the next cue.
- **Heat is what the cheapest reading spells out**, unit by unit, and the next cue is the paying piece with the most of
  that heat at its edges.

## The setup

- **Level 1**: C188's procedure with its energy variant, over C189's world (160 sentences, habits at 70%), from the cue
  "fish", at most 40 cues. Categories form as before (what stands where a cue stands).
- **Kinds from paying pieces only**: each category keeps only its members that pay. Then as C190: categories grouped by
  overlap of at least a half, a group's core being the members in at least half its categories (a single category's core
  is all its members). "coral" is asked about once if it has no kind, as in C189 and C190.
- **Re-reading in kinds**: the ledger's cheapest level-1 reading, with each core member replaced by its kind's token,
  gives the token ledger.
- **Level 2 with energy**: the same procedure over tokens (reach 4, fillers of 1 to 3 tokens, at most 20 cues, from the
  animals' token), with the same energy rule over tokens.
- **Two arms, both planned:** **honest**, as above; and **oracle**, a declared crutch, where level 1's kinds are given by
  hand from the grammar (as C190's oracle) and level 2 runs with energy, to see whether energy alone removes the
  fragments that C190's oracle produced one level up.
- **Scored** against the truth, as C190: purity of the kinds' cores, whether "and" leaves the verbs, what level-2 kinds
  are made of, the recurring level-2 runs, and heat at each level.

## Predictions

1. **Level-1 kinds are cleaner than C190's**: fragments are gone from them, since fragments don't pay. But runs of words
   that recur together (collocations, such as "theshark") do pay, so they will be in kinds, and C188 suggests short words
   ("by", "in") may not pay at all and so drop out.
2. **"and" still in the verbs**: energy decides which pieces exist, not which kind a piece belongs to, so this error
   should survive.
3. **Honest arm, level 2**: at least one kind of phrases (noun phrases, or verbs with and without a preposition) appears
   without the oracle, though less cleanly than C190's oracle.
4. **Oracle arm, level 2**: the noun-phrase, determiner and verb kinds as in C190, and **no kinds made of runs across
   phrase edges**, because such runs don't pay.
5. **Heat no longer falls to nothing**: with energy, it settles where the remaining pieces don't pay, as in C188 (about 7%
   of letters there).
6. **Risks**: energy may leave too few pieces in kinds for level 2 to work with; collocations may make the kinds as
   blurred as before, in a different way.

## Givens and crutches, declared before the run

All of C188 to C190's: everything is the procedure in code over strings and sets, not the engine; the first cue at each
level is given; thresholds (overlap ½, core ½, reach, filler length, cue limits, energy rounds) are hand-set; the
world is clean and generated. **The oracle arm's kinds are given by hand** (a crutch, to isolate level 2). The truth is
used only for scoring.
