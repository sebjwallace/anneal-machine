# C235 · Learning while rhythms run: design and expectations

Written before any code was run. Date: 2026-11-30. The owner's question: forming (C219) was plain Hebbian binding; what
happens when forming goes on while things are held, oscillating and synchronising? And can the substrate learn the
binding that C234 gave by hand?

## The question

Learning and timing can feed each other. What is on together gets bound (forming); what is bound pulls into step
(C232); what competes takes turns (C218). So the order in which things are experienced might decide what is learned.

## Setup (by hand: accepted crutches)

C234's four parts (A1, B1 = object 1; A2, B2 = object 2), each a rhythm (C230), with competition between same-kind parts
given (A1–A2, B1–B2 push each other off, 2): that's the structure of kinds, not the binding. **No support links at the
start.** Forming: two parts that have been **on together for 10 sweeps in a row** get a support link (w = 1), once, for
good (binary, no strength). The 10-sweep requirement is a choice, so brief coincidences don't bind.

Showing an object means its two parts' evidence is held (their symbols at 3 places each); a part not shown has no
evidence, so it stays off. Schedules (each phase 1,000 sweeps):
1. **Separately**: object 1 alone, then object 2 alone.
2. **Together only**: both objects shown at once, throughout (2,000 sweeps).
3. **Separately first, then together**.
4. **Together first, then separately**.

Then, with forming off, the test from C234: both objects shown at once, 2,000 sweeps; measure the swapped share and
whether both objects get turns. 50 runs per schedule, temperature 0.1.

Recorded: which links formed (correct: A1–B1, A2–B2; wrong: A1–B2, A2–B1), and the test.

## Expectations

- Separately: only correct links; the test works as C234 (no swaps).
- Together only: the A and B rhythms run independently (C234 without support), so A1 is on with B1 and with B2 by
  chance: correct and wrong links both form. With binary links, the binding is ruined: in the test, everything links to
  everything.
- Separately first, then together: correct links first; then, together, the timing they produce keeps wrong pairs from
  ever being on together, so **no wrong links form: learned binding protects itself through timing**.
- Together first: wrong links form early, and separate showings afterwards can't remove them (nothing is removed).
  **The order of experience decides what is learned.**
