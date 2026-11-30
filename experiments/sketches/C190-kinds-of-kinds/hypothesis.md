# C190 · Kinds of kinds: hypothesis

Written before the run. Date: 2026-11-29. Follows [C188](../C188-a-cue-in-the-ledger/) and
[C189](../C189-what-the-structure-gives/), at the same toy scale, in plain JavaScript, over C189's reef world with habits.

## Why this experiment

C189 found that the structure built by intercomparing a ledger (pieces, and kinds: what stands where a cue stands) gives
the basic operations of semantic memory. It also found the structure flat: every kind came from comparing strings of
letters, and nothing compared the kinds themselves. **The owner asked for abstractions of abstractions**: intercomparing
what has already been derived, to derive something new from it ("derivative", in his loose sense). In his recursion,
structure grows by applying the same intercomparing to its own products, not by adding a new mechanism.

## The premise

As C188 and C189: the ledger as episodic memory, geometry from the encoder, a cue as the catalyst, fields around each
occurrence, intercomparing giving context and kinds, heat choosing where to go next. Added here, from the theory and
the sparring of 29 November:

- **The same intercomparing, one level up.** Once kinds exist, the ledger can be read in them: each piece that belongs to
  a kind becomes an occurrence of that kind. Fields can then be taken over kinds instead of letters (the assistant's
  point, which the owner took up: the field's reach grows with the structure), and the same procedure finds context and
  alternatives among kinds. What stands where a kind stands is a kind of kinds.
- **Intercomparing kinds with each other.** Two kinds that share most of their members are two views of one kind; what
  they share is its core, and what they don't is what one comparison let in by accident (C189 found "and" among the
  verbs). Comparing kinds should sharpen them.

## The setup

1. **Level 1, as C189**: C188's procedure on C189's world (160 sentences, habits at 70%), from the cue "fish", 40 cues.
   Its categories are the level-1 kinds.
2. **Intercomparing kinds** (sharpening): every pair of categories is compared by overlap (shared members over the smaller
   one's size). Categories with an overlap of at least a half are grouped, transitively. A group's **core** is the
   members in at least half of its categories (and at least two). Scored against the truth's word types (animals, verbs,
   prepositions, places, adjectives): how pure each core is, and whether "and" leaves the verbs.
3. **Re-reading the ledger in kinds**: the ledger is read into pieces, preferring core members, then other pieces that
   belong to some category, then loose letters (prices 1, 2 and 3, hand-set, cheapest reading). Each core member is then
   replaced by its kind's token; everything else stays as itself. This gives a second ledger, of tokens.
4. **Level 2**: the same procedure (occurrences, fields, context, alternatives, differentiation, heat choosing the next
   cue) over the token ledger, with a field reach of 4 tokens, alternatives of 1 to 3 tokens, at most 20 cues, from the
   animals' token as the first cue (given, as "fish" was).
5. **What comes out**, scored against the truth: the level-2 kinds (what stands where a kind stands), each member classed
   by what it is made of: a noun phrase ("the" or "a", maybe an adjective, an animal), a place phrase ("the" and a
   place), a verb with or without a preposition, or something else. And heat at level 2: the share of the token ledger
   that level-2 pieces leave unexplained.

## Predictions

1. **Intercomparing kinds sharpens them**: groups for animals, verbs, places, prepositions and adjectives, with cores
   purer than the categories they came from; "and" drops out of the verbs' core.
2. **Kinds of kinds appear**: at level 2, the animals' token stands in the same places as "the" + adjective + animal and
   "a" + animal, so a kind of noun phrases forms; likewise "the" + place forms a kind of place phrases, and verbs with and
   without a preposition group together.
3. **Level 2 is far more compact**: most of the token ledger is explained by a few dozen level-2 pieces, because the
   sentence shapes repeat at the level of kinds although they rarely repeat in letters.
4. **Sentence shapes appear as level-2 context**: the four shapes the grammar uses, or parts of them, recur as runs of
   tokens.
5. **Limits expected**: anything the level-1 kinds got wrong carries up a level; level 2 still knows only adjacency; and
   it is still code doing every step.

## Givens and crutches, declared before the run

All of C188's and C189's: everything is the procedure in code over strings and sets, not the engine. Added: the overlap
threshold of a half and the core rule (half of a group's categories), the reading prices 1, 2 and 3, the level-2 reach of
4 tokens, fillers of 1 to 3 tokens and the limit of 20 cues are hand-set. A kind's token is a new name standing for the
kind (as an assembly would); its members are not carried inside it. The first level-2 cue is given. The truth is used
only for scoring.
