# C189 · What the structure gives: hypothesis

Written before the run. Date: 2026-11-29. Follows [C188](../C188-a-cue-in-the-ledger/), at the same toy scale, in plain
JavaScript.

## Why this experiment

C188 showed that one cue, fields around its occurrences and intercomparing can build structure on top of a ledger with
no boundaries: pieces (words and runs of words) and categories (what stands where a cue stands), with no labels. C188
scored that structure the way the older text experiments did, by word edges. **The owner's question now is a different
one: is this structure semantic memory?** Does it tie episodic memory together, so that it can be moved through by
meaning, and is it a good enough foundation for what comes later: the reef robot noticing what is missing or
unexpected, and the learned-computation work, with thinking eventually recorded onto the ledger? The experiment is
exploratory: it is meant to show what the structure can do and where it stops, so that the owner can judge where to go
next.

The premise is C188's (its hypothesis, and [the generative step and episodic
memory](../../../docs/theories/the-generative-step-and-episodic-memory.md) sections 8 to 10a): the ledger as episodic
memory, the encoder giving geometry and not boundaries, a cue as the catalyst, fields around each occurrence, and
intercomparing giving context (what surrounds the cue) and kinds (what stands where it stands). This experiment adds
nothing to how the structure is built. It asks what the structure, once built, is good for.

## The setup

- **A world with regularities.** C188's grammar made every animal do everything at random, so there was no meaning to
  recover beyond grammar. Here each animal has habits (preferences, 70% of the time): fish swim by the coral; sharks wait
  near the reef; crabs hide under the sand; turtles rest in the weed; eels hide under the rocks; rays rest by the sand.
  The rest of the time, verb, preposition and place are drawn at random. 160 sentences, same four sentence shapes,
  deterministic. The truth (which animal, verb, preposition and place each sentence has) is kept for scoring only.
- **The ledger and the structure: exactly C188's procedure** (default variant, without energy), started from the cue
  "fish", field reach 8, 40 cues. It yields held pieces, their occurrences in the ledger, and categories.
- **Kinds.** Two held pieces are of the same kind if some category holds both. A piece's kind is everything that shares a
  category with it. No labels are used.
- **Five tests, each against the truth:**
  1. **Recall across kinds.** For 30 sentences of the shape "the A V P the L", ask for other episodes like it with one
     slot free. Literal recall: other places in the ledger with the identical stretch. Recall through kinds: the same
     stretch with the animal's piece replaced by any member of its kind. Truth: every sentence with the same verb,
     preposition and place, whatever the animal. Measured: recall and precision.
  2. **Telling the animals apart.** For each animal piece, its habits as the structure shows them: which members of the
     verbs' kind and the places' kind follow it most often in the ledger, within the next 20 letters. Truth: each
     animal's preferred verb and place. Measured: how many of the six animals get their preferred verb and place right.
  3. **Chains.** From turtle, to the places it is most often followed by, to the animals most often seen before those
     places. Truth: the animals that are really most often at those places.
  4. **Expectation and heat.** Three kinds of new stretch, never in the ledger: (a) well formed and habitual ("the crab
     hides under the sand", if that exact stretch is absent, or other unseen but habitual combinations); (b) well formed
     but against habit ("the crab swims near the reef"); (c) ill formed, kinds in the wrong places ("the coral swims by the
     crab"). Each is read with the held pieces, and scored by kind fit: for each pair of neighbouring pieces, whether a
     pair of those two kinds in that order ever occurs in the ledger (unseen pairs are heat), and by habit: how often this
     animal is followed by this place in the ledger (low is surprising).
  5. **Completion.** "the shark … near the reef" with the verb missing: candidates are members of the verbs' kind, ranked
     by how often each follows "shark" in the ledger. Truth: sharks' preferred verb is "waits".

## Predictions

1. **Recall through kinds finds far more of the true episodes than literal recall**, at the cost of some precision from
   polluted kind members (runs like "bigfish").
2. **The habits come out**: most animals' preferred verb and place are recovered (at least 4 of 6 for each).
3. **Chains work** for the strong habits (turtle to weed, and weed to turtle above all).
4. **Kind fit separates ill-formed stretches from well-formed ones clearly**; habit separates against-habit from
   habitual stretches, less clearly.
5. **Completion ranks "waits" first** for the shark.
6. **Limits expected:** no notion of who does what to whom beyond neighbouring letters; kinds blurred by runs of words;
   everything depends on adjacency within a short reach; nothing here generalises beyond the grammar's words.

## Givens and crutches, declared before the run

As C188, all "doing the thinking" by code: the structure is built by C188's procedure in code, and every test is a
procedure in code over strings and sets (replacing a piece by its kind, counting what follows what). **Nothing here is
associative memory doing it by itself.** The tests are questions the experimenter asks; nothing in the memory asks them.
Habits are generated, so the world is clean and the regularities are known. The reach of 20 letters for "follows" and
the 30 test sentences are hand-set. Scoring uses the truth, which the procedure never sees.
