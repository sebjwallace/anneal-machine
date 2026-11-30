# C189 · What the structure gives: findings

Run: `node tests.js > out.txt` (about two seconds; deterministic, checked by running twice). Read [the
hypothesis](hypothesis.md) first, written before the run. Date: 2026-11-29.

Three fixes were made while building, before reading the results as results, and are listed here so nothing is hidden:
the probe word itself was at first left out of its own kind when counting (so "swims" and "coral" couldn't be found as
a verb and a place); "coral" had no kind at all after the 40 cues, which the next section explains; and the probes in
test 4 were at first read with every held piece, fragments included, which made the reading meaningless, so they are now
read with only the pieces that belong to some kind.

## In short

**From a raw ledger and one cue, the structure gave the basic operations of semantic memory.** Five questions were asked
of it, and each was scored against the truth the procedure never saw:

1. **Recall across kinds.** Asked for episodes like "the red shark waits near the reef" with the animal left free, it
   found **all 41 true episodes**, including **all 5 about a different animal**, which literal recall can't reach by
   construction, at 93% precision.
2. **Telling the animals apart.** What most often follows each animal recovered **every animal's habit**: its preferred
   verb, 6 of 6, and its preferred place, 6 of 6.
3. **Chains.** Turtle to its places, then to who else is there: weed led back to turtle first (true), and sand to ray and
   crab, tied (true: crab, then ray).
4. **Expectation.** New stretches with kinds in the wrong places ("the coral swims by the crab") had kind pairs never seen
   in the ledger; well-formed ones had none or almost none. Against-habit stretches ("the big shark rests in the weed")
   were well formed by kind but rare by habit (3 to 9% against 13 to 21% for habitual ones).
5. **Completion.** "the shark … near the reef" with the verb missing: **"waits" first**, the shark's habit, 22 to 7.

**And one thing nobody asked for:** "coral" had no kind after the 40 cues, because the recursion never went there. When
the test asked what is like coral, that question was taken as a cue, intercomparing ran there once, and a kind formed
(the other four places, among runs of words). **A question is a cue.** That is the theory's own answer to when
intercomparing happens, appearing on its own.

**Its limits are just as clear.** The kinds are polluted: "and" counts as a verb, because it stands between the same
neighbours as verbs do, and runs of words ("rayrests", "eelhides") sit among the places. Every relation is "follows
within 20 letters": there is no who-did-what-to-whom, no order of events, no kinds of kinds. And all of it is code asking
questions over strings and sets; nothing here is the memory doing it by itself.

## Results

| Test | Seen | Truth or expectation |
|---|---|---|
| 1 · recall, literal | 36 of 41 (88%), precision 100% | |
| 1 · recall through kinds | 41 of 41 (100%), precision 93% | |
| 1 · episodes with another animal | 5 of 5 through kinds, 0 literal | |
| 2 · preferred verb | 6 of 6 | fish swims, shark waits, crab hides, turtle rests, eel hides, ray rests |
| 2 · preferred place | 6 of 6 | fish coral, shark reef, crab sand, turtle weed, eel rocks, ray sand |
| 3 · turtle → weed → | turtle 4, crab 3, fish 3 | turtle 8, fish 2, shark 2 |
| 3 · turtle → sand → | ray 5, crab 5, turtle 3 | crab 11, ray 9, turtle 2 |
| 4 · habitual (4 stretches) | unseen kind pairs 0, 0, 0, 0; habit 13 to 21% | |
| 4 · against habit (4) | unseen kind pairs 0, 0, 0, 1; habit 3 to 9% | |
| 4 · ill formed (4) | unseen kind pairs 2, 2, 1, 3; habit 3 to 21% | |
| 5 · completion | waits 22, and 7, rests 4, hides 3 ("… near": waits 10, hides 1) | waits |

Literal recall is high in test 1 because habits make the same animal common in the same sentence: the five episodes with
another animal are the real test, and only kinds reach them.

Three of the twelve probes in test 4 turned out to be in the ledger already (two habitual, one against habit). They are
marked in `out.txt`. Their scores don't differ from the others in their group.

The kinds as the structure holds them (`out.txt`, top): "fish" has 22 members: all six animals, adjective runs
(`oldfish`, `bigeel`) and runs across a boundary (`ndtheray`). "swims" has 18: all five verbs, "and", verb runs
(`waitsin`, `eatsnear`) and two fragments (`harkand`, `harkeats`). "coral", once asked about, has 19: the other four
places and runs of words.

## Against the predictions

| | Predicted | Seen |
|---|---|---|
| 1 | recall through kinds far above literal, some loss of precision | **As predicted** for episodes with another animal (5 of 5 against 0); 93% precision |
| 2 | habits recovered, at least 4 of 6 each | **Better**: 6 of 6 each |
| 3 | chains work for strong habits | **Mostly**: the right animals, not always in the right order |
| 4 | kind fit separates ill formed clearly; habit separates against habit, less clearly | **As predicted**, both less sharply than hoped: ill formed had 1 to 3 unseen pairs, not all |
| 5 | "waits" first | **As predicted** |
| 6 | limits: no roles, blurred kinds, adjacency only | **As predicted** |

## What this says

1. **It is the beginning of semantic memory, built on episodic memory.** Kinds that let recall cross from one animal to
   another, habits that tell the animals apart, chains that hop through the ledger, expectation that flags what doesn't
   fit, and completion: these are the core operations, and they came from a raw ledger and one cue, with no labels and no
   boundaries.
2. **Form and habit are two different kinds of expectation, and both are needed.** Kind fit says whether a stretch is put
   together the way the world's stretches are; habit says whether it is usual. "the big shark rests in the weed" is well
   formed and unusual; "swims the crab by the sand" is ill formed and, by habit alone, usual. For the reef robot this is
   the difference between something impossible and something unusual (a school that isn't where it usually is), and the
   structure can tell both.
3. **A question is a cue.** Asking about something with no kind started intercomparing there. That matches the theory
   (intercomparing in response to heat, and an open question is heat) and suggests the memory doesn't need to have
   processed everything in advance: it can build structure where it is asked to look.
4. **Kinds are only as clean as the comparisons that made them.** Anything that stands between the same neighbours
   joins the kind, which is how "and" became a verb. That isn't wrong by the procedure's own lights, and real language
   has the same ambiguity, but it means kinds need to be sharpened by more than one comparison (what members share beyond
   one frame of neighbours).
5. **The structure is flat.** Everything is a piece, a kind, or "follows within 20 letters". There are no kinds of kinds,
   no relations with a direction beyond order, no roles, no events strung into episodes. Those are what the reef robot
   (what happened, where, then what) and learned computation (relations in space, ways of working) would need on top.

## Is it enough?

For the owner's judgement, plainly. **Enough to stand on**: the operations that semantic memory is for all appeared, from
the ledger alone, and a question was able to grow structure where there was none. **Not enough to stop here**: kinds are
blurred, relations are only adjacency, and nothing is held as assemblies or done by the memory's own dynamics. The next
gaps, in the order they would matter for the owner's goals:

1. **Kinds of kinds and sharper kinds**: intercomparing applied to the kinds themselves, so that what members share
   becomes structure (the owner's recursion on abstractions).
2. **Relations with direction and roles**, beyond "follows": who did what, where, in what order.
3. **The engine question**: whether completion and competition over cells can do each of these steps without the code.
4. **A messier world**: real text or real readings.

## Givens to keep in mind

As declared in the hypothesis: the structure is built by C188's procedure in code, and every test is the experimenter's
question, answered by code over strings and sets. The world is clean and generated, with habits put in on purpose. The
reach of 20 letters, the 30 recall queries and the probe stretches were chosen by hand. The truth is used only for
scoring.
