# C188 · A cue in the ledger: hypothesis

Written before the run. Date: 2026-11-29. A new line of work, separate from the learned-computation experiments
(C137 to C187), at toy scale, in plain JavaScript. Its premise is the theory worked out in
[the generative step and episodic memory](../../../docs/theories/the-generative-step-and-episodic-memory.md), sections 8
to 10a, and in the sparring that followed it the same day, recorded below because it isn't written up anywhere else yet.

## The premise

This is the theory the experiment rests on, in the owner's terms. Nothing in it is tested.

**1. Episodic memory is the root, held as a ledger.** Everything an encoder produces is appended to a ledger, in order,
and never changed: one entry per step of input, each entry a set of cells. Nothing in the ledger is explained when it
arrives. Semantic memory (kinds, pieces, abstractions) is built on top of it, and every piece of it can be traced back to
the entries it came from.

**2. The ledger is reachable from the start, but only literally.** Because entries are cells, and the same input always
gives the same cells, what recurs literally can be found straight away (the assistant's refinement, which the owner
welcomed). What can't be reached yet is anything beyond the literal: similarity, meaning, abstraction. What nothing
explains is heat, and effectively forgotten until something explains it.

**3. The encoder gives geometry, not boundaries** (agreed). It lays input out with what is next to what, in time (one
letter after another) and in space (cells within a frame). A letter, or a whole frame, is only the grain of an entry. It
sets no boundaries of meaning: those come from comparing. This answers the owner's objection to earlier experiments,
where text was cut into sentences, or fixed lengths, before comparing: a delimiter given by the encoder, not natural.

**4. Learning starts from the whole and differentiates** (the lesson of C106 to C117, recorded in checkpoint 13 and the
ledger): building up from the smallest pieces by frequency locks in early cuts and meets a barrier at the bottom;
holding wholes and cutting them only where comparison says they share and differ is what works.

**5. A cue is the catalyst** (the owner). A fresh ledger can't differentiate itself: with nothing to split by, there is
nothing to compare. A cue starts the chain reaction. Given a cue, content addressing selects every place in the ledger
where it occurs. Deterministically: the same ledger and the same cue always give the same structure.

**6. Each occurrence gives a field** (the owner). The cue is the focus at every place it occurs, and the field is what is
around it in the ledger's own geometry: the letters just before and after, for text. No connections are needed to find
it; adjacency comes from the ledger.

**7. Intercomparing the fields gives two kinds of structure** (the owner proposed comparing the fields and keeping what
recurs; the assistant named the split, and the owner agreed it is generally right, though not settled):

- **what recurs around the cue**: its context, what it appears with (for "fish", perhaps "the" before it and "swims"
  after it). Linguists call these syntagmatic relations;
- **what can stand where the cue stands**: other things found in the same frame (for "fish", perhaps "shark" and
  "crab"). These are paradigmatic relations, and the owner's [categories from
  context](../../../docs/theories/categories-from-context.md) note describes the same thing: alternatives in a frame,
  whose recurring overlap is the category. Together they give generalisation (fish, shark and crab as one kind) and
  specialisation (each kept apart within it).

**8. Each instance is linked to what comparing formed**, and every new piece becomes a possible cue.

**9. Heat decides where to go next** (the owner: "maybe you go where the heat is greater"). What the pieces held so far
leave unexplained in the ledger is heat. The next cue is one at whose edges the most unexplained ledger lies. The process
repeats, recursively, until heat stops falling or a limit is reached. Intercomparing happens in response to heat (the
owner's answer on when it happens, section 10a of the theory note).

## The question

Starting from a raw ledger of text with no spaces and no sentence boundaries, and a single cue, does recursive
intercomparing of fields, driven by heat, produce sensible structure (words, kinds, frames) and explain most of the
ledger? Or does it sprawl into fragments?

## The setup

- **A toy corpus**, generated from a small grammar about a reef (six animals, five adjectives, five verbs, four
  prepositions, five places, four sentence shapes), 80 sentences, deterministic. It is clean by design, which is a
  caution (below).
- **The encoder**: lowercase letters only. Spaces and full stops are removed, and the sentences are run together into one
  continuous stream, so the ledger holds no boundary of any kind. One letter per entry; each letter has its own four
  cells (declared labels, as in AMP's encoders).
- **The cue**: a sequence of entries. Its occurrences are found by exact cell match (literal content addressing).
- **The field**: the R entries before and after each occurrence. R = 8 by default.
- **Context**: for each side, every pair of fields is compared, and the run they share next to the cue (the longest
  common run going outward from it) is kept if it is at least two letters long. Its support is the number of fields that
  have it next to the cue.
- **Alternatives**: for each left run and right run seen together around one occurrence of the cue (a frame), the ledger
  is searched for the same frame with something else in the middle, one to eight letters long. What fills it is an
  alternative, and the cue and its alternatives in that frame are kept as a category.
- **Differentiation**: an alternative that contains a held piece is split, and what varies around the held piece is kept
  as a piece of its own, if at least two letters long ("redfish" against "fish" leaves "red").
- **Heat**: the ledger is read greedily by the longest held piece at each place; letters no piece covers are heat. The
  next cue is the unprocessed piece with the most unexplained letters directly next to its occurrences; ties go to the
  piece formed first.
- **Limits**: at most 40 cues processed (a safeguard, reported if reached); the run stops early if no unprocessed piece is
  left.
- **Scoring** (for the report only; the process never sees it): each piece is classed against the grammar's words as a
  word, a run of whole words, part of a word, or a fragment across a word edge. Categories are listed with their members.

**Variants:** start cue "fish" (the owner's example) at R = 8; start cue "coral" at R = 8; start cue "fish" at R = 4 and
R = 16, to see how much the field's reach matters; and "fish" run twice, to check determinism.

## Predictions

1. **From "fish"**, context will include "the" (or runs ending in it) before, and verbs after; alternatives in shared
   frames will include several of the other animals.
2. **Categories without labels**: at least animals, and probably verbs and places, will appear as sets of alternatives,
   with few wrong members.
3. **Heat falls**: well under half the ledger's letters unexplained within the 40 cues, from 100% at the start.
4. **Fragments across word edges** (such as "bythe" or "swimsby") will be common, because there are no spaces and
   neighbouring words recur together. Some will be split by differentiation; many won't.
5. **The start cue matters little to the end state**, since the recursion spreads.
6. **The field's reach matters little** above a word or two: comparing runs outward from the cue stops at the first
   difference anyway.
7. **Determinism**: two runs with the same cue give identical output.

**Risks:** sprawl (many overlapping fragments, heat falling only through fragments); categories polluted by fillers that
are really runs of words ("redfish"); the frames being too strict to find any alternatives.

## Givens and crutches, declared before the run

None of this is the engine. It is the algorithm, at the level of sets and strings, in plain JavaScript. **Whether
assemblies and gates can carry it is not tested here.** That is the largest given, and the first thing to remember about
any result.

| Given | Kind | Why |
|---|---|---|
| The algorithm in code (finding occurrences, comparing fields, searching frames, splitting) | doing the thinking, by design | this experiment tests the procedure itself, before any engine |
| Heat computed by code, by greedy reading of the ledger | doing the thinking | the engine doesn't yet find what is unexplained by itself |
| The next cue chosen by code from heat | doing the thinking | stands in for attention going to heat |
| The first cue | given by the experimenter | by the premise: the catalyst |
| Field reach R, minimum run 2, longest filler 8, limit 40 | hand-set numbers | named constants; R is varied |
| Letters as the grain; spaces and full stops removed | encoder | geometry only, no boundaries |
| Pieces and categories held as strings and sets, not assemblies | representation | no engine here |
| Ties broken by the order pieces formed in | architecture | deterministic, declared |
| A clean, generated corpus | world | toy scale; real text is noisier (the owner's caution about smoke and mirrors) |
