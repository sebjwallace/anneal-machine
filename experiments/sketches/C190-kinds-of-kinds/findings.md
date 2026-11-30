# C190 · Kinds of kinds: findings

Run: `ARM=<arm> node abstract.js > out-<arm>.txt` for `honest`, `sharpened` and `oracle` (a few seconds each;
deterministic). Read [the hypothesis](hypothesis.md) first, written before the run. Date: 2026-11-29.

**What was planned and what was added.** The hypothesis planned one arm, here called **honest**. Its first run
(`out-honest-first.txt`) failed in a way that left open whether the idea fails or only its input does, so two arms were
added after it, and are labelled as additions: **sharpened**, which intercompares each kind's members with each other
before going up a level, and **oracle**, which gives level 2 clean kinds by hand from the grammar. The oracle is a
declared crutch: it tests the second half of the procedure on its own, and says nothing about whether the memory can get
there by itself. Two fixes were made after a first look at the kinds, before the level-2 run: a kind made from a single category
takes all its members as its core (there is nothing to compare it with; without this the animals had no kind at all),
and "coral" is asked about once, as in C189, because the recursion never reached it. `out-honest-first.txt` is the
honest run after those fixes, printed with longer kind names; `out-honest.txt` is the same run with the shorter names
used by all three arms.

## In short

**Kinds of kinds came out only when the kinds underneath were clean.**

- **Honest arm: failed.** Most level-1 kinds are polluted: the places' kind holds "rayand" and "eelhides" alongside
  "reef" and "sand"; the kind around "the" holds "thered", "aturtle" and "underthe". Intercomparing categories grouped
  only the verbs (four categories into one) and left "and" among them. Re-read in these kinds, 99% of the ledger became
  five or six blurred kinds, and level 2 found structure among blurs: every level-2 kind is made of runs and fragments.
  The pollution compounds as it goes up.
- **Sharpened arm: no real change.** Comparing each member's context with its kind's context removed almost nothing (a
  kind of 23 kept 21), because the polluting runs sit in the same places as the true members and share their contexts.
  The sharpening as written was too weak to separate them.
- **Oracle arm: the procedure, run one level up, finds kinds of kinds.** Given clean kinds (animal, adjective, verb,
  preposition, place), the same cue, field and intercomparing, now over tokens:
  - formed a kind of **noun phrases**: "the ANIMAL", "a ANIMAL" and "the ADJ ANIMAL", exactly these three;
  - formed a kind like **determiners**: "the", "a" and "the ADJ";
  - found that "ANIMAL and the ANIMAL" stands where "ANIMAL" stands: **a coordinated subject behaving like a single one**;
  - grouped **verbs with and without a preposition** ("VERB", "VERB PREP"), with "and" again among them, the same
    accident as at level 1, one level up;
  - recovered the grammar's phrase structure as recurring runs: "PREP the PLACE" 89 times, "VERB PREP the PLACE" 74, "the
    ANIMAL VERB" 72;
  - explained all but 1 of the 901 tokens.

  But as the level-2 cues lengthened, runs crossing phrase edges ("ANIMAL VERB the") became cues, and the kinds they
  formed mixed things that only share an edge ("PLACE the" with "ANIMAL VERB the"). **The fragment problem C188 met in
  letters came back one level up**, because level 2 had no energy rule either.

**So the recursion works as a mechanism: the same procedure, unchanged, applied to its own products, yields kinds of
kinds.** What decides whether it yields anything meaningful is the cleanness of the level below, and the experiment
shows two things are missing to get that cleanness without the oracle: energy at every level (C188 showed it is what
separates structure from fragments), and a sharper way to compare a kind's members than the one tried here.

## Results

| | Honest | Sharpened | Oracle (crutch) |
|---|---|---|---|
| level-1 kinds after intercomparing categories | 26 (only the verbs grouped, 4 categories) | 26, cores barely smaller | 5, given |
| "and" in the verbs' core | yes | yes | no (given) |
| tokens after re-reading | 567, 99% kinds | 567, 98% kinds | 901, 65% kinds, "the"/"a"/"and" as themselves |
| level-2 heat, start → end (tokens outside a level-2 run) | 17 → 2 | 22 → 2 | 84 → 1 |
| level-2 kinds that are kinds of phrases | none | none | noun phrases (3 of 3), determiners, verb (+ prep) |
| longest recurring level-2 runs | blurred kinds in sequence | the same | PREP the PLACE ×89, VERB PREP the PLACE ×74, the ANIMAL VERB ×72 |

Level-2 heat falls fast in every arm, including the two that found nothing meaningful. **Heat as coverage was fooled
again**: blurred kinds make everything look alike, and everything that looks alike is easy to cover.

## Against the predictions

| | Predicted | Seen |
|---|---|---|
| 1 | intercomparing kinds sharpens them; "and" drops out | **Wrong**: only the verbs grouped, and "and" stayed |
| 2 | kinds of kinds appear (noun phrases, place phrases, verbs with and without a preposition) | **Wrong in the honest arm. In the oracle arm, yes**: noun phrases and verbs (+ prep); place phrases appeared as a run ("the PLACE") but not as their own kind |
| 3 | level 2 far more compact | **True in every arm**, but meaningless where the kinds were blurred |
| 4 | sentence shapes as level-2 runs | **Oracle arm only**: the phrases and most of each shape |
| 5 | level-1 errors carry up; adjacency only; code does every step | **As predicted**, and the first was the deciding one |

## What this says

1. **Abstraction of abstraction is the same intercomparing, applied to its own products**, and in the oracle arm it gave
   the next level of structure (phrases, and kinds of phrases) without a single new mechanism. That is the owner's
   recursion working as intended, where its input allowed.
2. **Each level is only as good as the one below.** With blurred kinds, level 2 compounds the blur. The bottleneck is
   not the recursion; it is getting clean kinds at level 1 from the memory itself.
3. **The same faults recur at every level**: fragments across edges, and members admitted because they share one frame of
   neighbours ("and" as a verb, at both levels). They look like one problem appearing at each scale, so the fix is
   probably one rule applied at each level, not a patch per level.
4. **Energy is that rule's best candidate.** C188 found that pricing pieces (keep one only while it pays) removed
   fragments in letters; the oracle run shows the same fragments at level 2 with no pricing. Running the energy rule at
   every level is the obvious next test.
5. **Heat as coverage keeps being fooled.** In every arm here it fell fast. Whatever measures understanding has to
   include what the structure costs, not just what it covers: the contract's energy, again.

## Givens to keep in mind

As declared in the hypothesis, plus the two added arms. **The oracle arm is a crutch by design**: its kinds are given
by hand, so its result is about the procedure one level up, not about the memory. All of it is code over strings and
sets. The world is clean and generated. Thresholds (overlap ½, core ½, sharpening ½, reading prices 1, 2 and 3, reach 4
tokens, fillers of 1 to 3 tokens, 20 cues) are hand-set.

## Next

- **Energy at every level**: level 1 with the cheapest reading and paying pieces only (C188's variant), kinds built from
  what pays, and the same rule at level 2.
- **Sharper kinds**: intercompare members against each other more strictly (what a member shares with the kind's other
  members across several fields, not one), and test it against the honest arm's pollution.
- **Then the honest arm again**, to see whether kinds of kinds appear without the oracle.
