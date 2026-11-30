# C193 · Level one on the books: findings

Run: `node check.js` (C191's toy world through C191's code and this code: identical), then
`node run.js <gutenberg folder> <book> <cues>` for *Alice* and *Buster Brown* at 1, 10 and 40 cues, and *Buster* at 40
cues with up to 60 rounds of re-pricing (`ROUNDS=60`). Books from NLTK's `gutenberg.zip`. Read [the
hypothesis](hypothesis.md) first, written before the full runs were read. Closed out early by the owner's decision, once
the answer was clear: *Alice* at 10 cues was stopped and is not reported. Date: 2026-11-29.

## In short

**Not at parity, and the reason is clear.** On real books, learnt as one continuous ledger with no buffers, the method
reaches close to checkpoint 13's first level after **one** cue, and then gets **worse** with every cue after. After 40
cues (C191's setting) it is behind on every yardstick except strict clean pieces.

All figures on the unseen last tenth, nothing learnt while reading:

| | *Buster*: C136 | **C193, 1 cue** | C193, 10 cues | C193, 40 cues | *Alice*: C136 | **C193, 1 cue** | C193, 40 cues |
|---|---|---|---|---|---|---|---|
| words read whole | 43% | **38%** | 26% | 24% | 47% | **31%** | 23% |
| cuts at a word gap (chance) | 55% (25%) | **51%** (26%) | 41% | 39% | 54% (24%) | **49%** (25%) | 37% |
| text read into pieces | 93% | **79%** | 63% | 56% | 93% | **79%** | 58% |
| strict clean pieces | 30% | **63%** | 57% | 61% | 30% | **57%** | 60% |
| "the" read inside a piece | 98% | 98%* | – | 98% | 100% | 94% | 97% |

\* *Buster* at 1 cue from the same run's output; see `out-buster-1.txt`.

The first cue was the most frequent letter pair, "he" in both books (counted, declared).

## What it showed

**One comparison does most of the work.** A single cue, "he", compared across every place it occurs in the book
(about 3,000 in *Alice*), with energy choosing what pays, already reads 38% of *Buster*'s unseen words whole and puts
half its cuts at word gaps, with no sentences, no buffers and no spaces. That is near checkpoint 13 on the words, behind
on coverage (79% against 93%), and twice as clean on strict edges. The boundary-free ledger is not the problem.

**Comparing more makes it worse.** From the first cue to the fortieth, the letters left spelled out in the learnt text
double (*Buster* 8,895 → 17,751; *Alice* 18,171 → 32,551), while the pieces held grow about fourfold (17,407 → 63,209 in
*Buster*) and the pieces that pay *shrink* (855 → 715). Each cue adds tens of thousands of alternatives and their
differences, almost all of which never pay, and the reading gets worse as they accumulate.

**It is not that the re-pricing stops too soon.** With up to 60 rounds instead of 6, *Buster* at 40 cues ends in the
same place (heat 17,751 either way; the same unseen figures). The pricing settles; it settles somewhere worse.

**The likely cause, not yet tested: everything held enters the first round of pricing.** In C191's cheapest reading, each
round starts with every piece ever held, each counted by how often it occurs, and a piece dropped in a round never comes
back within that reading. With 60,000 held pieces, the total those counts sum to is large, so in the first round each
piece looks expensive, fewer pass the "pays" test, and real words fall out and stay out. The never-paying fragments
crowd out the words simply by being held. On the toy (500 pieces) this didn't show.

**A second, smaller crutch shows in the pieces.** Fields and fills are capped at 8 letters, and the cap leaves its mark:
"farmerb", "rownsboy", "sterbear", "littlejo", "saidalic". Names longer than the cap are cut where the cap falls.

## Against the hypothesis

1. *Edges stay better than checkpoint 13's but by less:* held for strict clean pieces (57 to 63% against 30%), **failed**
   for cuts at a word gap (37 to 51% against 54 to 55%).
2. *Words whole 20 to 35%:* held at 40 cues (23 to 24%); at 1 cue *Buster* was above it (38%).
3. *Coverage 60 to 80%:* held (56 to 79%), at the low end after 40 cues.
4. *Slower:* held. *Alice* at 40 cues took about 17 minutes.

Not expected: that more cues would make it worse.

## What this means for the owner's question

The first level is **not** at parity, so by the owner's rule the recursion should wait. But what's wrong is narrow and
identifiable: the comparing finds good pieces (one cue gets near parity), and the trouble is what is *kept and priced*
as the comparing goes on. Everything the comparing proposes is held for ever and weighs on every reading. Two directions
follow, neither tried here: price each reading only against what took part last time plus what is new, or let what never
pays be released (the theory note's "a piece takes part only while it pays", applied to holding as well as reading).

## Cautions

- The readers differ: checkpoint 13 read by bonds and carried support; this reads by the cheapest description at the
  learnt prices. Only the yardsticks are shared.
- Checkpoint 13 learnt sentence by sentence and kept learning through the book; this compares the whole nine tenths at
  once, one cue at a time.
- The first cue is chosen by counting, outside the procedure.
- `level.js` is C191's procedure made faster; `check.js` shows it holds exactly the same as C191's on the toy world.
