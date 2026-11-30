# C234 · Binding by timing: findings

Run: `node run.js` (seconds). Deterministic (mulberry32). Design and expectations in hypothesis.md, written before any
code was run. Date: 2026-11-30. Agreed with the owner. Nothing was changed after the run.

**Accepted crutches, and the important one.** Strengths, rates and noise are set by hand. **Which parts belong together
is given**: the support links A1–B1 and A2–B2 are placed by hand, as is the competition between same-kind parts. So this
experiment shows that timing can *carry* a binding the substrate already holds, keeping it readable when two things are on
at once. It does not show how the substrate *learns* which parts belong together (that would be forming, C219, applied to
parts).

## Results (50 runs × 4000 sweeps; shares of sweeps after the first 200)

| Condition | object 1 clean (A1, B1 on; A2, B2 off) | object 2 clean | swapped (A1 with B2, or A2 with B1) | all four on | runs where both objects get 10%+ |
|---|---|---|---|---|---|
| 1 full: support and competition, with tiring | **49%** | **49%** | **0%** | **0%** | **50 of 50** |
| 2 no support | 25% | 25% | **49%** | 0% | 48 of 50 |
| 3 no competition | 17% | 17% | 0% | **58%** | 49 of 50 |
| 4 no tiring | 51% | 42% | 0% | 7% | **5 of 50** |

## What it showed

**Timing keeps two things apart and each thing together.** With support between an object's parts, competition between
rival parts, and tiring to make them rhythms, the two objects took turns. Each was clean (its parts on, the other's off)
about half the time, and no wrong pairing ever appeared. At any moment, the parts that were on together were the parts
that belong together.

**Each ingredient is needed, and leaving one out fails in its own way.**
- **Without support**, the A parts and the B parts each alternated, but independently: A1 was as often on with B2 as with
  B1 (49% swapped against 50% correct). Wrong pairings, the substrate's version of seeing a red circle.
- **Without competition**, everything fell into step (C232): all four parts on together 58% of the time. Both objects
  present, but which part goes with which can't be read from the timing.
- **Without tiring**, there's no rhythm: one object won and held (stickiness, C227), and in 45 of 50 runs the other never
  got a turn. Correct, but only one thing at a time, for ever.

## For the taxonomy

Binding by timing is a compound of findings already in the table: oscillation (C230), support bringing rhythms into step
(C232), competition putting them in opposite phase (C218), and stickiness as what rhythm overcomes (C227). It is not a new
element. What it adds: **when two things are on at once, timing is enough to keep their parts correctly together**,
provided the substrate already holds which parts belong together and its rival parts compete. This is the binding-by-
synchrony idea from neuroscience, reached here from the experiments' own results.

## Against the expectations

All four came out as expected. Given that, the caution that matters is the crutch above: the binding itself was given.
How it would be learned is open.
